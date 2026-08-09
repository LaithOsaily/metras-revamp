"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/politics", label: "سياسة" },
  { href: "/society", label: "مجتمع" },
  { href: "/culture", label: "ثقافة" },
  { href: "/files", label: "ملفات" },
  { href: "/brief", label: "مختصر مفيد" },
  { href: "/listen", label: "اسمع متراس" },
  { href: "/about", label: "عن متراس" },
  { href: "/contact", label: "تواصل معنا" },
];

export function Masthead() {
  const [shrunk, setShrunk] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setShrunk((window.scrollY || 0) > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu on navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // lock body scroll + Esc-to-close while the mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
    <header
      className={`sticky top-0 z-[100] border-b border-line bg-paper/85 backdrop-blur-md backdrop-saturate-150 transition-shadow duration-300 ${
        shrunk ? "shadow-[0_10px_30px_-22px_rgba(18,51,56,.55)]" : ""
      }`}
    >
      <div
        className={`wrap flex items-center gap-[clamp(12px,2.2vw,26px)] transition-[padding] duration-300 ${
          shrunk ? "py-[7px]" : "py-3"
        }`}
      >
        <Link href="/" aria-label="متراس — الصفحة الرئيسية" className="flex-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/logo.png"
            alt="متراس"
            className={`w-auto transition-[height] duration-300 ${shrunk ? "h-[38px]" : "h-11"}`}
          />
        </Link>

        {/* desktop nav */}
        <nav aria-label="التنقّل الرئيسي" className="hidden min-w-0 flex-1 md:block">
          <ul className="flex justify-center gap-px overflow-x-auto [scrollbar-width:none]">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="relative inline-block whitespace-nowrap px-3 py-2 text-[15px] font-medium text-ink transition-colors hover:text-gold-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* spacer on mobile so search/burger sit at the end */}
        <div className="flex-1 md:hidden" />

        <Link
          href="/search"
          aria-label="بحث"
          className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[18px] w-[18px]">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </Link>

        {/* hamburger — mobile only */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
          className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper md:hidden"
        >
          <span className="relative block h-[14px] w-[20px]">
            <span
              className={`absolute inset-x-0 top-0 h-[2px] rounded bg-current transition-transform duration-300 ${
                menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded bg-current transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute inset-x-0 bottom-0 h-[2px] rounded bg-current transition-transform duration-300 ${
                menuOpen ? "bottom-1/2 translate-y-1/2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>
    </header>

      {/* mobile full-screen overlay menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[110] flex flex-col bg-paper md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="القائمة"
        >
          {/* overlay header: logo + close */}
          <div className="wrap flex items-center justify-between border-b border-line py-3">
            <Link href="/" aria-label="متراس" onClick={() => setMenuOpen(false)} className="flex-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo.png" alt="متراس" className="h-11 w-auto" />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="إغلاق القائمة"
              className="grid h-[42px] w-[42px] place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-5 w-5">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          {/* nav links */}
          <nav aria-label="التنقّل الرئيسي" className="wrap flex-1 overflow-y-auto py-2">
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between border-b border-line/60 py-4 text-[19px] font-semibold text-ink transition-[padding,color] duration-200 hover:pe-1.5 hover:text-gold-deep"
                  >
                    {item.label}
                    <span className="text-gold-deep/60" aria-hidden>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                        <path d="M14 6l-6 6 6 6" />
                      </svg>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
