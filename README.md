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

Deploy the `dist/` folder, for example on Netlify (publish directory `dist`, build command `npm run build`).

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
