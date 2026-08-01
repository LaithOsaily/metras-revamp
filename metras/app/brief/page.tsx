import Link from "next/link";
import type { Metadata } from "next";
import { getArticles, getAuthors } from "@/lib/api";
import type { Author } from "@/lib/types";
import { CategoryTag } from "@/components/CategoryTag";

export const metadata: Metadata = { title: "مختصر مفيد" };
export const revalidate = 300;

export default async function BriefPage() {
  const [articles, authors] = await Promise.all([getArticles({ limit: 8 }), getAuthors()]);
  const nameOf = (s: string) => authors.find((a: Author) => a.slug === s)?.name ?? "متراس";

  return (
    <div className="wrap max-w-[820px] py-page-y">
      <div className="mb-9 border-b border-line pb-6">
        <div className="font-lat text-[11px] font-bold uppercase tracking-[.04em] text-gold-deep">Brief</div>
        <h1 className="mt-2 text-[clamp(30px,4.4vw,52px)] font-bold tracking-[-.015em]">مختصر مفيد</h1>
        <p className="mt-3 text-[18px] leading-[1.75] text-ink-soft">مواد قصيرة وسريعة القراءة، لمن يريد الخلاصة أولاً.</p>
      </div>
      <ol className="border-t-2 border-ink">
        {articles.map((a, i) => (
          <li key={a.slug}>
            <Link href={`/article/${a.slug}`} className="group grid grid-cols-[auto_1fr] gap-5 border-b border-line py-5 transition-[padding] duration-300 hover:ps-1.5">
              <span className="font-serif text-[22px] italic text-gold-deep [font-variant-numeric:tabular-nums]">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <CategoryTag category={a.category} className="!text-[12px]" />
                <h2 className="mt-1.5 text-[19px] font-semibold leading-[1.4] text-ink transition-colors group-hover:text-gold-deep">{a.title}</h2>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-muted line-clamp-1">{a.standfirst}</p>
                <div className="mt-3 font-lat text-[12px] text-muted">
                  <span className="font-ar">{nameOf(a.authorSlug)}</span> · {a.dateDisplay}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
