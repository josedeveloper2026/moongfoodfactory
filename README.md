# Moong Food Factory

A modern startup landing page for Moong — a confectionery product innovation company targeting investors, accelerators, and strategic partners.

## Pages

- **Home** — Hero, Who We Are, What We Do, Products, Why Moong?, Investor section, CTA
- **Products** — Product portfolio, categories, future pipeline
- **Company** — Story, mission/vision, timeline, team, partnership opportunities
- **Contact** — Contact info, map, form

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Deploy on GitHub Pages

The site deploys automatically when changes are pushed to `main`. The workflow builds the app and publishes to the `gh-pages` branch.

**Live URL:** https://josedeveloper2026.github.io/moongfoodfactory/

### First-time setup

1. Open the repo on GitHub → **Settings** → **Pages**
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**
3. Set **Branch** to `gh-pages` and folder to `/ (root)`
4. Save, then wait for the **Deploy to GitHub Pages** workflow to finish in the **Actions** tab

If the site shows a blank page, the Pages source is likely pointing at `main` instead of `gh-pages`. The `main` branch contains source code only — the built site lives on `gh-pages`.

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS v4
- React Router

## Design

- Primary color: `#E53935` (Moong red)
- Typography: Plus Jakarta Sans
- Style: Apple / Stripe / Notion inspired startup landing page
