import Link from "next/link";
import type { AudioEpisode } from "@/lib/types";

/** Homepage "اسمع متراس" band — audio series via SoundCloud (inverted ink). */
export function ListenBand({ episodes }: { episodes: AudioEpisode[] }) {
  return (
    <section aria-label="اسمع متراس" className="bg-ink py-band-y text-paper">
      <div className="wrap">
        <div className="mb-[clamp(26px,3.4vw,40px)] max-w-[60ch]">
          <div className="inline-flex items-center gap-2 font-lat text-[11px] font-bold uppercase tracking-[.04em] text-gold">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <rect x="2" y="12" width="1.5" height="6" rx=".75" />
              <rect x="5" y="10" width="1.5" height="8" rx=".75" />
              <rect x="8" y="8" width="1.5" height="10" rx=".75" />
              <rect x="11" y="9.5" width="1.5" height="8.5" rx=".75" />
              <path d="M14 18V9.6c0-.4.3-.65.7-.55 2 .5 3.4 2.3 3.4 4.45 0 .2-.02.4-.05.6.4-.2.86-.32 1.35-.32 1.6 0 2.6 1.15 2.6 2.6 0 1.2-.75 2.02-2.05 2.02H14z" />
            </svg>
            <span className="font-ar">اسمع · #اسمع_متراس</span>
          </div>
          <h2 className="mt-2.5 mb-3 text-[clamp(28px,3.4vw,42px)] font-bold tracking-[-.01em] text-paper">اسمع متراس</h2>
          <p className="max-w-[46ch] text-[17px] leading-[1.75] text-paper/75">
            مقاطع صوتية من نصوصٍ كتبها مقاومون وكتّاب، وشهاداتٌ ووجوهٌ من فلسطين — تُبثّ عبر ساوندكلاود.
          </p>
        </div>

        <div className="grid items-start gap-[clamp(28px,4vw,56px)] lg:grid-cols-[1.02fr_.98fr]">
          {/* SoundCloud player */}
          <div className="min-w-0">
            <div className="max-w-full overflow-hidden rounded-[6px] shadow-[0_20px_54px_-30px_rgba(0,0,0,.75)]">
              <iframe
                title="مشغّل ساوندكلاود — اسمع متراس"
                height="166"
                scrolling="no"
                frameBorder="no"
                loading="lazy"
                allow="autoplay; encrypted-media"
                src="https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F1247833084&color=%238a6534&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false"
                className="block border-0"
                style={{ width: "1px", minWidth: "100%" }}
              />
            </div>
            <Link
              href="/listen"
              className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-gold px-6 py-3 font-ar font-semibold text-ink transition-all duration-300 hover:-translate-y-px hover:bg-paper"
            >
              كل الحلقات <span>←</span>
            </Link>
          </div>

          {/* episode list */}
          <ul className="flex min-w-0 flex-col gap-0.5">
            {episodes.map((ep) => (
              <li key={ep.number}>
                <a
                  href={ep.soundcloudUrl}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-3.5 rounded-lg border border-transparent p-3 transition hover:border-paper/10 hover:bg-paper/5"
                >
                  <span className="h-[52px] w-[52px] flex-none overflow-hidden rounded-[5px] bg-paper/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={ep.artwork} alt={ep.title} loading="lazy" className="h-full w-full object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-lat text-[12px] font-semibold text-gold">{ep.number} · #اسمع_متراس</span>
                    <span className="block truncate text-[15.5px] font-semibold text-paper">{ep.title}</span>
                  </span>
                  <span className="flex-none text-muted transition group-hover:text-gold" aria-hidden>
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
    </section>
  );
}
