import Link from "next/link";
import type { Article, Author } from "@/lib/types";
import { SectionHead } from "./ui";
import { Avatar } from "./Avatar";

/** Correspondents spotlight — avatar-led cards with the author's latest piece. */
export function Correspondents({ items }: { items: { author: Author; latest: Article }[] }) {
  return (
    <section aria-label="مراسلون" className="py-band-y">
      <div className="wrap">
        <SectionHead kicker="Correspondents" title="مراسلون" moreHref="/politics" moreLabel="كل الكتّاب ←" />
        <div className="grid gap-card-gap md:grid-cols-3">
          {items.map(({ author, latest }, i) => (
            <Link
              key={author.slug}
              href={`/article/${latest.slug}`}
              className="rv group flex flex-col gap-3.5 rounded-[6px] bg-paper-2 p-6 transition-transform duration-300 hover:-translate-y-[3px]"
              style={i ? { transitionDelay: `${i * 60}ms` } : undefined}
            >
              <div className="flex items-center gap-3.5">
                <Avatar name={author.name} src={author.avatar} size={52} />
                <div className="min-w-0">
                  <div className="text-[16px] font-bold text-ink">{author.name}</div>
                  <div className="mt-0.5 font-ar text-[12.5px] text-gold-deep">{author.role}</div>
                </div>
              </div>
              <div className="text-[17px] font-medium leading-[1.5] text-ink transition-colors group-hover:text-gold-deep">
                <span className="mb-1.5 block font-ar text-[12px] text-muted">أحدث مادة</span>
                {latest.title}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
