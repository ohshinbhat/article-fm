# X Listen Chrome Extension (MV3)

Production-ready Chrome extension scaffold using Manifest v3 + React + TypeScript + Vite.

## Features

- Injects a `▶ Listen` button on `twitter.com/*` and `x.com/*` pages.
- Extracts article-like content (`title`, `author`, `body`, `url`) from the active page.
- Sends extracted content to the background script.
- Background worker mocks `/api/tts` and returns a fake audio URL.
- Renders a floating mini-player in the top-right using React + Tailwind + Zustand.
- Handles SPA navigation changes via `MutationObserver` and History API hooks.

## Tech Stack

- Manifest v3
- React + TypeScript
- Vite + `@crxjs/vite-plugin`
- Tailwind CSS
- Zustand

## Run

```bash
npm install
npm run build
```

Load the generated extension from `dist/` via `chrome://extensions`:

1. Enable **Developer mode**.
2. Click **Load unpacked**.
3. Select `/Users/ohshinbhat/Desktop/twt-ttl/dist`.
4. Open a tweet detail page like `https://x.com/<user>/status/<id>`.
5. Click `▶ Listen` and the floating player should appear top-right and auto-play.

## Mock API behavior

The service worker in `src/background/index.ts` currently simulates `/api/tts` and returns:

- `https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3`

Swap this with the real backend call later.
