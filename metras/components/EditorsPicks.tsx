import Link from "next/link";
import type { Article } from "@/lib/types";
import { CategoryTag } from "./CategoryTag";
import { SectionHead } from "./ui";

/** Editors' picks — 2-column divided list with an end thumbnail. */
export function EditorsPicks({ articles }: { articles: Article[] }) {
  return (
    <section aria-label="اختيارات المحررين" className="py-band-y">
      <div className="wrap">
        <SectionHead kicker="Editors' Picks" title="اختيارات المحررين" />
        <div className="grid border-t-2 border-ink md:grid-cols-2 md:gap-x-[clamp(30px,5vw,64px)]">
          {articles.map((a) => (
            <Link
              key={a.slug}
              href={`/article/${a.slug}`}
              className="rv group grid grid-cols-[1fr_88px] items-center gap-4 border-b border-line py-[18px] transition-[padding] duration-300 hover:ps-1.5"
            >
              <div>
                <CategoryTag category={a.category} className="!mb-2 !inline-block !text-[12px]" />
                <h3 className="text-[19px] font-semibold leading-[1.4] text-ink transition-colors group-hover:text-gold-deep">
                  {a.title}
                </h3>
              </div>
              <div className="h-16 w-[88px] overflow-hidden rounded-[3px] bg-paper-2 outline outline-1 -outline-offset-1 outline-ink/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.thumb}
                  alt={a.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[800ms] group-hover:scale-[1.07]"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
