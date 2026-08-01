"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Reel, ReelColor } from "@/lib/types";
import { SectionHead } from "./ui";

const TAG_BG: Record<ReelColor, string> = {
  red: "bg-[#b5322b]",
  green: "bg-[#2f6f4f]",
  petrol: "bg-gold-deep",
  gold: "bg-[#a97b39]",
};

/** Reels/video band — horizontal carousel + click-to-play video lightbox. */
export function Reels({ reels }: { reels: Reel[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const close = useCallback(() => setOpen(null), []);

  // RTL-aware carousel: scrollLeft is <= 0, leftmost content is most-negative.
  const updateArrows = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    const pos = Math.abs(t.scrollLeft);
    setAtStart(pos <= 2);
    setAtEnd(pos >= max - 2);
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const t = trackRef.current;
    if (!t) return;
    const card = t.querySelector<HTMLElement>("li");
    const step = card ? card.getBoundingClientRect().width + 16 : Math.round(t.clientWidth * 0.7);
    // RTL: "next" (older) means scrolling more negative.
    t.scrollBy({ left: (dir === 1 ? -1 : 1) * step, behavior: "smooth" });
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);
  const go = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + reels.length) % reels.length)),
    [reels.length]
  );

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowDown") go(1);
      else if (e.key === "ArrowUp") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close, go]);

  const current = open === null ? null : reels[open];

  return (
    <section aria-label="فيديو" className="py-band-y">
      <div className="wrap">
        <SectionHead
          kicker="Video"
          title="فيديو"
          moreHref="https://www.instagram.com/metraswebsite"
          moreLabel="إنستغرام ←"
        />
        <div className="relative">
          {/* prev/next arrows (hidden on touch-small screens) */}
          <button
            type="button"
            aria-label="السابق"
            onClick={() => scrollBy(-1)}
            disabled={atStart}
            className="absolute -start-3 top-[38%] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-ink shadow-[0_8px_22px_-8px_rgba(18,51,56,.45)] transition hover:border-ink hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-0 max-md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          <button
            type="button"
            aria-label="التالي"
            onClick={() => scrollBy(1)}
            disabled={atEnd}
            className="absolute -end-3 top-[38%] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-ink shadow-[0_8px_22px_-8px_rgba(18,51,56,.45)] transition hover:border-ink hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-0 max-md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><path d="m15 6-6 6 6 6" /></svg>
          </button>
        <ul
          ref={trackRef}
          onScroll={() => requestAnimationFrame(updateArrows)}
          className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reels.map((r, i) => (
            <li key={r.id} className="w-[min(72vw,200px)] flex-none">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full text-start"
                aria-label={r.title}
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-[7px] bg-paper-2 shadow-[0_12px_34px_-22px_rgba(18,51,56,.6)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={r.poster}
                    alt={r.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a1c]/90 via-[#0a1a1c]/30 to-transparent" />
                  <span className="absolute left-1/2 top-1/2 grid h-13 w-13 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[1.5px] border-paper/85 bg-paper/15 text-paper opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="ms-0.5 h-6 w-6"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-3.5">
                    <span className={`mb-2 inline-block rounded-[3px] px-2.5 py-[3px] font-ar text-[11.5px] font-semibold text-white ${TAG_BG[r.topicColor]}`}>
                      {r.topic}
                    </span>
                    <div className="flex items-center gap-1.5 font-ar text-[12px] text-white/85">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-3.5 w-3.5">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="2.6" />
                      </svg>
                      {r.views}
                    </div>
                  </div>
                </div>
                <h3 className="mt-3 line-clamp-2 text-center font-ar text-[15px] font-semibold leading-[1.55] text-ink transition-colors group-hover:text-gold-deep">
                  {r.title}
                </h3>
              </button>
            </li>
          ))}
        </ul>
        </div>
      </div>

      {/* lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-[200] grid place-items-center bg-[#080c0d]/95 p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <button
            type="button"
            onClick={close}
            aria-label="إغلاق"
            className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-paper/12 text-paper transition hover:bg-paper/25"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-5 w-5"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
          <div className="absolute start-4 top-1/2 flex -translate-y-1/2 flex-col gap-3.5">
            <NavBtn label="السابق" onClick={() => go(-1)}><path d="m6 15 6-6 6 6" /></NavBtn>
            <NavBtn label="التالي" onClick={() => go(1)}><path d="m6 9 6 6 6-6" /></NavBtn>
          </div>
          <div className="relative aspect-[9/16] max-h-[88vh] max-w-[94vw] overflow-hidden rounded-xl bg-black shadow-[0_30px_90px_-30px_rgba(0,0,0,.9)]">
            <video
              key={current.id}
              src={current.video}
              poster={current.poster}
              controls
              autoPlay
              playsInline
              onEnded={() => go(1)}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080c0d]/85 to-transparent p-4 pt-10">
              <p className="text-[15px] font-bold leading-[1.5] text-white text-balance">{current.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function NavBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-12 w-12 place-items-center rounded-full border border-paper/25 bg-paper/8 text-paper transition hover:bg-paper/20"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5.5 w-5.5">{children}</svg>
    </button>
  );
}
