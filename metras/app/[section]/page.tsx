import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCategory, getArticles, getAuthors } from "@/lib/api";
import type { Author, CategorySlug } from "@/lib/types";
import { ArticleCard } from "@/components/ArticleCard";

export const revalidate = 300;

const SECTIONS: CategorySlug[] = ["politics", "society", "culture"];

export function generateStaticParams() {
  return SECTIONS.map((section) => ({ section }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const cat = await getCategory(section);
  return { title: cat?.name ?? "قسم" };
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!SECTIONS.includes(section as CategorySlug)) notFound();

  const cat = await getCategory(section);
  if (!cat) notFound();

  const [articles, authors] = await Promise.all([
    getArticles({ category: cat.slug }),
    getAuthors(),
  ]);
  const nameOf = (s: string) => authors.find((a: Author) => a.slug === s)?.name ?? "متراس";

  return (
    <div className="wrap py-page-y">
      <div className="mb-9 border-b border-line pb-6">
        <div className="font-lat text-[11px] font-bold uppercase tracking-[.04em] text-gold-deep">
          {cat.nameEn}
        </div>
        <h1 className="mt-2 text-[clamp(30px,4.4vw,52px)] font-bold tracking-[-.015em]">{cat.name}</h1>
      </div>

      {articles.length === 0 ? (
        <p className="py-16 text-center text-muted">لا توجد مواد في هذا القسم بعد.</p>
      ) : (
        <div className="grid gap-card-gap md:grid-cols-3">
          {articles.map((article, i) => (
            <ArticleCard key={article.slug} article={article} author={nameOf(article.authorSlug)} delay={(i % 3) * 80} />
          ))}
        </div>
      )}
    </div>
  );
}
