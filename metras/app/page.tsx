import Link from "next/link";
import {
  getAuthors,
  getFeaturedArticle,
  getArticles,
  getLatestArticles,
  getTrendingArticles,
  getDossiers,
  getDossierChapters,
  getHeadlines,
  getEditorsPicks,
  getCorrespondents,
  getReels,
  getAudioEpisodes,
} from "@/lib/api";
import type { Author } from "@/lib/types";
import { Ticker } from "@/components/Ticker";
import { Hero } from "@/components/Hero";
import { ArticleCard } from "@/components/ArticleCard";
import { CategoryTag } from "@/components/CategoryTag";
import { SectionHead } from "@/components/ui";
import { EditorsPicks } from "@/components/EditorsPicks";
import { Correspondents } from "@/components/Correspondents";
import { Reels } from "@/components/Reels";
import { ListenBand } from "@/components/ListenBand";
import { Newsletter } from "@/components/Newsletter";

// ISR: rebuild static homepage periodically (news cadence).
export const revalidate = 300;

export default async function HomePage() {
  const [authors, featured, latest, trending, dossiers, headlines, picks, correspondents, reels, episodes] =
    await Promise.all([
      getAuthors(),
      getFeaturedArticle(),
      getLatestArticles(3),
      getTrendingArticles(6),
      getDossiers(),
      getHeadlines(),
      getEditorsPicks(4),
      getCorrespondents(3),
      getReels(),
      getAudioEpisodes(),
    ]);
  const nameOf = (slug: string) => authors.find((a: Author) => a.slug === slug)?.name ?? "متراس";

  // Resilience: if the live CMS is momentarily unreachable, render a valid page
  // instead of crashing. ISR refills on the next successful fetch.
  if (!featured) {
    return (
      <div className="wrap py-band-y text-center">
        <h1 className="text-[clamp(24px,3vw,34px)] font-bold text-ink">المحتوى قيد التحديث</h1>
        <p className="mt-3 text-muted">تعذّر جلب المواد من متراس حالياً — يُرجى تحديث الصفحة بعد قليل.</p>
      </div>
    );
  }

  // hero secondary strip = 4 recent non-featured stories
  const strip = (await getArticles({ limit: 5 }))
    .filter((a) => a.slug !== featured.slug)
    .slice(0, 4)
    .map((article) => ({ article, author: nameOf(article.authorSlug) }));

  const dossier = dossiers[0];
  const chapters = dossier ? await getDossierChapters(dossier) : [];

  return (
    <>
      <Ticker items={headlines} />

      <Hero lead={featured} leadAuthor={nameOf(featured.authorSlug)} cards={strip} />

      <div className="mx-auto h-px max-w-wrap bg-line" />

      {/* Latest */}
      <section aria-label="الأحدث" className="py-band-y">
        <div className="wrap">
          <SectionHead kicker="Latest" title="الأحدث على متراس" moreHref="/politics" />
          <div className="grid gap-card-gap md:grid-cols-3">
            {latest.map((article, i) => (
              <ArticleCard key={article.slug} article={article} author={nameOf(article.authorSlug)} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* Dossier band (inverted) */}
      {dossier && (
        <section aria-label="ملفات" className="bg-ink py-band-y text-paper">
          <div className="wrap">
            <SectionHead kicker="Dossier" title="ملفّ معمّق" moreHref="/files" moreLabel="كل الملفات ←" dark />
            <div className="grid items-center gap-[clamp(26px,4vw,60px)] lg:grid-cols-[1.15fr_.85fr]">
              <Link href={`/files/${dossier.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-black/20 outline outline-1 -outline-offset-1 outline-paper/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dossier.thumb}
                    alt={dossier.title}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.05]"
                  />
                </div>
              </Link>
              <div>
                <span className="font-ar text-[12.5px] font-semibold text-gold">ملف معمّق</span>
                <Link href={`/files/${dossier.slug}`} className="group block">
                  <h3 className="my-3.5 text-[clamp(24px,3vw,36px)] font-bold leading-[1.24] tracking-[-.01em] text-paper text-balance transition-colors duration-300 group-hover:text-gold">
                    {dossier.title}
                  </h3>
                </Link>
                <p className="max-w-[56ch] text-[17px] leading-[1.75] text-paper/75">{dossier.intro}</p>
                <div className="mt-7 border-t-2 border-paper/25">
                  {chapters.map((c, i) => (
                    <Link
                      key={c.slug}
                      href={`/article/${c.slug}`}
                      className="group flex items-baseline gap-3.5 border-b border-paper/10 py-4 transition-[padding] duration-300 hover:ps-1.5"
                    >
                      <span className="min-w-[30px] font-serif text-[20px] italic text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h4 className="text-[16.5px] font-semibold leading-[1.4] text-paper transition-colors group-hover:text-gold">
                        {c.title}
                      </h4>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Editors' Picks */}
      <EditorsPicks articles={picks} />

      {/* Trending */}
      <section aria-label="الأكثر قراءة" className="bg-white py-band-y">
        <div className="wrap">
          <SectionHead kicker="Trending" title="يتصدر الآن" />
          <ol className="grid border-t-2 border-ink md:grid-cols-2 md:gap-x-[clamp(30px,5vw,64px)]">
            {trending.map((a, i) => (
              <li key={a.slug}>
                <Link
                  href={`/article/${a.slug}`}
                  className="group flex items-center gap-4 border-b border-line py-4 transition-[padding] duration-300 hover:ps-1.5"
                >
                  <span className="min-w-[42px] text-center font-serif text-[34px] italic leading-none text-gold-deep [font-variant-numeric:tabular-nums]">
                    {i + 1}
                  </span>
                  <div className="h-[60px] w-[60px] shrink-0 overflow-hidden rounded-[3px] bg-paper-2 outline outline-1 -outline-offset-1 outline-ink/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.thumb} alt={a.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[800ms] group-hover:scale-[1.07]" />
                  </div>
                  <div>
                    <h3 className="line-clamp-2 text-[16px] font-semibold leading-[1.4] text-ink transition-colors group-hover:text-gold-deep">
                      {a.title}
                    </h3>
                    <div className="mt-1">
                      <CategoryTag category={a.category} className="!text-[12px]" />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Correspondents */}
      <Correspondents items={correspondents} />

      {/* Reels / video */}
      <Reels reels={reels} />

      {/* Listen */}
      <ListenBand episodes={episodes} />

      <Newsletter />
    </>
  );
}
