"use client";

import { useState } from "react";

type State = "idle" | "error" | "ok";

/** Contact form — front-end only (see root CLAUDE.md §8). Wire to a handler/CRM. */
export default function ContactPage() {
  const [state, setState] = useState<State>("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    const ok = name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && message.length >= 10;
    if (!ok) {
      setState("error");
      return;
    }
    setState("ok");
    form.reset();
  }

  return (
    <div className="wrap max-w-[640px] py-[clamp(36px,5vw,72px)]">
      <div className="font-lat text-[11px] font-bold uppercase tracking-[.04em] text-gold-deep">Contact</div>
      <h1 className="mt-2 text-[clamp(30px,4.4vw,52px)] font-bold tracking-[-.015em]">تواصل معنا</h1>
      <p className="mt-3 text-[17px] leading-[1.7] text-ink-soft">
        للمقترحات والشراكات ومراسلة هيئة التحرير، اترك رسالتك وسنعود إليك خلال أيام العمل القريبة.
      </p>

      <form onSubmit={onSubmit} noValidate className="mt-8 flex flex-col gap-4">
        <Field label="الاسم" name="name" />
        <Field label="البريد الإلكتروني" name="email" type="email" />
        <label className="flex flex-col gap-1.5">
          <span className="font-ar text-[14px] font-medium text-ink">الرسالة</span>
          <textarea
            name="message"
            rows={5}
            className="rounded-md border border-line bg-white px-4 py-3 font-ar text-[16px] text-ink outline-none focus:border-ink focus:shadow-[0_0_0_3px_rgba(18,51,56,.12)]"
          />
        </label>
        <button type="submit" className="w-fit rounded-md bg-ink px-7 py-[15px] font-ar font-semibold text-paper transition hover:bg-ink-2">
          إرسال
        </button>
        <p role="status" aria-live="polite" className={`min-h-[18px] font-ar text-[14px] ${state === "ok" ? "text-gold-deep" : state === "error" ? "text-danger" : "text-muted"}`}>
          {state === "ok"
            ? "وصلتنا رسالتك. سنعود إليك خلال أيام العمل القريبة."
            : state === "error"
              ? "يرجى تعبئة جميع الحقول برسالة لا تقل عن عشرة أحرف."
              : ""}
        </p>
      </form>
    </div>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-ar text-[14px] font-medium text-ink">{label}</span>
      <input
        name={name}
        type={type}
        className="rounded-md border border-line bg-white px-4 py-3 font-ar text-[16px] text-ink outline-none focus:border-ink focus:shadow-[0_0_0_3px_rgba(18,51,56,.12)]"
      />
    </label>
  );
}
