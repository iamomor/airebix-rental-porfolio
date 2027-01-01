# Airebix Rental Portfolio — Next.js

Exact conversion of the approved HTML prototype to **Next.js (App Router) +
React + Tailwind CSS + GSAP**. Same design, same starting hero, same
scroll animation, same copy, all 30 functional service demos, same
personalization. Nothing redesigned, no feature added or removed.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (fully static page)
npm run start      # serve the production build
```

No environment variables are needed.

## Deploy on Vercel (push = deploy)

1. Create a GitHub repo (e.g. `airebix-rental-portfolio`) and push this folder:
   ```bash
   git init && git add . && git commit -m "Airebix rental portfolio"
   git branch -M main
   git remote add origin https://github.com/<you>/airebix-rental-portfolio.git
   git push -u origin main
   ```
2. Go to vercel.com → **Add New → Project** → import the repo.
3. Framework preset: **Next.js** (auto-detected). Leave build/output settings
   as default. No env vars.
4. **Deploy.** Every later `git push` redeploys automatically.

Or with the Vercel CLI: `npm i -g vercel && vercel --prod`.

## Personalized hot-outreach links

Append the suffix from the Owner panel (footer → "Owner · Personalize") to
the deployed address, e.g.:

```
https://your-site.vercel.app/?client=Hartman%20Rental&city=Austin&country=USA&place=Industrial%20Parkway&phone=(512)%20555-0148&machine=Kubota%20U35&rate=315&currency=$&gap=missed-calls
```

The client lands directly on his own gap story, already solved, with his
name/city/machine/rate throughout. Service demos also open directly:
`#/system/missed-calls`, `#/system/crm`, … (all 30).

## Performance choices (why it is fast)

- **Fully static page** — prerendered at build, served from Vercel's edge.
- **Engine code-split** — the demo/choreography engine loads via dynamic
  import after first paint, out of the first-load bundle.
- **Images** — the prototype embedded 12 MB of base64 photos; here they are
  8 optimized WebP files (~1.3 MB total, most lazy-loaded, immutable cache).
- **Fonts** — `next/font` self-hosts Archivo + Cormorant Garamond subsets
  with `display: swap`; no render-blocking Google Fonts request.
- **Animation** — transform/opacity only, GSAP ticker drives the same
  scroll-scrub lerp math as the prototype (identical motion, no thrash).
- **Tailwind** is wired via PostCSS; preflight is intentionally omitted
  because the approved design ships its own reset — preflight would shift
  pixels. The design CSS is the prototype's, verbatim.

## Structure

- `app/page.tsx` — static page
- `components/SiteMarkup.tsx` — markup converted 1:1 from the prototype
- `components/EngineBoot.tsx` — dynamic-imports the engine after paint
- `lib/engine.ts` — all 30 demos, personalization, owner panel, choreography
- `app/globals.css` — Tailwind layers + prototype CSS verbatim
- `public/images/` — optimized WebP photography
