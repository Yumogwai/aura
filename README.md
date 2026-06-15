# Aura ✦

Type one sentence about how your day went, and Aura instantly gives you a shareable **aura card**:
an AI-styled color gradient, a one-word mood, and a short, playful horoscope-style blurb. One tap to
download or share it as an image. No account — just type and get your aura.

**Live:** https://yumogwai.github.io/aura

## How it works

It's a tiny static app — everything runs in the browser, nothing is stored.

- You type a sentence → `generateAura()` reads it (sentiment + keyword cues), picks a **mood family**,
  then a hash of your sentence selects the mood word, a curated **gradient palette**, and a blurb. The
  same sentence always returns the same aura, so a shared card matches what you saw.
- The card is rendered to a PNG with `html-to-image` and shared via the Web Share API (or downloaded).

The engine is **hybrid by design**: `generateAura()` in [`src/lib/aura.ts`](src/lib/aura.ts) is a clean
seam. Today it's local logic; swapping in real Claude later is a one-file change (the API key would live
in a small serverless function, since this site is fully static).

## Tech

Vite · React 19 · TypeScript · Tailwind CSS v4 · Motion · html-to-image · GitHub Pages

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
```

## Deploy

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds
and publishes `dist/` to GitHub Pages.
