# NEXUS AI

A local AI chat application with a dark, responsive interface, saved chat history, optional web search, and a private server-side API key.

## What it does

- Chat interface with multiple conversations saved in your browser.
- Calls the OpenAI Responses API from a local Node.js server.
- Optional web search, when enabled in the local configuration.
- Keeps the API key on your computer. The browser never receives it.
- Binds to 127.0.0.1, so the development server is intended for use on this computer only.
- Basic request-size limits and local rate limiting.

## Important: what this AI is

NEXUS is an application around an existing AI model. It does not train a new frontier model and cannot guarantee that it is smarter than ChatGPT or any other system. Its capabilities depend on the model selected in your API account, the available tools, and the quality of the instructions.

The default model in .env.example is gpt-6.3-astra. Model availability depends on the API account. You can change OPENAI_MODEL in .env to a model available to your account.

## Requirements

- Windows, macOS, or Linux.
- Node.js 20 or newer.
- An API key for a compatible OpenAI Responses API account.
- Internet access for model requests.

API usage is billed separately from a ChatGPT subscription. A stronger model and optional web searches can cost more. Ask a parent or guardian to review account access, payment settings, and expected costs before enabling paid API use. Do not put an API key in chat messages, screenshots, public repositories, or the browser code.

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
- OPENAI_REASONING_EFFORT: optional reasoning effort supported by the selected model.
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
