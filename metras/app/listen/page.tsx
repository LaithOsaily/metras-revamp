import type { Metadata } from "next";
import Link from "next/link";
import { getAudioEpisodes } from "@/lib/api";

export const metadata: Metadata = { title: "اسمع متراس" };
export const revalidate = 300;

export default async function ListenPage() {
  const episodes = await getAudioEpisodes();
  return (
    <div className="wrap py-page-y">
      {/* breadcrumb */}
      <nav aria-label="مسار التنقّل" className="mb-6 flex items-center gap-2 font-lat text-[13px] text-muted">
        <Link href="/" className="font-ar text-[13.5px] hover:text-gold-deep">الرئيسية</Link>
        <span className="opacity-50">/</span>
        <span className="font-ar text-[13.5px]">اسمع متراس</span>
      </nav>

      {/* header */}
      <div className="mb-9 max-w-[60ch]">
        <div className="font-lat text-[11px] font-bold uppercase tracking-[.04em] text-gold-deep">Listen · #اسمع_متراس</div>
        <h1 className="mt-2 text-[clamp(30px,4vw,48px)] font-bold tracking-[-.01em] text-ink">اسمع متراس</h1>
        <p className="mt-3 max-w-[52ch] text-[17px] leading-[1.75] text-ink-soft">
          مشروعٌ صوتيٌّ من متراس نقدّم فيه مقاطع من نصوصٍ كتبها مقاومون أو كتّاب، وشخصياتٌ ألقت الضوء بنصوصها على
          فتراتٍ مهمّة من التاريخ الفلسطيني العربي — تُبثّ عبر ساوندكلاود.
        </p>
      </div>

      <div className="grid items-start gap-[clamp(28px,4vw,56px)] lg:grid-cols-[1fr_1fr]">
        {/* player + CTA */}
        <div className="min-w-0 lg:sticky lg:top-24">
          <div className="max-w-full overflow-hidden rounded-[6px] shadow-[0_20px_54px_-30px_rgba(18,51,56,.5)]">
            <iframe
              title="مشغّل ساوندكلاود — اسمع متراس"
              height="300"
              scrolling="no"
              frameBorder="no"
              loading="lazy"
              allow="autoplay; encrypted-media"
              src="https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F1247833084&color=%238a6534&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true"
              className="block border-0"
              style={{ width: "1px", minWidth: "100%" }}
            />
          </div>
          <p className="mt-3 text-[13.5px] text-muted">تُشغَّل الحلقات عبر مشغّل ساوندكلاود الرسمي لمتراس.</p>
          <a
            href="https://soundcloud.com/metraswebsite"
            target="_blank"
            rel="noopener"
            className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3 font-ar font-semibold text-paper transition-all duration-300 hover:-translate-y-px hover:bg-gold-deep"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <rect x="2" y="12" width="1.5" height="6" rx=".75" />
              <rect x="5" y="10" width="1.5" height="8" rx=".75" />
              <rect x="8" y="8" width="1.5" height="10" rx=".75" />
              <rect x="11" y="9.5" width="1.5" height="8.5" rx=".75" />
              <path d="M14 18V9.6c0-.4.3-.65.7-.55 2 .5 3.4 2.3 3.4 4.45 0 .2-.02.4-.05.6.4-.2.86-.32 1.35-.32 1.6 0 2.6 1.15 2.6 2.6 0 1.2-.75 2.02-2.05 2.02H14z" />
            </svg>
            تابع متراس على ساوندكلاود
          </a>
        </div>

        {/* episode list */}
        <div>
          <div className="mb-4 flex items-baseline justify-between border-b-2 border-ink pb-3">
            <h2 className="text-[22px] font-bold text-ink">الحلقات</h2>
            <span className="font-lat text-[13px] text-muted">{episodes.length} حلقات</span>
          </div>
          <ul className="flex min-w-0 flex-col">
            {episodes.map((ep) => (
              <li key={ep.number}>
                <a
                  href={ep.soundcloudUrl}
                  target="_blank"
                  rel="noopener"
                  className="group flex items-center gap-4 border-b border-line py-3.5 transition-[padding] duration-300 hover:pe-1.5"
                >
                  <span className="min-w-[26px] text-center font-serif text-[20px] italic text-gold-deep">{ep.number}</span>
                  <span className="relative h-[54px] w-[54px] flex-none overflow-hidden rounded-[5px] bg-paper-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={ep.artwork} alt={ep.title} loading="lazy" className="h-full w-full object-cover" />
                    <span className="absolute inset-0 grid place-items-center bg-ink/25 text-paper opacity-0 transition-opacity group-hover:opacity-100">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M8 5v14l11-7z" /></svg>
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15.5px] font-semibold text-ink transition-colors group-hover:text-gold-deep">
                      {ep.title}
                    </span>
                    <span className="mt-0.5 block font-lat text-[12px] font-semibold text-gold-deep">#اسمع_متراس</span>
                  </span>
                  <span className="flex-none text-muted transition group-hover:text-gold-deep" aria-hidden>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[18px] w-[18px]">
                      <path d="M14 6l-6 6 6 6" />
                    </svg>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
