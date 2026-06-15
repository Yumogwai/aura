# Aura — Project Status

> Living state file. CLAUDE.md holds the stable rules; this holds what's happening right now.

**Current phase:** Live — v1 deployed 🎉
**Last updated:** 2026-06-15

## ✅ Done
- Discovery + lean scope agreed: static, no-account portfolio toy (skip auth/payments/legal pages)
- Stack: Vite + React 19 + TypeScript + Tailwind v4 + Motion + html-to-image
- Scaffolded; production build green
- Design: "liquid glass" ethereal direction, implemented and verified live in the dev preview
- Aura engine (`src/lib/aura.ts`): local sentiment/keyword → mood family → curated palette + blurb
  (hashed for stability; hybrid seam to swap in Claude later)
- Flow: input → "reading" beat → reveal, plus download/share (html-to-image + Web Share)
- Repo: github.com/Yumogwai/aura (public)
- CI/CD: GitHub Actions builds and publishes to Pages on every push to `main`
- **Deployed live: https://yumogwai.github.io/aura — verified (200, /aura/ assets load)**

## 🔨 In progress
- — nothing in flight

## ⏭️ Next (all optional)
- Swap the local engine for real Claude via a Cloudflare Worker (the `generateAura()` seam)
- Bump the GitHub Actions (checkout / setup-node / upload-artifact) off the deprecated Node 20 runtime
- Polish: favicon + OG/social-preview image, richer mood lexicon, analytics, custom domain

## ❓ Open decisions / parking lot
- AI provider when we add it (leaning Claude)
- GitHub identity note: an env token operates as **Yumogwai** (overrides the Beablod keyring), so the
  repo and deploy live under Yumogwai
