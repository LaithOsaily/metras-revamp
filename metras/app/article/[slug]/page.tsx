import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getArticleBySlug,
  getAllArticleSlugs,
  getAuthor,
  getRelatedArticles,
  getAuthors,
} from "@/lib/api";
import type { Author } from "@/lib/types";
import { CategoryTag, categoryName } from "@/components/CategoryTag";
import { ArticleCard } from "@/components/ArticleCard";
import { SectionHead } from "@/components/ui";
import { ArticleTools } from "@/components/ArticleTools";
import { Avatar } from "@/components/Avatar";

export const revalidate = 300;

// Pre-render the latest handful; the rest render on-demand via ISR (dynamicParams).
export async function generateStaticParams() {
  return (await getAllArticleSlugs()).slice(0, 24).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.standfirst,
    openGraph: { title: article.title, images: [article.heroImage] },
  };
}

const catHref: Record<string, string> = {
  politics: "/politics",
  society: "/society",
  culture: "/culture",
  files: "/files",
};

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const [author, related, authors] = await Promise.all([
    getAuthor(article.authorSlug),
    getRelatedArticles(article, 3),
    getAuthors(),
  ]);
  const nameOf = (s: string) => authors.find((a: Author) => a.slug === s)?.name ?? "متراس";

  return (
    <article>
      {/* scroll-driven reading-progress bar */}
      <div className="read-progress" aria-hidden />

      {/* breadcrumb */}
      <div className="wrap">
        <nav aria-label="مسار التنقّل" className="flex flex-wrap items-center gap-2 pt-6 font-lat text-[13px] text-muted">
          <Link href="/" className="font-ar text-[13.5px] hover:text-gold-deep">الرئيسية</Link>
          <span className="opacity-50">/</span>
          <Link href={catHref[article.category]} className="font-ar text-[13.5px] hover:text-gold-deep">
            {categoryName(article.category)}
          </Link>
          <span className="opacity-50">/</span>
          <span className="font-ar text-[13.5px] line-clamp-1">{article.title}</span>
        </nav>
      </div>

      {/* headline block */}
      <div className="wrap mx-auto max-w-[760px] pt-6">
        <CategoryTag category={article.category} label={`${categoryName(article.category)} · تحليل`} className="!text-[13px]" />
        <h1 className="mt-3 text-[clamp(28px,4vw,46px)] font-bold leading-[1.2] tracking-[-.015em] text-ink text-balance">
          {article.title}
        </h1>
        <p className="mt-4 text-[20px] font-medium leading-[1.7] text-ink-soft">{article.standfirst}</p>
      </div>

      {/* hero image */}
      <div className="wrap mx-auto mt-6 max-w-[1080px]">
        <div className="relative aspect-[16/8.4] overflow-hidden rounded-[5px] bg-paper-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={article.heroImage} alt={article.title} className="h-full w-full object-cover" />
        </div>
      </div>

      {/* byline + prose */}
      <div className="wrap mx-auto max-w-[760px]">
        <div className="mt-6 flex flex-wrap items-center gap-3.5 border-y border-line py-4">
          <Avatar name={author.name} src={author.avatar} size={44} />
          <div>
            <div className="text-[15.5px] font-semibold">
              بقلم{" "}
              <Link href={`/author/${author.slug}`} className="text-gold-deep">
                {author.name}
              </Link>
            </div>
            <div className="font-lat text-[12.5px] text-muted">
              <time dateTime={article.date}>نُشر {article.dateDisplay}</time> · قراءة {article.readingMinutes} دقائق
            </div>
          </div>
        </div>

        {/* reading toolbar: font size · listen · print · share · copy */}
        <ArticleTools proseId="article-prose" />

        <div id="article-prose" className="pt-6 text-[18.5px] leading-[1.95]">
          {article.body.map((block, i) => {
            if (block.type === "h2")
              return (
                <h2 key={i} className="mb-3.5 mt-9 text-[26px] font-bold leading-[1.3] tracking-[-.01em]">
                  {block.text}
                </h2>
              );
            if (block.type === "quote")
              return (
                <blockquote key={i} className="my-7 border-s-[3px] border-gold px-5 font-serif text-[23px] italic leading-[1.6] text-ink-2">
                  {block.text}
                </blockquote>
              );
            return (
              <p key={i} className="mb-5.5 text-pretty">
                {block.text}
              </p>
            );
          })}
        </div>

        {/* tags */}
        <div className="mt-8 flex flex-wrap gap-2">
          {article.tags.map((t) => (
            <Link
              key={t}
              href={`/search?q=${encodeURIComponent(t)}`}
              className="rounded-full border border-line px-3.5 py-1.5 font-ar text-[13.5px] text-ink-soft transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              {t}
            </Link>
          ))}
        </div>

        {/* source */}
        {article.sourceUrl && (
          <p className="mt-6 font-lat text-[13px] text-muted">
            المصدر:{" "}
            <a href={article.sourceUrl} target="_blank" rel="noopener" className="font-ar font-semibold text-gold-deep hover:underline">
              النص الأصلي
            </a>
          </p>
        )}

        {/* author bio box */}
        <div className="mt-9 rounded-[6px] border border-line bg-white p-6">
          <div className="flex items-start gap-4">
            <Avatar name={author.name} src={author.avatar} size={56} />
            <div>
              <span className="font-ar text-[12.5px] text-muted">بقلم</span>
              <h4 className="text-[19px] font-bold text-ink">{author.name}</h4>
              <p className="mt-1.5 max-w-[52ch] text-[15px] leading-[1.7] text-ink-soft">{author.bio}</p>
              <Link href={`/author/${author.slug}`} className="mt-3 inline-block font-ar text-[13.5px] font-semibold text-gold-deep hover:underline">
                المزيد من مواد الكاتب ←
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section aria-label="مواد ذات صلة" className="mt-14 bg-white py-band-y">
          <div className="wrap">
            <SectionHead kicker="Related" title="اقرأ أيضاً" />
            <div className="grid gap-card-gap md:grid-cols-3">
              {related.map((a, i) => (
                <ArticleCard key={a.slug} article={a} author={nameOf(a.authorSlug)} delay={i * 80} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
