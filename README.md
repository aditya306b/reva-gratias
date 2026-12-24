# Reva Gratias website

Corporate and commercial estate boutique: management consulting, real estate advisory, growth consulting, training and coaching, investment consulting.

Next.js 16 (App Router), Tailwind CSS 4, TypeScript. No database; all content is sample data in `src/data/`.

## Run

```
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
```

## Where things are

- `src/data/`: company details, services, team, case studies, testimonials, FAQ, blog posts. Replace the sample content here.
- `src/app/`: pages (home, about, services and service detail, work, insights and article, contact, calculator, legal) plus sitemap, robots, icon and OG image.
- `src/components/`: header, footer, theme toggle, reveal animations, calculator, forms.
- `src/app/api/contact/route.ts`: demo endpoint that validates and acknowledges. Connect an email service or CRM before launch.
- Set the real domain in `src/data/site.ts` (`url`).

## Theme

Light and dark, saved in `localStorage` (`rg-theme`), defaulting to the system preference. Colours are CSS variables in `src/app/globals.css`.

## Test

With the site running (`pnpm start -p 3200`): `node e2e/run.mjs http://127.0.0.1:3200`. Uses Playwright (`playwright-core`, driving the system Chromium at /snap/bin/chromium) and axe-core. Checks every page in light and dark on desktop and mobile (status, theme, overflow, accessibility, console errors), the mobile menu at six widths and in both themes (real panel size, every link visible and not covered, tap navigation, Escape and Close, scroll lock), the desktop Services dropdown (hover and keyboard), and the interactions (theme toggle, blog filter and search, calculator, contact form, FAQ, no-JS). Screenshots go to `~/snap/chromium/common/reva-shots/`.

## Signature features
- **Interactive skyline hero**: five towers, one per service; hover/focus (or tap once, then tap again) to preview, click to open. Pointer parallax; stars and lit windows in dark mode.
- **Reva Estate Index**: city and measure pickers, drag-to-scrub chart (sample data in `src/data/index.ts`).
- **Command palette**: Ctrl/⌘ + K, `/`, or the header Search button; searches pages, services and articles.
- Spotlight and tilt on cards (mouse only), word-by-word headline; all disabled under reduced motion.
- Palette: Oxblood & Champagne (tokens in `src/app/globals.css`).

## Redesign (24 Dec 2026)
"Pine and Lime" palette (no beige), Bricolage Grotesque display type, dark hero stage, market ticker, services bento, Compass guide, process rail, Impact Replay and a mobile booking bar. Every component and the reasoning behind it is in [DESIGN_GUIDE.md](DESIGN_GUIDE.md).

## GitHub Pages

The site deploys to https://aditya306b.github.io/reva-gratias/ on every push to `main` (`.github/workflows/pages.yml`).
The Pages build is a static export (`PAGES=1`, base path `/reva-gratias`). It drops the server-only `/api/contact` route, so on Pages the contact form opens the visitor's mail app (`NEXT_PUBLIC_STATIC=1`). The normal `pnpm build` and `pnpm start` keep the API route.
