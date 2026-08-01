"use client";

import { useState } from "react";

type State = "idle" | "loading" | "ok" | "error";

/** Newsletter capture. Front-end only for now — swap the setTimeout for a POST
    to your email/CRM handler (see root CLAUDE.md §8: forms don't persist yet). */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");

  const valid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid(email)) {
      setState("error");
      return;
    }
    setState("loading");
    setTimeout(() => {
      setState("ok");
      setEmail("");
    }, 700);
  }

  return (
    <section id="newsletter" aria-label="النشرة البريدية" className="bg-paper-2 py-band-y">
      <div className="wrap grid items-center gap-[clamp(24px,4vw,64px)] lg:grid-cols-2">
        <div>
          <h2 className="mb-3 text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.25] tracking-[-.01em] text-ink text-balance">
            النشرة البريدية من <span className="text-gold-deep">متراس</span>
          </h2>
          <p className="max-w-[46ch] text-[17px] text-ink-soft">
            أهمّ المواد والملفات والتحليلات، مرّة واحدة كل أسبوع، تصلك مباشرة إلى بريدك دون ضجيج.
          </p>
        </div>
        <div>
          <form onSubmit={onSubmit} noValidate className="flex flex-wrap gap-2.5">
            <label htmlFor="nl-email" className="sr-only">
              البريد الإلكتروني
            </label>
            <input
              id="nl-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state === "error") setState("idle");
              }}
              placeholder="أدخل بريدك الإلكتروني"
              autoComplete="email"
              className={`min-w-[220px] flex-1 rounded-md border bg-white px-4 py-[15px] font-ar text-[16px] text-ink outline-none transition focus:border-ink focus:shadow-[0_0_0_3px_rgba(18,51,56,.12)] ${
                state === "error" ? "border-danger shadow-[0_0_0_3px_rgba(192,57,43,.12)]" : "border-line"
              }`}
            />
            <button
              type="submit"
              disabled={state === "loading"}
              className="rounded-md bg-ink px-7 py-[15px] font-ar text-[16px] font-semibold text-paper transition hover:bg-ink-2 disabled:cursor-progress disabled:opacity-65"
            >
              {state === "loading" ? "جارٍ الاشتراك…" : "اشتراك"}
            </button>
          </form>
          <p
            role="status"
            aria-live="polite"
            className={`mt-2.5 min-h-[18px] font-ar text-[14px] ${
              state === "ok" ? "text-gold-deep" : state === "error" ? "text-danger" : "text-muted"
            }`}
          >
            {state === "ok"
              ? "تمّ تسجيلك في النشرة. شكراً لانضمامك إلى متراس."
              : state === "error"
                ? "يرجى إدخال بريد إلكتروني صحيح."
                : "نحترم خصوصيتك، ويمكنك إلغاء الاشتراك في أي وقت."}
          </p>
        </div>
      </div>
    </section>
  );
}
