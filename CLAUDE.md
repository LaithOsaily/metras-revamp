# متراس (Metras) — Business & Product Overview

This document explains the **website as a business/product**: what it is, who it
serves, how readers move through it, and the business data behind every part.
(For the code/stack, see the short "Technical reference" note at the end.)

---

## 1. What the business is

**Metras (متراس)** is an **independent Arabic-language media platform** covering
**politics, society, culture, and in-depth dossiers** in Palestine and the wider
region.

- **Positioning / editorial stance:** independent journalism that openly *"aligns
  with the narrative from its own position"* (تنحاز إلى الرواية من موقعها) — analysis
  and field reporting, not neutral wire copy.
- **Audience:** Arabic-reading readers interested in Palestine/regional affairs;
  a mix of engaged desktop readers and social-first mobile/younger audiences.
- **Content licensing:** published under **Creative Commons BY-NC-ND** (free to
  share with attribution, no commercial use, no derivatives).
- **Reach channels:** the website plus **Instagram, X, Facebook, Telegram, YouTube,
  SoundCloud** — the site is the hub; social carries video/audio and drives traffic back.

### Business/value pillars
| Pillar | What it is | Business purpose |
|--------|-----------|------------------|
| **Editorial** | Articles, analysis, field reporting, dossiers | Core product / authority & reach |
| **النشرة البريدية (Newsletter)** | Weekly email digest | Owned-audience retention (email list) |
| **أكاديمية متراس (Academy)** | Paid/registered training program | Education product + revenue/community |
| **اسمع متراس (Audio)** | Podcast/audio series (SoundCloud, `#اسمع_متراس`) | Engagement + cross-platform reach |
| **Video / Reels** | Short vertical video (Instagram) | Social growth, younger audience |

---

## 2. Content types (the editorial "products")

| Type | Arabic | Description |
|------|--------|-------------|
| **Section article** | سياسة / مجتمع / ثقافة | Standard piece filed under Politics, Society, or Culture. |
| **Dossier / File** | ملفّ (ملفات) | Multi-part deep investigation; a landing page + constituent chapters (e.g. *"من يحكم الضفّة؟"* → Silent Annexation, Knesset, Salfit, Hawwara…). |
| **Analysis / Featured** | تحليل / مادة مختارة | Evergreen flagship analysis, pinned to the hero regardless of date. |
| **Brief** | مختصر مفيد | Short digest items / quick reads. |
| **Audio episode** | اسمع متراس | Narrated texts, testimonies, poetry (SoundCloud). |
| **Reel / Video** | فيديو | Short vertical clips with a topic tag + view count. |

**Sections (nav taxonomy):** الرئيسية · سياسة · مجتمع · ثقافة · ملفات · مختصر مفيد ·
اسمع متراس · عن متراس · تواصل معنا.

---

## 3. Business data — core entities

These are the "objects" the site is built around and their business-relevant fields:

- **Article** — title, **author**, **category** (سياسة/مجتمع/ثقافة/ملفات), **publish
  date**, **reading time (min)**, standfirst/summary, body (paragraphs, subheads,
  quotes), **hero image**, **tags/topics**, source attribution (المصدر). Optional
  flags: *featured/pinned* (مادة مختارة), *dossier chapter*.
- **Author / Correspondent** — name, **role** (مراسل ميداني، محرّرة، محلّل سياسي…),
  short bio, avatar (initial or photo), and their **latest piece**.
- **Category / Section** — the three editorial sections + ملفات; each has an archive
  page and a **brand color** (Politics = petrol, Society = green, Culture = gold).
- **Dossier / File** — a themed collection: title, intro, and an ordered list of
  **chapters/episodes** (each is an Article).
- **Headline (ticker)** — short "now/breaking" links shown in the top marquee.
- **Reel / Video** — title, **topic tag** (Gaza, Lebanon, West Bank, Academy…),
  **view count**, video file/poster, and outbound Instagram link.
- **Audio episode** — title, episode number, artwork, SoundCloud track.
- **Tag / Topic** — keyword used for discovery (feeds search).
- **Newsletter subscriber** — email (collected via the newsletter form).
- **Contact message** — name, email, message (via Contact form).

> Note: today the content is authored into static pages (sourced from a scrape of
> the live metras.co). There is **no live CMS/database or user accounts** on this
> build — forms are front-end only (no back-end capture yet). See "Business gaps."

---

## 4. Key pages & their business role

| Page | Business role |
|------|---------------|
| **Homepage** | The storefront — orchestrates discovery (see §5). |
| **Article page** | The core consumption unit + engagement surface (share, listen, related, tags). |
| **Category pages** (سياسة/مجتمع/ثقافة) | Section archives for browsing by interest. |
| **Dossier / Files** | Showcases flagship long-form investigations (authority signal). |
| **Brief (مختصر مفيد)** | Fast, digestible entry point. |
| **Listen (اسمع متراس)** | Audio hub — engagement + cross-platform. |
| **Author page** | Builds trust/credibility around writers; surfaces more of their work. |
| **Search** | Intent-driven discovery (client-side, Arabic-aware). |
| **About / Contact** | Brand, mission, and inbound relationship. |
| **Newsletter block** (on many pages) | Primary conversion: turn a reader into a subscriber. |
| **Academy link** | Registration funnel for the paid/education product. |

---

## 5. Homepage as a business surface

The homepage is a curated funnel; each band has a job:

1. **Ticker ("الآن")** — live/latest headlines; signals freshness.
2. **Hero (lead + 4 cards)** — the flagship story (often a **featured/pinned
   analysis**, dated but marked "مادة مختارة") plus four top stories with full
   metadata (category · author · date · reading time).
3. **الأحدث (Latest)** — most recent articles; drives repeat consumption.
4. **Dossier band** — promotes a deep multi-part file (authority + time-on-site).
5. **اختيارات المحررين (Editors' Picks)** — human curation; quality signal.
6. **يتصدر الآن (Trending / Most-read)** — social proof; ranked list.
7. **مراسلون (Correspondents)** — spotlights writers + their latest (trust).
8. **فيديو (Reels)** — short video, links out to Instagram (social growth).
9. **اسمع متراس (Listen)** — audio band (engagement).
10. **Newsletter** — the main on-page conversion CTA.
11. **Footer** — sections, platform links, Academy, social follow, license.

---

## 6. User flows

**A. Discover → Read → Go deeper**
Homepage (hero / latest / trending / picks) **or** section page **or** search →
Article → in-article **related rail ("الأكثر قراءة")** & **"اقرأ أيضاً"** cards &
**tags** → next article or the **dossier** it belongs to.

**B. Reading experience (on an article)**
Reader toolbar: **font size (A−/A+)**, **print**, and **"استمع" (listen — reads the
article aloud in Arabic)**; plus **share** (X/Facebook/Telegram) and **copy link**.
A reading-progress bar tracks scroll.

**C. Search / intent**
Search page filters all articles live as you type, with Arabic normalization
(diacritics/alef/taa-marbuta), or arrive pre-filtered via a **tag link**
(`search?q=<topic>`).

**D. Convert / engage (the business goals)**
- **Subscribe** to the newsletter (owned audience).
- **Register** for the Academy (education product).
- **Follow** on social (reach) / **watch** reels / **listen** to audio.
- **Contact** the newsroom.

**E. Cross-platform loop**
Site → reel/audio → Instagram/SoundCloud → back to site (and social → site).

---

## 7. Engagement / success signals present in the product

- **Reading time** per article (sets reader expectation).
- **View counts** on reels (video performance).
- **"Most-read / Trending"** ranking (popularity).
- **Editors' Picks** (editorial curation).
- Newsletter sign-ups and Academy registrations are the **conversion events**.

---

## 8. Business gaps / TODOs (product-level)

- **Forms are non-functional back-end-wise** — newsletter & contact validate and
  show success UI but **don't persist** anywhere. Needs an email/CRM + form handler
  to actually build the list.
- **No analytics/tags wired** — no measurement of the funnels above.
- **A few stories are stubs** — some titles (e.g. *طوفان الأرض والنفس*, *أكاديمية
  متراس details*, *الاقتصاد الفلسطيني/الشيكل*) link to a placeholder article pending
  real content.
- **No CMS/accounts** — content is hand-published; scaling editorial needs a CMS.
- **Academy** is only a link out — no on-site registration/checkout flow.

---

## Technical reference (for developers)

Static hand-authored HTML (no page build), vanilla JS (`assets/site.js`), design
system in `assets/styles.css`, additive Tailwind v4 compiled to `assets/tailwind.css`
(`npm run css`). Content was authored from `metras-content.json` (a scrape of
metras.co) — nothing loads it at runtime. Full engineering notes previously lived
here; ask if you want them restored as a separate `ENGINEERING.md`.
