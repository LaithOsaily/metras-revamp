/* متراس — live WordPress data engine (metras.co/wp-json).
   Fetches + normalizes real posts into our Article/Author types. lib/api.ts is
   the public surface the UI calls; it delegates here. Reels/audio (Instagram +
   SoundCloud, not WP posts) still come from lib/content.ts.

   Notes:
   - The WP users endpoint is locked (401) and the author embed is empty, so author
     names are scraped from each post's rendered byline (/author/<slug>/), cached.
   - "ملفات/dossiers" is not a WP taxonomy here, so getDossiers (in api.ts) builds a
     curated selection from recent articles.
   - Scope: the latest ARTICLE_LIMIT posts populate lists; any older slug is fetched
     on demand in getArticleBySlug. */

import type { Article, CategorySlug } from "./types";

const BASE = "https://metras.co/wp-json/wp/v2";
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
const ARTICLE_LIMIT = 100;

// WP category id → our section. Anything else falls back to "files".
const CAT_MAP: Record<number, CategorySlug> = { 29: "politics", 32: "society", 198: "culture" };

const AR_MONTHS = [
  "كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران",
  "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول",
];

// ---- html helpers -------------------------------------------------------

function decodeEntities(s: string): string {
  return s
    .replace(/&#8217;|&#8216;/g, "'")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&#8211;|&#8212;/g, "—")
    .replace(/&#8230;/g, "…")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)));
}
function stripTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

/** WP content.rendered HTML → ordered body blocks (p / h2 / quote). */
function parseBody(html: string): Article["body"] {
  const blocks: Article["body"] = [];
  const re = /<(p|h2|h3|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const tag = m[1].toLowerCase();
    const text = stripTags(m[2]);
    if (!text || text.length < 2) continue;
    if (/^(اقرأ أيضاً|اقرأ أيضًا|شارك المقال|المصدر)/.test(text)) continue;
    const type = tag === "blockquote" ? "quote" : tag === "p" ? "p" : "h2";
    blocks.push({ type, text });
  }
  return blocks;
}

function arDate(iso: string): { date: string; display: string } {
  const d = new Date(iso);
  return { date: iso.slice(0, 10), display: `${d.getDate()} ${AR_MONTHS[d.getMonth()]} ${d.getFullYear()}` };
}

// ---- fetch --------------------------------------------------------------

async function wpFetch<T>(path: string, revalidate = 300): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "User-Agent": UA },
    next: { revalidate },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`WP ${res.status} for ${path}`);
  return res.json() as Promise<T>;
}

/** Scrape the primary author (slug + display name + avatar) from a post's byline. Cached a week. */
async function authorFor(link: string): Promise<{ slug: string; name: string; avatar?: string }> {
  try {
    const res = await fetch(link, { headers: { "User-Agent": UA }, next: { revalidate: 604800 } });
    const html = await res.text();

    // avatar: the author-box avatar anchor wraps an <img> (real URL in data-lazy-src when lazy-loaded)
    let avatar: string | undefined;
    const am = html.match(
      /href="https:\/\/metras\.co\/author\/[^/"]+\/"\s+class="elementor-author-box__avatar"[^>]*>\s*<img\b([^>]*)>/
    );
    if (am) {
      const tag = am[1];
      const pick = (a: string) => tag.match(new RegExp(`${a}="([^"]+)"`))?.[1];
      const cand = pick("data-lazy-src") || pick("data-src") || pick("src");
      if (cand && cand.startsWith("http")) avatar = cand;
    }

    // name: the first byline anchor to /author/<slug>/ that has visible text
    const pairs = html.matchAll(/\/author\/([^/"]+)\/"[^>]*>\s*([^<>]*?)\s*</g);
    for (const [, slug, name] of pairs) {
      const clean = name.trim();
      if (clean) return { slug, name: clean, avatar };
    }
  } catch {
    /* fall through */
  }
  return { slug: "metras", name: "متراس" };
}

// concurrency-limited map (author byline scraping is the expensive part)
async function mapPool<I, O>(items: I[], limit: number, fn: (item: I) => Promise<O>): Promise<O[]> {
  const out = new Array<O>(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx]);
      }
    })
  );
  return out;
}

// ---- normalization ------------------------------------------------------

/* eslint-disable @typescript-eslint/no-explicit-any */
async function normalize(p: any): Promise<Article> {
  const emb = p._embedded || {};
  const terms: any[] = (emb["wp:term"] || []).flat();
  const catId = terms.filter((t) => t.taxonomy === "category").map((t) => t.id).find((id) => CAT_MAP[id]);
  const category: CategorySlug = (catId && CAT_MAP[catId]) || "files";
  const tags = terms.filter((t) => t.taxonomy === "post_tag").map((t) => decodeEntities(t.name)).slice(0, 6);
  const media = (emb["wp:featuredmedia"] || [])[0] || {};
  const hero: string = media.source_url || "/assets/logo.png";
  const sizes = media.media_details?.sizes || {};
  const thumb: string = sizes.medium_large?.source_url || sizes.medium?.source_url || hero;

  const body = parseBody(p.content?.rendered || "");
  const words = body.reduce((n, b) => n + b.text.split(/\s+/).length, 0);
  const { date, display } = arDate(p.date);
  const author = await authorFor(p.link);

  return {
    slug: decodeURIComponent(p.slug),
    title: stripTags(p.title?.rendered || ""),
    standfirst: stripTags(p.excerpt?.rendered || body[0]?.text || "").slice(0, 240),
    body,
    authorSlug: author.slug,
    authorName: author.name,
    authorAvatar: author.avatar,
    category,
    date,
    dateDisplay: display,
    readingMinutes: Math.max(1, Math.round(words / 180)),
    heroImage: hero,
    thumb,
    tags,
    sourceUrl: p.link,
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

// ---- module-level memo (runs once per process/TTL, not per request) -----

let cached: Promise<Article[]> | null = null;
let cachedAt = 0;
const TTL = 5 * 60 * 1000;

async function loadUncached(): Promise<Article[]> {
  /* eslint-disable @typescript-eslint/no-explicit-any */
  const posts = await wpFetch<any[]>(
    `/posts?per_page=${ARTICLE_LIMIT}&_embed=wp:featuredmedia,wp:term&orderby=date&order=desc`
  );
  /* eslint-enable @typescript-eslint/no-explicit-any */
  const articles = await mapPool(posts, 6, normalize);
  return articles.filter((a) => a.body.length > 0);
}

/** The latest ARTICLE_LIMIT articles, normalized + author-enriched. Memoized.
    Fails soft: if metras.co is unreachable, returns [] and retries next call so a
    CMS hiccup never crashes a build or a page render (ISR refills on next pass). */
export function loadArticles(): Promise<Article[]> {
  if (cached && Date.now() - cachedAt < TTL) return cached;
  cachedAt = Date.now();
  cached = loadUncached().catch((e) => {
    console.error("[wp] loadArticles failed:", e instanceof Error ? e.message : e);
    cached = null; // allow retry on next call
    return [];
  });
  return cached;
}

/** Fetch a single article by (decoded) slug directly — supports any of the ~1069
    posts, not just the latest ARTICLE_LIMIT. */
export async function fetchArticleBySlug(slug: string): Promise<Article | undefined> {
  const list = await loadArticles();
  const hit = list.find((a) => a.slug === slug);
  if (hit) return hit;
  try {
    /* eslint-disable @typescript-eslint/no-explicit-any */
    const posts = await wpFetch<any[]>(
      `/posts?slug=${encodeURIComponent(slug)}&_embed=wp:featuredmedia,wp:term`
    );
    /* eslint-enable @typescript-eslint/no-explicit-any */
    if (posts[0]) return normalize(posts[0]);
  } catch {
    /* not found */
  }
  return undefined;
}
