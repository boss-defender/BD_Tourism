# Atlas of Bangladesh — Travel Guide Website

🌐 **Live Website:** [https://boss-defender.github.io/BD_Tourism/](https://boss-defender.github.io/BD_Tourism/)

A cinematic, editorial-style travel guide to Bangladesh's most remarkable landscapes and cultural heritage, built with React, TypeScript, Vite and custom CSS. Hosted for free on GitHub Pages.

## Highlights

- **Cinematic hero slideshow** with self-hosted photography, pause/play, prev/next, slide selectors and a clickable destination marquee.
- **12 richly documented destinations** (Sundarbans, Sajek, Sreemangal, Tanguar Haor, Ratargul, Cox's Bazar, Saint Martin's Island, Kuakata, Bagerhat, Paharpur, Bandarban, Old Dhaka & Sonargaon) with category filters, live search, sorting and grid/list views.
- **Detail drawers** with stories, field facts, experiences, responsible-travel notes, photo galleries, full-screen keyboard-navigable lightbox, Google Maps links and local photo credits.
- **Sticky scrollytelling** ("Water · Forest · Cloud · Earth" — জল, বন, মেঘ, মাটি) with scroll-driven crossfades and clickable chapter navigation, plus a clean stacked layout on mobile and reduced-motion support.
- **Interactive river atlas** using real CC0 administrative boundaries (geoBoundaries) for all eight divisions, Padma/Jamuna/Meghna/Kushiyara river paths, geographic pin positions, division filtering and map zoom.
- **Curated itineraries** with expandable day-by-day plans and one-tap "add route to my trip".
- **Culture journal**, **12-month interactive season planner**, **practical field notes & FAQ**, **saved-trip sketchbook** (localStorage persistence, reordering, undo toasts, offline `.txt` trip brief download) and a **photo credits & licenses modal**.

## Local data & storage note

Saved journeys are stored in the browser's `localStorage` only. They are not synced across devices and are cleared if browser storage is cleared. Map boundaries and photographs are served locally from `dist/` — no external image hotlinks or map APIs are required at runtime.

## Run locally

```bash
npm install
npm run dev       # Vite dev server on port 3000
npm run build     # TypeScript check + production build to dist/
npm run preview   # Serve production dist/ locally
```

## Photography, map & font licenses

See [`CREDITS.md`](./CREDITS.md) and the in-app **Photography & licenses** modal for full per-image attribution, license strings and source links. Most photographs are Creative Commons licensed via Wikimedia Commons; a small number of editorial destination photos are credited and linked to their original publishers. Map boundaries are CC0 (geoBoundaries). Fonts are self-hosted via Fontsource (SIL OFL 1.1), with Noto Serif Bengali bundled for Bengali script.
