# EnglishPod Pilot

Local English learning app for the first 20 EnglishPod episodes.

## What is included

- Dialogue study with per-line playback, common pattern highlights, and clickable key vocabulary highlights for Episodes 11-20
- Full-dialogue playback with line highlighting
- Persistent local audio cache for dialogue, pattern, and vocabulary audio after first playback
- Common pattern cards with Chinese explanations, usage notes, and examples
- Key and supplementary vocabulary review
- Speaking practice with browser speech recognition when available
- AI roleplay for character A/B practice
- Mixed vocabulary and pattern quiz
- Local progress tracking with `localStorage`
- Gemini calls routed through the local Vite API proxy

## Run locally

1. Put your Gemini key in `.env.local`:

   ```bash
   GEMINI_API_KEY=your_key_here
   ```

   This key is read only by the local Vite API proxy and is never bundled into or sent to the browser. Do not add a `VITE_`-prefixed copy: any `VITE_*` variable is inlined into the client bundle and would expose the key.

2. Start the app:

   ```bash
   npm run dev
   ```

3. Open `http://127.0.0.1:3000`.

Static dialogue, pattern, vocabulary, speaking practice, and quiz content works without an API key. Audio playback uses Gemini TTS when `GEMINI_API_KEY` is available and automatically falls back to the browser's built-in English voice when it is not. Dialogue, pattern, and vocabulary Gemini audio is saved in the browser's local IndexedDB cache after first playback, or by clicking `Cache Audio` in the dialogue tab. Roleplay audio is not saved because every response is different. AI study guide, translation, and roleplay require `GEMINI_API_KEY`.
