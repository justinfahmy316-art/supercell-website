# NEXUS AI

A local AI chat application with a dark, responsive interface, saved chat history, optional web search, and a private server-side API key.

## What it does

- Defaults to GPT-6.3 Astra, OpenAI's current flagship model for difficult reasoning, coding, and visual design.
- Lets you switch between GPT-6.3 Astra, GPT-6.2 Sol, and GPT-6 Luna in the chat interface.
- Lets you choose reasoning effort (High, Extra high, Maximum, Medium, Low).
- Chat interface with multiple conversations saved in your browser.
- Calls the OpenAI Responses API from a local Node.js server.
- Optional web search, when enabled in the local configuration.
- Keeps the API key on your computer. The browser never receives it.
- Binds to 127.0.0.1, so the development server is intended for use on this computer only.
- Basic request-size limits and local rate limiting.

## Important: what this AI is

NEXUS is an application around an existing AI model. It does not train a new frontier model and cannot guarantee that it is smarter than ChatGPT or any other system. Its capabilities depend on the model selected in your API account, the available tools, and the quality of the instructions.

The default model is gpt-6.3-astra. The current model reference describes it as OpenAI's flagship for complex reasoning and coding. The app also exposes GPT-6.2 Sol and GPT-6 Luna as alternatives. Your API project must have access to the selected model.

The API model ID is not a ChatGPT subscription entitlement. API access and API billing are separate. GPT-6.3 Astra is currently listed at $8 per million input tokens and $40 per million output tokens. Check the live API pricing page before use because prices can change.

## Requirements

- Windows, macOS, or Linux.
- Node.js 20 or newer.
- An API key for a compatible OpenAI Responses API account.
- Internet access for model requests.

API usage is billed separately from a ChatGPT subscription. GPT-6.3 Astra costs more than smaller models, and higher reasoning settings and web search can add usage. The published price at the time this version was prepared is $8 per million input tokens and $40 per million output tokens. Ask a parent or guardian to review the provider's current prices, account access, and payment settings before any API use. Do not put an API key in chat messages, screenshots, public repositories, or the browser code.

## Windows setup

1. Install Node.js 20 or newer.
2. Open the SMART-AI folder.
3. Double-click START-WINDOWS.bat once. It creates a local .env file if one does not exist.
4. Open .env in Notepad and add your API key after OPENAI_API_KEY=.
5. Save .env, then double-click START-WINDOWS.bat again.
6. Open http://127.0.0.1:3210 in your browser.

Keep the command window open while using NEXUS. Press Ctrl+C in that window to stop the server.

## Manual setup

In a terminal opened inside the SMART-AI folder:

~~~bash
node --version
node server.mjs
~~~

Then visit http://127.0.0.1:3210.

## Configuration

Copy .env.example to .env and edit the values:

- OPENAI_API_KEY: private API key; keep it only in .env.
- OPENAI_MODEL: the model identifier available to your API account.
- OPENAI_BASE_URL: defaults to https://api.openai.com/v1.
- ENABLE_WEB_SEARCH: set to true to allow the optional web-search switch.
- OPENAI_REASONING_EFFORT: default reasoning effort; GPT-6.3 Astra supports high, xhigh, and max. The app also allows per-message selection.
- PORT: local server port; default 3210.

Restart the app after changing .env.

## Privacy and limitations

- Chat history is stored in this browser's localStorage. It is not encrypted; use this only on a trusted device and clear the browser data if needed.
- Messages are sent to the configured AI provider to generate responses.
- store=false is sent with Responses API requests, but this is not a promise of zero data retention; provider policies and account settings still apply.
- The app currently runs locally. It is not a public multi-user service and should not be exposed directly to the internet.
- There is no self-training or automatic model-weight improvement.

## Project structure

~~~text
SMART-AI/
  public/
    app.js
    index.html
    settings.css
    styles.css
  .env.example
  .gitignore
  package.json
  server.mjs
  START-WINDOWS.bat
  README.md
~~~

## API reference

The app uses the Responses API:
https://platform.openai.com/docs/api-reference/responses

The official quickstart is available at:
https://platform.openai.com/docs/quickstart


## Model and reasoning options

The UI sends the selected model and reasoning effort with each new request. The server validates both against a fixed allowlist before calling the Responses API. GPT-6.3 Astra supports high, xhigh, and max reasoning effort; exact model capabilities and account access can change. Web search is a hosted Responses API tool and is only requested when its checkbox is enabled.

The system instructions ask NEXUS to validate assumptions, verify calculations and code, and clearly label uncertainty. This improves the workflow but does not make the model infallible.
