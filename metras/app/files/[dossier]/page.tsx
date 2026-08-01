import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDossiers, getDossierBySlug, getDossierChapters, getAuthors } from "@/lib/api";
import type { Author } from "@/lib/types";
import { CategoryTag } from "@/components/CategoryTag";
import { Byline } from "@/components/ui";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getDossiers()).map((d) => ({ dossier: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ dossier: string }>;
}): Promise<Metadata> {
  const { dossier } = await params;
  const d = await getDossierBySlug(dossier);
  return { title: d?.title ?? "ملف" };
}

export default async function DossierPage({
  params,
}: {
  params: Promise<{ dossier: string }>;
}) {
  const { dossier } = await params;
  const d = await getDossierBySlug(dossier);
  if (!d) notFound();

  const [chapters, authors] = await Promise.all([getDossierChapters(d), getAuthors()]);
  const nameOf = (s: string) => authors.find((a: Author) => a.slug === s)?.name ?? "متراس";

  return (
    <div className="wrap py-page-y">
      <nav aria-label="مسار التنقّل" className="mb-6 flex items-center gap-2 font-lat text-[13px] text-muted">
        <Link href="/" className="font-ar hover:text-gold-deep">الرئيسية</Link>
        <span className="opacity-50">/</span>
        <Link href="/files" className="font-ar hover:text-gold-deep">ملفات</Link>
      </nav>

      <div className="mb-9 max-w-[62ch]">
        <div className="font-lat text-[11px] font-bold uppercase tracking-[.04em] text-gold-deep">Dossier</div>
        <h1 className="mt-2 text-[clamp(30px,4.4vw,52px)] font-bold leading-[1.15] tracking-[-.015em] text-balance">{d.title}</h1>
        <p className="mt-4 text-[18px] leading-[1.75] text-ink-soft">{d.intro}</p>
      </div>

      <ol className="border-t-2 border-ink">
        {chapters.map((c, i) => (
          <li key={c.slug}>
            <Link
              href={`/article/${c.slug}`}
              className="group grid grid-cols-[auto_1fr] items-start gap-5 border-b border-line py-6 transition-[padding] duration-300 hover:ps-1.5"
            >
              <span className="font-serif text-[28px] italic leading-none text-gold">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <CategoryTag category={c.category} className="!text-[12px]" />
                <h3 className="mt-1.5 text-[21px] font-semibold leading-[1.34] text-ink transition-colors group-hover:text-gold-deep">{c.title}</h3>
                <p className="mt-1.5 max-w-[64ch] text-[15px] leading-[1.65] text-muted">{c.standfirst}</p>
                <Byline author={nameOf(c.authorSlug)} date={c.date} dateDisplay={c.dateDisplay} minutes={c.readingMinutes} className="mt-3" />
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
