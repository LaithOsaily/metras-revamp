# متراس — Next.js app (engineering)

Revamp of the Metras site as a **Next.js 15 App Router** app. For the *business*
model, entities, and user flows this implements, see the root `../CLAUDE.md`.

## Stack
- **Next.js 15.5** (App Router) + **React 19** + **TypeScript**.
  - Pinned to 15 (not 16) because the local Node is 20.1; Next 16 needs ≥20.9.
    Bump Node to ≥20.9 to move to Next 16.
- **Tailwind CSS v4** (via `@import "tailwindcss"` in `app/globals.css`). The brand
  design system (ink/gold/paper, IBM Plex Sans Arabic + Unna + Assistant) is mapped
  into the Tailwind theme with `@theme`, so `bg-ink`, `text-gold-deep`, `font-ar`,
  `text-cat-politics`, etc. work.
- **RTL Arabic:** `<html lang="ar" dir="rtl">` in `app/layout.tsx`. Use logical
  utilities (`ms-/me-/ps-/pe-/start/end`), never left/right.
- Fonts via `next/font/google` (self-hosted at build): IBM Plex Sans Arabic, Unna,
  Assistant → CSS vars `--font-ibm-arabic / --font-unna / --font-assistant`.

## Commands
```bash
npm run dev      # dev server
npm run build    # production build (SSG/ISR) — run before shipping
npm run start    # serve the production build
npm run lint     # eslint (flat config via FlatCompat)
```

## Structure
```
app/
  layout.tsx            root: fonts, RTL, <Masthead/> + <Footer/>, metadata
  globals.css           Tailwind + brand @theme + base + ticker keyframes
  page.tsx              Home (Ticker, Hero, Latest, Dossier band, Trending, Newsletter)
  [section]/page.tsx    /politics /society /culture archives (SSG)
  article/[slug]/       article detail (generateStaticParams + generateMetadata)
  files/                dossiers index + files/[dossier] detail
  author/[slug]/        author page
  search/page.tsx       search (server, reads ?q=; Dynamic)
  listen/ about/ contact/ brief/   standalone pages
components/              Masthead, Footer, Ticker, Hero, ArticleCard, Newsletter,
                        CategoryTag, ui (Byline/SectionHead/Dot)
lib/
  types.ts              business entities (Article, Author, Category, Dossier, Reel…)
  wp.ts                 LIVE metras.co WordPress engine (fetch + normalize posts)
  api.ts                data-access functions — the ONLY thing pages/components call
  content.ts            reels + audio + category defs (everything else is live)
public/assets/          logo, reel posters, audio artwork
```

## The data layer is the key design decision (now LIVE)

Pages/components **never import the data source directly** — they call async functions
in **`lib/api.ts`** (`getArticles`, `getArticleBySlug`, `getFeaturedArticle`,
`getDossier…`, `searchArticles`, …).

**Articles/authors/categories/tags/images are LIVE from `metras.co/wp-json`**, fetched
and normalized in **`lib/wp.ts`** (latest 100 posts + on-demand for older slugs; author
names/photos are scraped from each post's byline because the WP users endpoint is locked).
Reels + audio (Instagram/SoundCloud embeds, not WP posts) still come from `content.ts`.
The functions are `async` so the source is swappable without touching the UI.

## Conventions
- **Server Components by default.** Only `Newsletter` and `contact` are Client
  Components (`"use client"`) because they hold form state.
- **Rendering:** static + **ISR** via `export const revalidate = 300` on content
  pages. Dynamic routes use `generateStaticParams`. `/search` is dynamic (per query).
- **Category color-coding** lives in `components/CategoryTag.tsx` (politics=petrol,
  society=green, culture=gold) — AA-safe on paper.
- **Images:** plain `<img>` for now (keeps remote SoundCloud artwork + many local
  images config-free). Swap to `next/image` later and add `images.remotePatterns`.
- **Async `params`/`searchParams`:** Next 15 makes these Promises — always `await`.

## Guidelines / gotchas — DO NOT repeat these

These are recurring problems we hit; follow them to avoid re-breaking things.

1. **Never run `npm run build` while `npm run dev` is live.** The production build
   overwrites `.next` and dev then serves a half-built app → blank/500 pages.
   Recovery: stop dev, `rm -rf .next`, restart. Always stop dev before building.
2. **Every request to metras.co needs a browser `User-Agent` header.** Article HTML
   pages (used for author name/photo scraping) return **403** to non-browser UAs.
   The REST API is more lenient, but we send the UA on all fetches anyway (`lib/wp.ts`).
3. **First live load is slow (~30–40s)** because it fetches 100 posts + scrapes 100
   bylines, then caches (module memo + Next fetch cache). Don't mistake it for a hang.
4. **Keep `.next/cache` when restarting dev** (don't `rm -rf .next` unless corrupted)
   so the byline/REST fetches stay cached and reloads are fast.

## Known gaps / next steps

- **Not under git / not deployed** — `git init`, push to GitHub, deploy on Vercel.
- Forms (`Newsletter`, `contact`) are front-end only — wire to an email/CRM (e.g. Resend).
- Author names/photos rely on byline scraping (WP users endpoint is locked); some
  writers show an initial when only the default WP avatar exists.
- No analytics wired (add Vercel Analytics after launch).
- `next/image` migration + `favicon`/OG image pass; move the WP base URL to `.env`.
