const STORAGE_KEY = "nexus-ai-chats-v1";

const elements = {
  chatHistory: document.getElementById("chatHistory"),
  newChatButton: document.getElementById("newChatButton"),
  conversation: document.getElementById("conversation"),
  welcome: document.getElementById("welcome"),
  messages: document.getElementById("messages"),
  chatForm: document.getElementById("chatForm"),
  messageInput: document.getElementById("messageInput"),
  sendButton: document.getElementById("sendButton"),
  webSearchToggle: document.getElementById("webSearchToggle"),
  modelSelect: document.getElementById("modelSelect"),
  reasoningSelect: document.getElementById("reasoningSelect"),
  statusPill: document.getElementById("statusPill"),
  toast: document.getElementById("toast"),
  sidebar: document.getElementById("sidebar"),
  mobileMenuButton: document.getElementById("mobileMenuButton")
};

const state = {
  chats: loadChats(),
  activeId: null,
  busy: false,
  webSearchAllowed: false
};

function loadChats() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((chat) => chat && Array.isArray(chat.messages)) : [];
  } catch {
    return [];
  }
}

function persist() {
  try {
    state.chats = state.chats.slice(0, 25);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.chats));
  } catch {
    showToast("Der Chat-Verlauf konnte nicht gespeichert werden.");
  }
}

function makeId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return String(Date.now()) + "-" + Math.random().toString(16).slice(2);
}

function currentChat() {
  return state.chats.find((chat) => chat.id === state.activeId);
}

function createChat() {
  const chat = {
    id: makeId(),
    title: "Neuer Chat",
    messages: [],
    updatedAt: Date.now()
  };
  state.chats.unshift(chat);
  state.activeId = chat.id;
  persist();
  render();
  elements.messageInput.focus();
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2600);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatMessage(value) {
  let html = escapeHtml(value);
  const codeBlocks = [];
  const codePattern = new RegExp("\\x60{3}[a-zA-Z0-9_-]*\\n([\\s\\S]*?)\\x60{3}", "g");

  html = html.replace(codePattern, (match, code) => {
    const index = codeBlocks.push("<pre><code>" + code + "</code></pre>") - 1;
    return "@@NEXUS_CODE_" + index + "@@";
  });

  html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const inlineCodePattern = new RegExp("\\x60([^\\x60]+)\\x60", "g");
  html = html.replace(inlineCodePattern, "<code>$1</code>");
  html = html.replace(/\n{2,}/g, "</p><p>");
  html = html.replace(/\n/g, "<br>");
  html = "<p>" + html + "</p>";

  html = html.replace(/@@NEXUS_CODE_(\d+)@@/g, (match, index) => {
    return codeBlocks[Number(index)] || "";
  });

  return html;
}

function renderHistory() {
  elements.chatHistory.replaceChildren();

  for (const chat of state.chats) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "history-item" + (chat.id === state.activeId ? " active" : "");
    button.textContent = chat.title || "Neuer Chat";
    button.title = button.textContent;
    button.disabled = state.busy;
    button.addEventListener("click", () => {
      if (state.busy) return;
      state.activeId = chat.id;
      elements.sidebar.classList.remove("open");
      render();
    });
    elements.chatHistory.append(button);
  }
}

function renderMessages() {
  const chat = currentChat();
  const messages = chat ? chat.messages : [];
  elements.welcome.hidden = messages.length > 0;
  elements.messages.replaceChildren();

  for (const message of messages) {
    const article = document.createElement("article");
    article.className = "message " + (message.role === "user" ? "user" : "assistant");

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = message.role === "user" ? "DU" : "N";

    const body = document.createElement("div");
    body.className = "message-body";

    const name = document.createElement("div");
    name.className = "message-name";
    name.textContent = message.role === "user"
      ? "Du"
      : "NEXUS" + (message.model ? " · " + message.model : "") + (message.reasoning ? " · " + message.reasoning : "");

    const text = document.createElement("div");
    text.className = "message-text";
    text.innerHTML = formatMessage(message.content || "");

    body.append(name, text);

    if (Array.isArray(message.sources) && message.sources.length) {
      const sources = document.createElement("div");
      sources.className = "message-sources";
      for (const source of message.sources) {
        if (!source || typeof source.url !== "string" || !source.url.startsWith("https://")) continue;
        const link = document.createElement("a");
        link.href = source.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = source.title || source.url;
        link.title = source.url;
        sources.append(link);
      }
      if (sources.childElementCount) body.append(sources);
    }

    article.append(avatar, body);
    elements.messages.append(article);
  }

  if (state.busy) {
    const typing = document.createElement("article");
    typing.className = "message assistant";
    typing.innerHTML = '<div class="message-avatar">N</div><div class="message-body"><div class="message-name">NEXUS denkt nach</div><div class="typing"><i></i><i></i><i></i></div></div>';
    elements.messages.append(typing);
  }

  elements.conversation.scrollTop = elements.conversation.scrollHeight;
}

function render() {
  renderHistory();
  renderMessages();
  elements.newChatButton.disabled = state.busy;
  elements.sendButton.disabled = state.busy;
  elements.modelSelect.disabled = state.busy;
  elements.reasoningSelect.disabled = state.busy;
}

async function checkStatus() {
  try {
    const response = await fetch("/api/status", { cache: "no-store" });
    if (!response.ok) throw new Error("Status nicht erreichbar");
    const status = await response.json();

    if (status.model && Array.from(elements.modelSelect.options).some((option) => option.value === status.model)) {
      elements.modelSelect.value = status.model;
    }
    if (status.reasoning && Array.from(elements.reasoningSelect.options).some((option) => option.value === status.reasoning)) {
      elements.reasoningSelect.value = status.reasoning;
    }
    state.webSearchAllowed = status.webSearchAllowed === true;
    elements.webSearchToggle.disabled = !state.webSearchAllowed;

    if (status.configured) {
      elements.statusPill.className = "status-pill online";
      elements.statusPill.querySelector("span").textContent = "Verbunden";
    } else {
      elements.statusPill.className = "status-pill offline";
      elements.statusPill.querySelector("span").textContent = "API-Schlüssel fehlt";
      showToast("Richte zuerst OPENAI_API_KEY in der lokalen .env-Datei ein.");
    }
  } catch {
    elements.statusPill.className = "status-pill offline";
    elements.statusPill.querySelector("span").textContent = "Server nicht erreichbar";
    elements.modelPill.textContent = "Offline";
  }
}

async function sendMessage(textOverride) {
  if (state.busy) return;
  const content = (typeof textOverride === "string" ? textOverride : elements.messageInput.value).trim();
  if (!content) return;

  let chat = currentChat();
  if (!chat) {
    createChat();
    chat = currentChat();
  }

  chat.messages.push({ role: "user", content });
  if (chat.title === "Neuer Chat") {
    chat.title = content.length > 32 ? content.slice(0, 32) + "…" : content;
  }
  chat.updatedAt = Date.now();

  elements.messageInput.value = "";
  resizeInput();
  state.busy = true;
  persist();
  render();

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: chat.messages.map((message) => ({
          role: message.role,
          content: message.content
        })),
        webSearch: elements.webSearchToggle.checked,
        model: elements.modelSelect.value,
        reasoning: elements.reasoningSelect.value
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || "Die Anfrage ist fehlgeschlagen.");
    }

    chat.messages.push({
      role: "assistant",
      content: data.reply,
      model: data.model || elements.modelSelect.value,
      reasoning: data.reasoning || elements.reasoningSelect.value,
      sources: Array.isArray(data.sources) ? data.sources : []
    });
  } catch (error) {
    chat.messages.push({
      role: "assistant",
      content: "Es gab ein Problem: " + error.message
    });
  } finally {
    chat.updatedAt = Date.now();
    state.busy = false;
    persist();
    render();
    elements.messageInput.focus();
  }
}

function resizeInput() {
  elements.messageInput.style.height = "auto";
  elements.messageInput.style.height = Math.min(elements.messageInput.scrollHeight, 180) + "px";
}

elements.chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage();
});

elements.messageInput.addEventListener("input", resizeInput);
elements.messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    elements.chatForm.requestSubmit();
  }
});

elements.newChatButton.addEventListener("click", () => {
  if (!state.busy) createChat();
});

elements.mobileMenuButton.addEventListener("click", () => {
  elements.sidebar.classList.toggle("open");
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    const prompt = button.getAttribute("data-prompt");
    if (prompt) sendMessage(prompt);
  });
});

if (!state.chats.length) {
  const initialChat = {
    id: makeId(),
    title: "Neuer Chat",
    messages: [],
    updatedAt: Date.now()
  };
  state.chats.push(initialChat);
  state.activeId = initialChat.id;
} else {
  state.chats.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  state.activeId = state.chats[0].id;
}

render();
checkStatus();