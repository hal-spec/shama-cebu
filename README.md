# SHAMA Travel & Tours: React version

A recreation of the SHAMA site (the static HTML in the folder above) built with Vite, React 19, TypeScript and Tailwind CSS v4. It keeps the same content, design, motion, analytics and SEO.

## Run it

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, build, then pre-render every page into dist/
npm run preview   # serve dist/ locally
npm run check:consent  # after a build: proves no tracking runs before "Accept" (uses your Chrome)
```

Hosted on Vercel at https://shama-cebu.vercel.app: every push to GitHub's main branch deploys (settings in `vercel.json`: build `npm run build`, output `dist`).

## How it fits together

- **Pre-rendered pages:**
  - `npm run build` renders each page to static HTML: `dist/index.html`, `dist/<page>/index.html` and `dist/404.html`. Search engines see the full content, title, description, canonical, Open Graph tags and JSON-LD before any JavaScript runs, as with the original.
  - The browser then hydrates the page into React.
  - The head data for each page is in `src/seo/head-data.json`.
- **Pages:**
  - `src/routes.tsx` lists the pages.
  - The service and policy pages are in `src/pages/content/`. They were converted from the original HTML.
  - Links are plain `<a href>`, so there is no client-side router.
- **Styling:**
  - Tailwind utility classes are in the components.
  - Theme colors and breakpoints are in `src/index.css` (`@theme`). The breakpoints match the original media queries; for example, `max-tab:` means 740px and narrower.
  - The animated pieces have hand-written CSS in `src/styles/`: hero, steps, postcards, Journey, and the policy pages.
- **Shared data:**
  - Phone numbers, email and social links are in `src/data/contact.ts`.
  - The fleet and its rates are in `src/data/fleet.ts`.
  - FAQ, reviews and destinations are in `src/data/content.tsx`.
- **Switches on `<html>` in `index.html`:**
  - `data-motion="off"` turns off every animation.
  - `data-journey="off"` hides the SHAMA Journey.
- **Analytics:** GA4 and Plerdy load only after a visitor taps "Accept" on the cookie bar (`src/lib/analytics.ts`).
- **Home hero:**
  - Three stacked layers make the giant "SHAMA" sit behind the van: `public/hero-photo.webp` (the photo), the word, and `public/hero-front.webp` (the van and everything below its roof, transparent above).
  - Layout and motion are in `src/styles/hero.css` and `src/components/Hero.tsx`.
  - Both images are made from the full-size original `art/hero-bridge.png` (not deployed) by `node scripts/hero-layers.mjs`. To use another photo, run `node scripts/hero-layers.mjs path/to/photo.png`, then adjust `--ratio` and the word's `bottom` in `hero.css`.
- **Booking:** the quote form (`src/components/QuoteForm.tsx`) writes the customer's message and opens Messenger, Viber, SMS or email. Nothing is stored or sent by the website itself.

## Going back to the previous design

The design before the 2026-12-12 redesign is saved two ways:

- **In Git:** the tag `before-redesign`. To see it, run `git checkout before-redesign`. To return the project to it for good, run `git reset --hard before-redesign`; this throws away later changes, so commit or copy them first.
- **As a read-only zip:** `../../restore-points/SHAMA React site before redesign 2026-12-12.zip`. Unzip it anywhere, then run `npm ci` and `npm run build`.

The live site keeps every earlier deploy too: in Vercel, open Deployments, pick one and choose Promote to Production (or Instant Rollback).
