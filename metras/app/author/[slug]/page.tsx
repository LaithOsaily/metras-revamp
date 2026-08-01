import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAuthors, getAuthorBySlug, getArticlesByAuthor } from "@/lib/api";
import { ArticleCard } from "@/components/ArticleCard";
import { Avatar } from "@/components/Avatar";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getAuthors()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = await getAuthorBySlug(slug);
  return { title: a?.name ?? "كاتب" };
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);
  if (!author) notFound();
  const articles = await getArticlesByAuthor(slug);

  return (
    <div className="wrap py-page-y">
      <div className="mb-9 flex items-start gap-5 border-b border-line pb-6">
        <Avatar name={author.name} src={author.avatar} size={64} />
        <div>
          <div className="font-lat text-[12px] text-muted">{author.role}</div>
          <h1 className="mt-2 text-[clamp(26px,3.4vw,40px)] font-bold tracking-[-.01em]">{author.name}</h1>
          <p className="mt-2 max-w-[60ch] text-[16px] leading-[1.72] text-ink-soft">{author.bio}</p>
        </div>
      </div>

      <h2 className="mb-6 font-lat text-[11px] font-bold uppercase tracking-[.04em] text-gold-deep">Articles</h2>
      <div className="grid gap-card-gap md:grid-cols-3">
        {articles.map((a, i) => (
          <ArticleCard key={a.slug} article={a} author={author.name} delay={(i % 3) * 80} />
        ))}
      </div>
    </div>
  );
}
