import Link from "next/link";
import type { Metadata } from "next";
import { searchArticles, getAuthors } from "@/lib/api";
import type { Author } from "@/lib/types";
import { CategoryTag } from "@/components/CategoryTag";
import { Byline } from "@/components/ui";

export const metadata: Metadata = { title: "بحث" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const [results, authors] = await Promise.all([searchArticles(q), getAuthors()]);
  const nameOf = (s: string) => authors.find((a: Author) => a.slug === s)?.name ?? "متراس";

  return (
    <div className="wrap py-page-y">
      <h1 className="text-[clamp(28px,4vw,44px)] font-bold tracking-[-.015em]">بحث</h1>

      <form action="/search" method="get" className="mt-6 flex gap-2.5">
        <input
          name="q"
          defaultValue={q}
          placeholder="ابحث في مواد متراس…"
          className="min-w-0 flex-1 rounded-md border border-line bg-white px-4 py-[14px] font-ar text-[16px] text-ink outline-none focus:border-ink focus:shadow-[0_0_0_3px_rgba(18,51,56,.12)]"
        />
        <button type="submit" className="rounded-md bg-ink px-7 py-[14px] font-ar font-semibold text-paper transition hover:bg-ink-2">
          بحث
        </button>
      </form>

      <p className="mt-6 font-lat text-[13px] text-muted">{results.length} مادة</p>

      {results.length === 0 ? (
        <div className="py-16 text-center text-muted">
          <div className="mb-2 font-serif text-[44px] italic text-gold">لا نتائج</div>
          جرّب كلمات مفتاحية أخرى.
        </div>
      ) : (
        <div className="mt-2 border-t-2 border-ink">
          {results.map((a) => (
            <Link
              key={a.slug}
              href={`/article/${a.slug}`}
              className="group grid grid-cols-[1fr_140px] items-center gap-6 border-b border-line py-6 transition-[padding] duration-300 hover:ps-1.5 sm:grid-cols-[1fr_200px]"
            >
              <div>
                <CategoryTag category={a.category} className="!mb-1.5 !inline-block" />
                <h3 className="text-[21px] font-semibold leading-[1.34] text-ink transition-colors group-hover:text-gold-deep">{a.title}</h3>
                <p className="mt-1.5 max-w-[64ch] text-[15px] leading-[1.65] text-muted line-clamp-2">{a.standfirst}</p>
                <Byline author={nameOf(a.authorSlug)} date={a.date} dateDisplay={a.dateDisplay} minutes={a.readingMinutes} className="mt-3" />
              </div>
              <div className="h-[110px] overflow-hidden rounded-[4px] bg-paper-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.thumb} alt={a.title} className="h-full w-full object-cover transition-transform duration-[800ms] group-hover:scale-[1.06]" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
