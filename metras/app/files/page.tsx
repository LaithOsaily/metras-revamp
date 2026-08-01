import Link from "next/link";
import type { Metadata } from "next";
import { getDossiers } from "@/lib/api";

export const metadata: Metadata = { title: "ملفات" };
export const revalidate = 300;

export default async function FilesPage() {
  const dossiers = await getDossiers();
  return (
    <div className="wrap py-page-y">
      <div className="mb-9 border-b border-line pb-6">
        <div className="font-lat text-[11px] font-bold uppercase tracking-[.04em] text-gold-deep">Dossiers</div>
        <h1 className="mt-2 text-[clamp(30px,4.4vw,52px)] font-bold tracking-[-.015em]">ملفات متراس</h1>
        <p className="mt-3 max-w-[62ch] text-[18px] leading-[1.75] text-ink-soft">
          تحقيقات وتحليلات معمّقة مرتّبة في ملفّات مواضيعية، تتيح قراءة القضية من زواياها المتعدّدة.
        </p>
      </div>
      <div className="grid gap-card-gap md:grid-cols-2">
        {dossiers.map((d) => (
          <Link key={d.slug} href={`/files/${d.slug}`} className="group flex flex-col">
            <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-[4px] bg-paper-2 outline outline-1 -outline-offset-1 outline-ink/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.thumb} alt={d.title} className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.05]" />
            </div>
            <span className="font-ar text-[12px] font-semibold text-gold-deep">ملف معمّق</span>
            <h2 className="mt-1.5 text-[24px] font-bold leading-[1.3] text-ink transition-colors group-hover:text-gold-deep">{d.title}</h2>
            <p className="mt-1.5 text-[15px] leading-[1.65] text-muted">{d.intro}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
