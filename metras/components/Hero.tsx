import Link from "next/link";
import type { Article } from "@/lib/types";
import { ArticleCard } from "./ArticleCard";
import { CategoryTag } from "./CategoryTag";
import { Byline } from "./ui";

export function Hero({
  lead,
  leadAuthor,
  cards,
}: {
  lead: Article;
  leadAuthor: string;
  cards: { article: Article; author: string }[];
}) {
  return (
    <section aria-label="الأبرز" className="pt-[clamp(22px,3vw,40px)] pb-band-y">
      <div className="wrap">
        {/* horizontal lead — image beside a readable text block (text off the image) */}
        <article className="rv grid items-center gap-[clamp(20px,3vw,44px)] lg:grid-cols-[1.5fr_1fr]">
          <Link href={`/article/${lead.slug}`} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-paper-2 outline outline-1 -outline-offset-1 outline-ink/10 lg:aspect-[16/9.5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lead.heroImage}
                alt={lead.title}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]"
              />
            </div>
          </Link>
          <div>
            <Link href={`/article/${lead.slug}`} className="group block">
              <span className="mb-2 flex items-center gap-2">
                {lead.featured && (
                  <span className="inline-flex items-center gap-1 rounded bg-gold-deep/15 px-2 py-0.5 font-ar text-[11px] font-bold text-gold-deep">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3">
                      <path d="M9 4h6l-1 6 4 3v2H6v-2l4-3-1-6Z" />
                      <path d="M11 15h2v5h-2z" />
                    </svg>
                    مادة مختارة
                  </span>
                )}
                <CategoryTag category={lead.category} label="سياسة · تحليل" className="!text-[13px] !text-cat-politics" />
              </span>
              <h1 className="mt-1 text-[clamp(28px,3.2vw,46px)] font-bold leading-[1.12] tracking-[-.015em] text-ink text-balance transition-colors duration-300 group-hover:text-ink-2">
                {lead.title}
              </h1>
            </Link>
            <p className="mt-3.5 text-[17px] leading-[1.75] text-ink-soft">{lead.standfirst}</p>
            <Byline
              author={leadAuthor}
              date={lead.date}
              dateDisplay={lead.dateDisplay}
              minutes={lead.readingMinutes}
              className="mt-4"
            />
          </div>
        </article>

        {/* secondary story strip */}
        <div className="mt-9 grid gap-card-gap border-t-2 border-ink pt-7 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ article, author }, i) => (
            <ArticleCard key={article.slug} article={article} author={author} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}
