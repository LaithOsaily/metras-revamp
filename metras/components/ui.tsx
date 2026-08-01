import Link from "next/link";

/** Byline / metadata row: author · date · reading time. */
export function Byline({
  author,
  date,
  dateDisplay,
  minutes,
  className = "",
}: {
  author: string;
  date?: string;
  dateDisplay?: string;
  minutes?: number;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 font-lat text-[12.5px] text-muted [font-variant-numeric:tabular-nums] ${className}`}
    >
      <span className="font-ar text-[13px]">{author}</span>
      {dateDisplay && (
        <>
          <Dot />
          <time dateTime={date}>{dateDisplay}</time>
        </>
      )}
      {minutes != null && (
        <>
          <Dot />
          <span>{minutes} دقائق قراءة</span>
        </>
      )}
    </div>
  );
}

export function Dot() {
  return <span className="h-[3px] w-[3px] rounded-full bg-muted" aria-hidden />;
}

/** Section header: Latin kicker + Arabic title + hairline + optional "more" link. */
export function SectionHead({
  kicker,
  title,
  moreHref,
  moreLabel = "كل المواد ←",
  dark = false,
}: {
  kicker: string;
  title: string;
  moreHref?: string;
  moreLabel?: string;
  dark?: boolean;
}) {
  return (
    <div className="rv mb-7 flex items-baseline gap-4">
      <div>
        <div className={`font-lat text-[11px] font-bold uppercase tracking-[.04em] ${dark ? "text-gold" : "text-gold-deep"}`}>
          {kicker}
        </div>
        <h2 className={`mt-2 text-[clamp(22px,3vw,30px)] font-bold tracking-[-.01em] ${dark ? "text-paper" : "text-ink"}`}>
          {title}
        </h2>
      </div>
      <span className={`h-px flex-1 -translate-y-1.5 ${dark ? "bg-paper/20" : "bg-line"}`} />
      {moreHref && (
        <Link
          href={moreHref}
          className={`whitespace-nowrap font-ar text-[14px] font-medium transition-colors ${
            dark ? "text-paper/70 hover:text-gold" : "text-muted hover:text-gold-deep"
          }`}
        >
          {moreLabel}
        </Link>
      )}
    </div>
  );
}
