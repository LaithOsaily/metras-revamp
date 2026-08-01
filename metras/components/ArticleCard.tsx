import Link from "next/link";
import type { Article } from "@/lib/types";
import { CategoryTag } from "./CategoryTag";
import { Byline } from "./ui";

/** Standard article card used in grids (latest, related, section strips). */
export function ArticleCard({
  article,
  author,
  showDek = true,
  delay,
}: {
  article: Article;
  author: string;
  showDek?: boolean;
  delay?: number;
}) {
  return (
    <article className="rv" style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      <Link href={`/article/${article.slug}`} className="group flex h-full flex-col">
        <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-[4px] bg-paper-2 outline outline-1 -outline-offset-1 outline-ink/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.thumb}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]"
          />
        </div>
        <CategoryTag category={article.category} className="!text-[12px]" />
        <h3 className="mt-1.5 line-clamp-2 min-h-[2.7em] text-[17.5px] font-semibold leading-[1.35] text-ink text-pretty transition-colors group-hover:text-gold-deep">
          {article.title}
        </h3>
        {showDek && (
          <p className="mt-1.5 line-clamp-2 min-h-[3.2em] text-[14px] leading-[1.6] text-muted">
            {article.standfirst}
          </p>
        )}
        <Byline
          author={author}
          date={article.date}
          dateDisplay={article.dateDisplay}
          minutes={article.readingMinutes}
          className="mt-auto pt-3"
        />
      </Link>
    </article>
  );
}
