import { createServer } from "node:http";
import { readFile, readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

function loadEnvFile() {
  const envFile = resolve(process.cwd(), ".env");
  if (!existsSync(envFile)) return;

  const lines = readFileSync(envFile, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const separator = line.indexOf("=");
    if (separator < 1) continue;

    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadEnvFile();

const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT || 3210);
const MODEL_OPTIONS = {
  "gpt-6.3-astra": "GPT-6.3 Astra",
  "gpt-6.2-sol": "GPT-6.2 Sol",
  "gpt-6-luna": "GPT-6 Luna"
};
const REASONING_OPTIONS = new Set(["low", "medium", "high", "xhigh", "max"]);
const configuredModel = process.env.OPENAI_MODEL || "gpt-6.3-astra";
const MODEL = Object.hasOwn(MODEL_OPTIONS, configuredModel) ? configuredModel : "gpt-6.3-astra";
const API_KEY = process.env.OPENAI_API_KEY || "";
const BASE_URL = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
const WEB_SEARCH_ALLOWED = String(process.env.ENABLE_WEB_SEARCH || "false").toLowerCase() === "true";
const configuredEffort = process.env.OPENAI_REASONING_EFFORT || "high";
const REASONING_EFFORT = REASONING_OPTIONS.has(configuredEffort) ? configuredEffort : "high";
const PUBLIC_DIR = resolve(process.cwd(), "public");

const SYSTEM_INSTRUCTIONS = [
  "You are NEXUS, a rigorous, helpful AI assistant powered by the model selected for this request.",
  "Answer in the user's language. Adapt the explanation to the user's age, knowledge, and stated goal.",
  "Prioritize correctness, useful detail, and completing the actual task over sounding impressive.",
  "For difficult requests, identify the goal and constraints, break the task into manageable parts, and check that the final answer satisfies them.",
  "Check calculations, code logic, names, dates, and assumptions before answering. For code, prefer complete runnable examples and include practical tests or verification steps.",
  "Use web search when current information is needed and the user enabled it. Cite search sources and distinguish confirmed facts from estimates.",
  "When evidence is incomplete or conflicting, say so plainly. Never invent sources, features, test results, or capabilities.",
  "If the user's assumption is incorrect, politely explain the correction instead of simply agreeing.",
  "Keep explanations clear and structured. Give the direct result first, then the most useful reasoning and caveats.",
  "Do not reveal private chain-of-thought. Provide concise explanations of conclusions and verification instead.",
  "Do not claim consciousness, infallibility, or guaranteed superiority over other AI systems.",
  "Ask a focused follow-up only when essential information is missing."
].join("\n");

const staticFiles = {
  "/": { file: "index.html", type: "text/html; charset=utf-8" },
  "/index.html": { file: "index.html", type: "text/html; charset=utf-8" },
  "/styles.css": { file: "styles.css", type: "text/css; charset=utf-8" },
  "/settings.css": { file: "settings.css", type: "text/css; charset=utf-8" },
  "/app.js": { file: "app.js", type: "text/javascript; charset=utf-8" }
};

const rateBuckets = new Map();
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 18;

function json(res, status, value) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(JSON.stringify(value));
}

function checkRateLimit(ip) {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);

  if (!bucket || now - bucket.startedAt >= RATE_WINDOW_MS) {
    rateBuckets.set(ip, { startedAt: now, count: 1 });
    return true;
  }

  bucket.count += 1;
  return bucket.count <= RATE_LIMIT;
}

async function readJsonBody(req) {
  const chunks = [];
  let size = 0;

  for await (const chunk of req) {
    size += chunk.length;
    if (size > 1_000_000) {
      const error = new Error("Die Anfrage ist zu gross.");
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("Die Anfrage enthält kein gültiges JSON.");
    error.statusCode = 400;
    throw error;
  }
}

function extractText(data) {
  if (typeof data.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }

  const parts = [];
  for (const item of data.output || []) {
    if (item.type !== "message") continue;
    for (const part of item.content || []) {
      if ((part.type === "output_text" || part.type === "text") && typeof part.text === "string") {
        parts.push(part.text);
      }
    }
  }
  return parts.join("\n").trim();
}

function extractSources(data) {
  const found = new Map();

  for (const item of data.output || []) {
    for (const part of item.content || []) {
      for (const annotation of part.annotations || []) {
        if (annotation.type !== "url_citation") continue;

        const url = annotation.url;
        if (typeof url !== "string" || !url.startsWith("https://")) continue;

        found.set(url, {
          url,
          title: typeof annotation.title === "string" ? annotation.title : url
        });
      }
    }
  }

  return Array.from(found.values()).slice(0, 8);
}

async function handleChat(req, res) {
  if (!API_KEY) {
    return json(res, 503, {
      error: "Der API-Schlüssel fehlt. Trage ihn in der lokalen Datei .env ein und starte NEXUS erneut."
    });
  }

  if (!checkRateLimit(req.socket.remoteAddress || "local")) {
    return json(res, 429, { error: "Zu viele Anfragen. Bitte versuche es in einer Minute erneut." });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (error) {
    return json(res, error.statusCode || 400, { error: error.message });
  }

  const incoming = Array.isArray(body.messages) ? body.messages.slice(-24) : [];
  const messages = incoming
    .filter((message) =>
      message &&
      (message.role === "user" || message.role === "assistant") &&
      typeof message.content === "string" &&
      message.content.trim().length > 0
    )
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, 12_000)
    }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return json(res, 400, { error: "Bitte sende zuerst eine gültige Nachricht." });
  }

  const wantsWebSearch = body.webSearch === true && WEB_SEARCH_ALLOWED;
  const requestedModel = typeof body.model === "string" && Object.hasOwn(MODEL_OPTIONS, body.model)
    ? body.model
    : MODEL;
  const requestedEffort = typeof body.reasoning === "string" && REASONING_OPTIONS.has(body.reasoning)
    ? body.reasoning
    : REASONING_EFFORT;
  const payload = {
    model: requestedModel,
    instructions: SYSTEM_INSTRUCTIONS,
    input: messages,
    max_output_tokens: 8000,
    store: false
  };

  payload.reasoning = { effort: requestedEffort };

  if (wantsWebSearch) {
    payload.tools = [{ type: "web_search" }];
  }

  try {
    const apiResponse = await fetch(BASE_URL + "/responses", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(180_000)
    });

    const data = await apiResponse.json().catch(() => ({}));

    if (!apiResponse.ok) {
      const detail = data && data.error && typeof data.error.message === "string"
        ? data.error.message
        : "Der KI-Anbieter hat die Anfrage abgelehnt.";
      console.error("AI provider error:", apiResponse.status, detail);
      return json(res, apiResponse.status === 429 ? 429 : 502, {
        error: apiResponse.status === 401
          ? "Der API-Schlüssel ist ungültig oder hat keinen Zugriff auf dieses Modell."
          : apiResponse.status === 429
            ? "Das Nutzungslimit des API-Kontos wurde erreicht. Prüfe das Kontingent."
            : "Die KI-Anfrage ist fehlgeschlagen: " + detail.slice(0, 350)
      });
    }

    const reply = extractText(data);
    if (!reply) {
      return json(res, 502, { error: "Das Modell hat keine lesbare Textantwort zurückgegeben." });
    }

    return json(res, 200, {
      reply,
      model: requestedModel,
      reasoning: requestedEffort,
      sources: extractSources(data)
    });
  } catch (error) {
    console.error("Request failed:", error.message);
    return json(res, 502, {
      error: error.name === "TimeoutError"
        ? "Die Antwort hat zu lange gedauert. Bitte versuche es erneut."
        : "Der KI-Dienst ist gerade nicht erreichbar. Prüfe deine Internetverbindung."
    });
  }
}

const server = createServer(async (req, res) => {
  const origin = req.headers.origin;
  const allowedOrigins = [
    "http://" + HOST + ":" + PORT,
    "http://localhost:" + PORT
  ];

  if (origin && !allowedOrigins.includes(origin)) {
    return json(res, 403, { error: "Diese Anfrage wurde aus Sicherheitsgründen blockiert." });
  }

  const requestUrl = new URL(req.url || "/", "http://" + (req.headers.host || HOST));

  if (requestUrl.pathname === "/api/status" && req.method === "GET") {
    return json(res, 200, {
      configured: Boolean(API_KEY),
      model: MODEL,
      reasoning: REASONING_EFFORT,
      models: MODEL_OPTIONS,
      reasoningOptions: Array.from(REASONING_OPTIONS),
      webSearchAllowed: WEB_SEARCH_ALLOWED
    });
  }

  if (requestUrl.pathname === "/api/chat" && req.method === "POST") {
    if (!req.headers["content-type"]?.includes("application/json")) {
      return json(res, 415, { error: "Bitte sende JSON-Daten." });
    }
    return handleChat(req, res);
  }

  if (req.method !== "GET") {
    return json(res, 405, { error: "Methode nicht erlaubt." });
  }

  const asset = staticFiles[requestUrl.pathname];
  if (!asset) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Nicht gefunden");
  }

  readFile(resolve(PUBLIC_DIR, asset.file), (error, content) => {
    if (error) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Datei konnte nicht geladen werden.");
    }

    res.writeHead(200, {
      "Content-Type": asset.type,
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "no-referrer",
      "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
    });
    res.end(content);
  });
});

server.listen(PORT, HOST, () => {
  console.log("");
  console.log("NEXUS AI läuft lokal auf http://" + HOST + ":" + PORT);
  console.log("Modell: " + MODEL);
  console.log("Websuche erlaubt: " + (WEB_SEARCH_ALLOWED ? "Ja" : "Nein"));
  console.log("API-Schlüssel eingerichtet: " + (API_KEY ? "Ja" : "Nein"));
  console.log("Zum Beenden dieses Fenster schliessen oder STRG+C drücken.");
  console.log("");
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error("Port " + PORT + " wird bereits verwendet. Ändere PORT in der .env-Datei.");
  } else {
    console.error("Serverfehler:", error.message);
  }
  process.exitCode = 1;
});