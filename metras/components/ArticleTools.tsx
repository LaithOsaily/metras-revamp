"use client";

import { useEffect, useRef, useState } from "react";

/**
 * In-article reading toolbar + share row (ports .readbar + .share from the
 * static site): font size A−/A+, print, listen (Web Speech, Arabic),
 * share to X/Facebook/Telegram, and copy-link with feedback.
 * Operates on the prose block identified by `proseId`.
 */
export function ArticleTools({ proseId }: { proseId: string }) {
  const [speaking, setSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);
  const sizeRef = useRef(18.5);

  const prose = () => document.getElementById(proseId);

  const font = (dir: "inc" | "dec") => {
    const el = prose();
    if (!el) return;
    sizeRef.current = Math.min(24, Math.max(16, sizeRef.current + (dir === "inc" ? 1.5 : -1.5)));
    el.style.fontSize = `${sizeRef.current}px`;
  };

  const stopSpeech = () => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  };

  const listen = () => {
    if (typeof window.speechSynthesis === "undefined") {
      window.location.href = "/listen";
      return;
    }
    if (speaking) {
      stopSpeech();
      return;
    }
    const el = prose();
    if (!el) return;
    const h1 = document.querySelector("h1")?.textContent ?? "";
    const parts: string[] = [];
    if (h1) parts.push(h1);
    el.querySelectorAll("p, h2, blockquote").forEach((n) => {
      const t = (n.textContent || "").trim();
      if (t) parts.push(t);
    });
    window.speechSynthesis.cancel();
    parts.forEach((t) => {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = "ar-SA";
      u.rate = 0.98;
      window.speechSynthesis.speak(u);
    });
    setSpeaking(true);
  };

  // stop narration when the component unmounts / user navigates away
  useEffect(() => {
    const poll = setInterval(() => {
      if (speaking && !window.speechSynthesis?.speaking && !window.speechSynthesis?.pending) {
        setSpeaking(false);
      }
    }, 700);
    return () => {
      clearInterval(poll);
      window.speechSynthesis?.cancel();
    };
  }, [speaking]);

  const share = (kind: "x" | "fb" | "tg") => {
    const u = encodeURIComponent(window.location.href);
    const t = encodeURIComponent(document.title);
    const url =
      kind === "x"
        ? `https://x.com/intent/tweet?url=${u}&text=${t}`
        : kind === "fb"
        ? `https://www.facebook.com/sharer/sharer.php?u=${u}`
        : `https://t.me/share/url?url=${u}&text=${t}`;
    window.open(url, "_blank", "noopener");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      /* ignore */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
      <div className="readbar" role="toolbar" aria-label="أدوات القراءة">
        <div className="rb-group">
          <button className="rb-btn rb-a small" type="button" onClick={() => font("dec")} aria-label="تصغير حجم الخط">
            A−
          </button>
          <button className="rb-btn rb-a big" type="button" onClick={() => font("inc")} aria-label="تكبير حجم الخط">
            A+
          </button>
        </div>
        <button
          className={`rb-btn${speaking ? " is-active" : ""}`}
          type="button"
          onClick={listen}
          aria-label="استمع إلى المقال"
          aria-pressed={speaking}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 9v6h4l5 5V4L8 9H4z" />
            <path d="M16 8.6a4 4 0 0 1 0 6.8" fill="none" stroke="currentColor" strokeWidth="1.7" />
          </svg>
          <span>{speaking ? "إيقاف" : "استمع"}</span>
        </button>
        <button className="rb-btn" type="button" onClick={() => window.print()} aria-label="طباعة المقال">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M6 9V3h12v6" />
            <rect x="6" y="13" width="12" height="8" rx="1" />
            <path d="M6 17H3.8A1.8 1.8 0 0 1 2 15.2V10.8A1.8 1.8 0 0 1 3.8 9h16.4A1.8 1.8 0 0 1 22 10.8v4.4A1.8 1.8 0 0 1 20.2 17H18" />
          </svg>
          <span>طباعة</span>
        </button>
      </div>

      <div className="share-row" aria-label="مشاركة">
        <a role="button" tabIndex={0} onClick={() => share("x")} aria-label="مشاركة على إكس">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.9 3h3.3l-7.2 8.24L22.5 21h-6.6l-5.17-6.77L4.8 21H1.5l7.7-8.8L1.5 3h6.77l4.67 6.18L17.9 3Zm-1.16 16h1.83L7.34 4.9H5.38L16.74 19Z" />
          </svg>
        </a>
        <a role="button" tabIndex={0} onClick={() => share("fb")} aria-label="مشاركة على فيسبوك">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.55-1.5H17V4.6c-.3-.04-1.3-.13-2.47-.13-2.44 0-4.11 1.49-4.11 4.23v2.36H7.7V14h2.72v8h3.08Z" />
          </svg>
        </a>
        <a role="button" tabIndex={0} onClick={() => share("tg")} aria-label="مشاركة على تلغرام">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M21.9 4.3 18.6 20c-.24 1.08-.9 1.35-1.82.84l-5.03-3.7-2.43 2.34c-.27.27-.5.5-1 .5l.36-5.1L18.9 6.2c.4-.36-.09-.56-.62-.2L5.8 13.55l-4.98-1.56c-1.08-.34-1.1-1.08.23-1.6L20.5 2.9c.9-.33 1.68.22 1.4 1.4Z" />
          </svg>
        </a>
        <a role="button" tabIndex={0} onClick={copy} aria-label={copied ? "تم نسخ الرابط" : "نسخ الرابط"} className={copied ? "copied" : ""}>
          {copied ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M9 15l6-6" />
              <path d="M11 6l1-1a4 4 0 0 1 6 6l-1 1" />
              <path d="M13 18l-1 1a4 4 0 0 1-6-6l1-1" />
            </svg>
          )}
        </a>
      </div>
    </div>
  );
}
