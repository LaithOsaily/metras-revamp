"use client";

import Link from "next/link";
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

  useEffect(() => {
    const onScroll = () => setShrunk((window.scrollY || 0) > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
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
        <nav aria-label="التنقّل الرئيسي" className="min-w-0 flex-1">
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
      </div>
    </header>
  );
}
