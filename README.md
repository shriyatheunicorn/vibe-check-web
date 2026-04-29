# Vibe Check Web

A luxe space-themed frontend for the Vibe Check Browserbase template. Paste a URL and the app turns a browser agent's first impression into a visual report with a radar score, screenshot annotations, audience guess, personality card, signal scan, and scan storyboard.

This repo is the presentation layer. The browser automation lives in the companion backend repo: [`vibe-check-function`](https://github.com/shriyatheunicorn/vibe-check-function).

## What this template shows

Most website audits feel like spreadsheets. Vibe Check reframes the audit as a first-contact diagnostic: the backend visits a site like a curious customer, then the frontend renders the result as a polished, visual dashboard.

The app is built to make the output feel instantly demoable:

- A URL input starts the check.
- A score card summarizes the overall read.
- A radar chart compares clarity, trust, energy, polish, memorability, and conversion confidence.
- A screenshot panel highlights important first-impression zones.
- Signal cards explain what raised or lowered confidence.
- A storyboard shows what the agent noticed while scanning.

## How it works

The frontend calls a Browserbase Function endpoint with this payload:

```json
{
  "params": {
    "url": "https://example.com"
  }
}
```

The backend returns a typed `VibeReport` object. The UI uses that object directly to render every section of the dashboard:

- `scores` drives the radar chart and overall score.
- `verdict` fills the summary card.
- `audience` fills the audience confidence panel.
- `personality` fills the personality card.
- `signals` fills the signal scan.
- `storyboard` fills the timeline.
- `annotations` positions callouts over the screenshot area.
- `screenshot`, when present, displays the real captured page.

If no backend endpoint is configured, the app falls back to a demo report so the interface can still be explored.

## Design direction

The UI is intentionally more theatrical than a standard SaaS dashboard. The visual system uses:

- a deep space background with subtle star fields,
- glassy panels with thin cyan borders,
- ultraviolet, cyan, and champagne accents,
- glowing radar and annotation states,
- compact dashboard cards instead of marketing sections.

The goal is to feel like a premium mission-control console for website perception.

## Run locally

```bash
pnpm install
pnpm dev --host 127.0.0.1
```

Open:

```txt
http://127.0.0.1:5173/
```

## Connect to the local backend

Create `.env`:

```bash
VITE_VIBE_CHECK_API_URL=http://127.0.0.1:14113/v1/functions/vibe-check/invoke
```

Then run the backend from the companion repo:

```bash
cd ../vibe-check-function
pnpm dev
```

## Connect to a deployed backend

After publishing the Browserbase Function, set:

```bash
VITE_VIBE_CHECK_API_URL=https://api.browserbase.com/v1/functions/YOUR_FUNCTION_ID/invoke
VITE_BROWSERBASE_API_KEY=your_browserbase_api_key
```

Then restart the frontend dev server.

## Customize it

Useful places to edit:

- `src/App.tsx`: dashboard layout and API call flow.
- `src/styles.css`: space/cybercore visual system.
- `src/types.ts`: report schema shared with the backend.
- `src/demoReport.ts`: fallback report for demos without a backend.
