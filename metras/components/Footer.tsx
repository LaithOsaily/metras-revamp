import Link from "next/link";
import type { ReactNode } from "react";

const SECTIONS = [
  { href: "/politics", label: "سياسة" },
  { href: "/society", label: "مجتمع" },
  { href: "/culture", label: "ثقافة" },
  { href: "/files", label: "ملفات" },
  { href: "/brief", label: "مختصر مفيد" },
];
const PLATFORM = [
  { href: "/about", label: "عن متراس" },
  { href: "/contact", label: "تواصل معنا" },
  { href: "/listen", label: "اسمع متراس" },
  { href: "/search", label: "بحث" },
];
const ICONS: Record<string, ReactNode> = {
  facebook: <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.55-1.5H17V4.6c-.3-.04-1.3-.13-2.47-.13-2.44 0-4.11 1.49-4.11 4.23v2.36H7.7V14h2.72v8h3.08Z" />,
  x: <path d="M17.9 3h3.3l-7.2 8.24L22.5 21h-6.6l-5.17-6.77L4.8 21H1.5l7.7-8.8L1.5 3h6.77l4.67 6.18L17.9 3Zm-1.16 16h1.83L7.34 4.9H5.38L16.74 19Z" />,
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </g>
  ),
  telegram: <path d="M21.9 4.3 18.6 20c-.24 1.08-.9 1.35-1.82.84l-5.03-3.7-2.43 2.34c-.27.27-.5.5-1 .5l.36-5.1L18.9 6.2c.4-.36-.09-.56-.62-.2L5.8 13.55l-4.98-1.56c-1.08-.34-1.1-1.08.23-1.6L20.5 2.9c.9-.33 1.68.22 1.4 1.4Z" />,
  soundcloud: (
    <g>
      <rect x="2" y="12" width="1.5" height="6" rx=".75" />
      <rect x="5" y="10" width="1.5" height="8" rx=".75" />
      <rect x="8" y="8" width="1.5" height="10" rx=".75" />
      <rect x="11" y="9.5" width="1.5" height="8.5" rx=".75" />
      <path d="M14 18V9.6c0-.4.3-.65.7-.55 2 .5 3.4 2.3 3.4 4.45 0 .2-.02.4-.05.6.4-.2.86-.32 1.35-.32 1.6 0 2.6 1.15 2.6 2.6 0 1.2-.75 2.02-2.05 2.02H14z" />
    </g>
  ),
  youtube: <path d="M23 7.6a2.9 2.9 0 0 0-2-2C19.2 5.1 12 5.1 12 5.1s-7.2 0-9 .5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 .5 12 30 30 0 0 0 1 16.4a2.9 2.9 0 0 0 2 2c1.8.5 9 .5 9 .5s7.2 0 9-.5a2.9 2.9 0 0 0 2-2 30 30 0 0 0 .5-4.4 30 30 0 0 0-.5-4.4ZM9.75 15.02V8.98L15 12l-5.25 3.02Z" />,
};
const SOCIALS = [
  { href: "https://www.facebook.com/MetrasWebsite", label: "فيسبوك", icon: "facebook" },
  { href: "https://x.com/MetrasWebsite", label: "إكس", icon: "x" },
  { href: "https://www.instagram.com/metraswebsite", label: "إنستغرام", icon: "instagram" },
  { href: "https://t.me/metrasweb", label: "تلغرام", icon: "telegram" },
  { href: "https://soundcloud.com/metraswebsite", label: "ساوندكلاود", icon: "soundcloud" },
  { href: "https://www.youtube.com/@metraswebsite", label: "يوتيوب", icon: "youtube" },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-ink px-0 pb-8 pt-14 text-paper">
      <div className="wrap">
        <div className="grid gap-10 border-b border-paper/15 pb-9 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo.png" alt="متراس" className="mb-4 h-14 w-auto brightness-0 invert" />
            <p className="max-w-[42ch] text-[15.5px] leading-[1.75] text-paper/70">
              منصّة إعلامية مستقلّة تُعنى بالسياسة والمجتمع والثقافة والملفات المعمّقة في فلسطين
              والإقليم، وتنحاز إلى الرواية من موقعها.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  className="grid h-11 w-11 place-items-center rounded-full border border-paper/25 text-paper transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                  aria-label={s.label}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]">
                    {ICONS[s.icon]}
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <FootCol title="الأقسام" links={SECTIONS} />
          <FootCol title="المنصّة" links={PLATFORM} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-[13px] text-paper/55">
          <span>© 2026 متراس. جميع الحقوق محفوظة.</span>
          <span>
            المحتوى منشور برخصة{" "}
            <a
              href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.ar"
              target="_blank"
              rel="noopener"
              className="text-paper/75 hover:text-gold"
            >
              المشاع الإبداعي CC BY-NC-ND
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function FootCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h5 className="mb-4 text-[14px] font-bold text-gold">{title}</h5>
      <ul className="flex flex-col gap-[11px]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[15px] text-paper/80 transition-colors hover:text-gold">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
