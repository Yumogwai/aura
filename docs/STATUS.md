# Aura — Project Status

> Living state file. CLAUDE.md holds the stable rules; this holds what's happening right now.

**Current phase:** First deploy (Phase 6)
**Last updated:** 2026-06-15

## ✅ Done
- Discovery + lean scope agreed: static, no-account portfolio toy (skip auth/payments/legal pages)
- Stack chosen: Vite + React 19 + TypeScript + Tailwind v4 + Motion + html-to-image
- Scaffolded; production build green
- Design: "liquid glass" ethereal direction implemented and verified live in the dev preview
- Aura engine (`src/lib/aura.ts`): local sentiment/keyword → mood family → curated palette + blurb
  (hashed for stability; hybrid seam to swap in Claude later)
- Flow wired: input → "reading" beat → reveal, plus download/share (html-to-image + Web Share)

## 🔨 In progress
- First deploy to GitHub Pages — repo `Yumogwai/aura`, target URL `https://yumogwai.github.io/aura`

## ⏭️ Next
- Confirm the live URL actually loads the app
- (Optional) swap the local engine for real Claude via a Cloudflare Worker
- (Optional, if it grows) analytics, custom domain, favicon/OG image, richer mood lexicon

## ❓ Open decisions / parking lot
- AI provider when we add it (leaning Claude, per the product's ecosystem)
- Whether to add a favicon + OG/social-preview image for nicer link sharing
