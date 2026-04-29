# Vibe Check Web

A visual frontend for the Vibe Check Browserbase Function. Paste a URL and get a live-feeling website vibe report with a radar score, screenshot annotations, audience guess, personality card, signal chips, and a scan storyboard.

The app includes a demo fallback, so it can be explored before the backend is deployed.

## Run locally

```bash
pnpm install
pnpm dev
```

## Connect to the backend

Copy `.env.example` to `.env` and set:

```bash
VITE_VIBE_CHECK_API_URL=https://api.browserbase.com/v1/functions/YOUR_FUNCTION_ID/invoke
VITE_BROWSERBASE_API_KEY=your_browserbase_api_key
```

Then submit a URL from the app. If no endpoint is configured, the app renders a polished sample report.
