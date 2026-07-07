# Aura — Development Guidelines

## Project Overview

Aura is a tiny web app: type one sentence about your day and instantly get a shareable "aura card" —
an AI-styled color gradient, a one-word mood, and a short, playful horoscope-style blurb, downloadable
or shareable as an image. No account, no backend; everything runs in the browser. It's a portfolio
piece, not a business — keep the logic simple and lean hard into the visuals.

- **Stage:** pre-launch (first deploy)
- **Audience:** anyone who wants a fun, instant, shareable moment
- **Monetization:** none (portfolio piece)

## Tech Stack

| Layer | Technology | Notes |
|-------|------------|-------|
| Framework | Vite + React 19 | static SPA, no SSR/server |
| Language | TypeScript (strict) | |
| Styling | Tailwind CSS v4 | `@tailwindcss/vite`, theme in `src/index.css` |
| Motion | Motion (Framer Motion) | the reveal animation |
| Card → image | html-to-image | client-side PNG export + Web Share |
| Aura engine | local heuristic (`src/lib/aura.ts`) | hybrid: swappable for Claude later |
| Database / Auth / Payments | none | stateless, no accounts |
| Hosting | GitHub Pages (Actions) | auto-deploys from `main` |

> This table is the source of truth for the stack. If it changes, update it in the same commit.

## Project Structure

```
src/
  lib/
    aura.ts         # the aura engine: sentence -> mood + blurb + palette
    exportCard.ts   # html-to-image PNG export + Web Share / download
  components/
    AuraCard.tsx    # the shareable liquid-glass card (the image-export target)
  App.tsx           # the one screen: input -> reading -> reveal
  index.css         # Tailwind v4 import + @theme fonts
docs/               # project docs (STATUS.md = living state)
.github/workflows/  # deploy.yml -> builds and publishes to GitHub Pages on push to main
```

## The aura engine (the one important seam)

All generation goes through `generateAura(sentence)` in `src/lib/aura.ts`. Today it's deterministic
local logic: sentiment + keyword lexicons pick a mood *family*, then a hash of the sentence picks the
mood word, a curated palette, and a blurb — so the same sentence always yields the same aura (shareable
and stable). **Hybrid by design:** to add real AI later, swap the body of `generateAura` to call Claude
via a small serverless function (e.g. a Cloudflare Worker — GitHub Pages can't run server code, so the
API key must live there, never in this bundle). The UI and the card don't change.

## Communication

Lead with the result and what the user will SEE. The owner is product/design-minded but comfortable in
the terminal for setup/deploy — give exact copy-paste commands there. Mirror the language the owner
writes in (English so far).

## Confirm before irreversible

Just do reversible code/UI/copy changes. Confirm first for anything outward or hard to undo (new public
repo, custom domain, spending money). Quote the action, get a yes, then proceed.

## Never fabricate status

"Build passed", "deployed", "it works" — only after the action actually ran this session and you saw the
result. An honest "not verified" beats a fabricated "done".

## Definition of done

- [ ] `npm run build` clean (runs `tsc -b` + `vite build`)
- [ ] UI changes visually verified (local dev or the live site)
- [ ] Committed + pushed to `main`
- [ ] Deploy verified live (the Pages URL actually loads the change — not just "pushed")
- [ ] `docs/STATUS.md` updated to reflect the new state

## Living status

This file holds the stable rules and changes rarely. The current phase / what's done / what's next live
in `docs/STATUS.md`.

## Intentionally omitted (this is a tiny static toy)

Add these only if Aura grows: sub-agents, freshness hooks, a CI test suite, error monitoring (Sentry),
auth/payments, and `/privacy` + `/terms` (not required until there are accounts, payments, or ads).

## Self-learning (bake lessons into the structure)

This project keeps a running lessons file — `docs/LESSONS.md` (some projects use `docs/PLAYBOOK.md`) —
holding the accumulated do's, don'ts, and gotchas we've already paid for.

- **Read it before non-trivial work here.** Don't relearn a lesson we already have.
- **After any substantial change or fix, append the lesson**: what we tried, what failed, the rule now.
- **Prefer enforcement over reminders.** Where a lesson can become a check/gate, add it — the way EasyEMI
  turned its YMYL fact-check into `tools/validate.mjs`. A checked invariant beats a sentence in a doc.

The root `_system/daily/` log is the chronological "what we did"; this file is the durable "what we know now."
