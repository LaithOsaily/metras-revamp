# متراس — Next.js

Revamp of the Metras (متراس) independent Arabic news platform. RTL, editorial,
faithful to the brand design system.

> **Docs:** `CLAUDE.md` (engineering: stack, structure, conventions) ·
> `../CLAUDE.md` (business/product: entities, sections, user flows).

## Stack
- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** with the brand theme mapped into `@theme` (`bg-ink`,
  `text-gold-deep`, `font-ar`, `py-band-y`, `gap-card-gap`, …)
- **RTL Arabic** (`<html lang="ar" dir="rtl">`), logical utilities only
  (`ms-/me-/ps-/pe-`)
- Fonts via `next/font/google`: IBM Plex Sans Arabic, Unna, Assistant
- Server Components by default (only `Newsletter` + `contact` are client)

## Getting started
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (SSG + ISR)
npm run start    # serve the production build
npm run lint
```
The project is pinned to **Next 15** so it runs on Node 20.1+ (Next 16 needs ≥ 20.9).

## Routes
| Path | Page |
|------|------|
| `/` | Home — Ticker, Hero, Latest, Dossier, Editors' Picks, Trending, Correspondents, Reels, Listen, Newsletter |
| `/politics` · `/society` · `/culture` | Section archives |
| `/article/[slug]` | Article |
| `/files` · `/files/[dossier]` | Dossiers index + detail |
| `/author/[slug]` | Author page |
| `/search?q=` | Search (Arabic-normalized) |
| `/listen` · `/brief` · `/about` · `/contact` | Standalone pages |

## Architecture — the one thing to know
Pages/components **only** call the async functions in **`lib/api.ts`**. Today those
read mock data from `lib/content.ts` (seeded from the metras.co scrape). To go live
on **headless WordPress** (`metras.co/wp-json`), reimplement `lib/api.ts` against the
REST API — **nothing in the UI changes**.

```
app/            routes (RootLayout = fonts + RTL + Masthead + Footer)
components/     Masthead, Footer, Ticker, Hero, ArticleCard, EditorsPicks,
                Correspondents, Reels, ListenBand, Newsletter, CategoryTag, ui
lib/            types.ts (entities) · content.ts (mock) · api.ts (data access)
public/assets/  images ported from the static site
```

## Known gaps
- Newsletter + contact forms validate but **don't persist** — wire to an email/CRM.
- Content is mock data (~9 articles) until the WordPress swap.
- No analytics (GA4) wired; `next/image` migration pending.
