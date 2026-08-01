import Link from "next/link";
import type { Headline } from "@/lib/types";

/** Breaking/now marquee. Pure-CSS animation (see globals via inline keyframes). */
export function Ticker({ items }: { items: Headline[] }) {
  const loop = [...items, ...items]; // duplicate for a seamless RTL marquee
  return (
    <div className="flex h-11 items-center overflow-hidden border-b border-line bg-paper-2" aria-label="آخر الأخبار">
      <span className="z-[1] flex h-full flex-shrink-0 items-center gap-2 bg-ink px-6 text-[13.5px] font-semibold text-paper shadow-[6px_0_14px_-6px_rgba(18,51,56,.5)]">
        <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
        الآن
      </span>
      <div className="flex flex-1 items-center overflow-hidden [mask-image:linear-gradient(to_left,transparent,black_4%,black_96%,transparent)]">
        <div className="flex animate-[ticker_46s_linear_infinite] whitespace-nowrap hover:[animation-play-state:paused]">
          {loop.map((h, i) =>
            h.external ? (
              <a
                key={i}
                href={h.href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-baseline gap-2.5 px-6 text-[14.5px] font-medium text-ink-soft transition-colors hover:text-gold-deep"
              >
                {h.title}
                <span className="font-serif italic text-gold">·</span>
              </a>
            ) : (
              <Link
                key={i}
                href={h.href}
                className="inline-flex items-baseline gap-2.5 px-6 text-[14.5px] font-medium text-ink-soft transition-colors hover:text-gold-deep"
              >
                {h.title}
                <span className="font-serif italic text-gold">·</span>
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
}
