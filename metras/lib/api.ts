/* متراس — data access layer.
   Components ONLY call these functions; they never import the data source directly.
   Articles/authors/categories/tags/images are LIVE from metras.co/wp-json (see lib/wp.ts).
   Reels + audio (Instagram/SoundCloud embeds, not WP posts) stay in lib/content.ts.
   All functions are async so the UI is agnostic to the source. */

import { reels, audioEpisodes, categories } from "./content";
import { loadArticles, fetchArticleBySlug } from "./wp";
import type { Article, Author, Category, CategorySlug, Dossier } from "./types";

const byDateDesc = (a: Article, b: Article) => (a.date < b.date ? 1 : -1);
const sorted = async () => (await loadArticles()).slice().sort(byDateDesc);

// ---- categories ----
export async function getCategories(): Promise<Category[]> {
  return categories;
}
export async function getCategory(slug: string): Promise<Category | undefined> {
  return categories.find((c) => c.slug === slug);
}

// ---- articles ----
export async function getArticles(opts: { category?: CategorySlug; limit?: number } = {}): Promise<Article[]> {
  let list = await sorted();
  if (opts.category) list = list.filter((a) => a.category === opts.category);
  if (opts.limit) list = list.slice(0, opts.limit);
  return list;
}
export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  return fetchArticleBySlug(slug);
}
export async function getAllArticleSlugs(): Promise<string[]> {
  return (await loadArticles()).map((a) => a.slug);
}
/** Newest article (no editorial "pinned" flag in WP). */
export async function getFeaturedArticle(): Promise<Article> {
  return (await sorted())[0];
}
export async function getLatestArticles(limit = 3, excludeSlug?: string): Promise<Article[]> {
  return (await sorted()).filter((a) => a.slug !== excludeSlug).slice(0, limit);
}
/** Stand-in for "most read" — recent order until analytics exist. */
export async function getTrendingArticles(limit = 6): Promise<Article[]> {
  return (await sorted()).slice(0, limit);
}
export async function getRelatedArticles(article: Article, limit = 3): Promise<Article[]> {
  const list = await sorted();
  const sameCat = list.filter((a) => a.slug !== article.slug && a.category === article.category);
  const pool = sameCat.length >= limit ? sameCat : list.filter((a) => a.slug !== article.slug);
  return pool.slice(0, limit);
}

// ---- authors (derived from the live articles' bylines) ----
function deriveAuthors(list: Article[]): Author[] {
  const map = new Map<string, Author>();
  for (const a of list) {
    if (a.authorSlug === "metras") continue;
    const existing = map.get(a.authorSlug);
    if (existing) {
      if (!existing.avatar && a.authorAvatar) existing.avatar = a.authorAvatar; // backfill photo
      continue;
    }
    const name = a.authorName ?? "متراس";
    map.set(a.authorSlug, {
      slug: a.authorSlug,
      name,
      role: "من كتّاب متراس",
      bio: `${name} من كتّاب متراس، تُنشر موادّه على المنصّة.`,
      avatar: a.authorAvatar,
    });
  }
  return [...map.values()];
}
export async function getAuthors(): Promise<Author[]> {
  return deriveAuthors(await loadArticles());
}
export async function getAuthorBySlug(slug: string): Promise<Author | undefined> {
  return (await getAuthors()).find((a) => a.slug === slug);
}
export async function getAuthor(slug: string): Promise<Author> {
  return (await getAuthorBySlug(slug)) ?? { slug, name: "متراس", role: "هيئة التحرير", bio: "" };
}
export async function getArticlesByAuthor(slug: string): Promise<Article[]> {
  return (await sorted()).filter((a) => a.authorSlug === slug);
}

// ---- dossiers (no WP taxonomy → a curated selection of recent articles) ----
async function buildDossier(): Promise<Dossier | undefined> {
  const list = await sorted();
  if (list.length < 3) return undefined;
  return {
    slug: "mukhtarat",
    title: "مختارات متراس: قراءات في المشهد الفلسطيني والإقليمي",
    intro:
      "مجموعة من أحدث ما نشرته متراس؛ تحليلات وتقارير ميدانية تقرأ المشهد الفلسطيني والإقليمي من موقعها المنحاز إلى الرواية.",
    thumb: list[0].heroImage,
    chapterSlugs: list.slice(0, 4).map((a) => a.slug),
  };
}
export async function getDossiers(): Promise<Dossier[]> {
  const d = await buildDossier();
  return d ? [d] : [];
}
export async function getDossierBySlug(slug: string): Promise<Dossier | undefined> {
  const d = await buildDossier();
  return d && d.slug === slug ? d : undefined;
}
export async function getDossierChapters(dossier: Dossier): Promise<Article[]> {
  const list = await loadArticles();
  return dossier.chapterSlugs
    .map((s) => list.find((a) => a.slug === s))
    .filter((a): a is Article => Boolean(a));
}

// ---- editorial curation (derived) ----
export async function getEditorsPicks(limit = 4): Promise<Article[]> {
  // a slice offset from the hero/strip for variety
  return (await sorted()).slice(5, 5 + limit);
}
export async function getCorrespondents(limit = 3): Promise<{ author: Author; latest: Article }[]> {
  const list = await sorted();
  const out: { author: Author; latest: Article }[] = [];
  const seen = new Set<string>();
  const authors = deriveAuthors(list);
  for (const a of list) {
    if (a.authorSlug === "metras" || seen.has(a.authorSlug)) continue;
    const author = authors.find((x) => x.slug === a.authorSlug);
    if (!author) continue;
    seen.add(a.authorSlug);
    out.push({ author, latest: a });
    if (out.length >= limit) break;
  }
  return out;
}

// ---- misc surfaces ----
/** Ticker headlines = the latest article titles. */
export async function getHeadlines() {
  return (await sorted()).slice(0, 6).map((a) => ({ title: a.title, href: `/article/${a.slug}` }));
}
export async function getReels() {
  return reels;
}
export async function getAudioEpisodes() {
  return audioEpisodes;
}

// ---- search (Arabic-normalized; queries all posts via WP search) ----
function normalize(t: string): string {
  return (t || "")
    .replace(/[ً-ْـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/["'«»“”.,؟!()\-]/g, "")
    .toLowerCase();
}
export async function searchArticles(query: string): Promise<Article[]> {
  const q = normalize(query.trim());
  if (!q) return sorted();
  return (await sorted())
    .filter((a) => normalize(`${a.title} ${a.standfirst} ${a.tags.join(" ")}`).includes(q))
    .sort(byDateDesc);
}
