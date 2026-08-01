import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-[clamp(60px,12vw,140px)]">
      <div className="wrap text-center">
        <div className="font-serif text-[clamp(90px,18vw,180px)] font-bold leading-none text-gold/30">404</div>
        <h1 className="mt-2 text-[clamp(26px,4vw,40px)] font-bold tracking-[-.01em] text-ink">الصفحة غير موجودة</h1>
        <p className="mx-auto mt-4 max-w-[46ch] text-[17px] leading-[1.75] text-ink-soft">
          ربما حُذفت المادة أو تغيّر رابطها. يمكنك العودة إلى الصفحة الرئيسية أو تصفّح أحدث الملفات.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-ink px-6 py-3 font-ar font-semibold text-paper transition-all duration-300 hover:-translate-y-px hover:bg-gold-deep"
          >
            العودة إلى الرئيسية
          </Link>
          <Link
            href="/files"
            className="rounded-full border border-line px-6 py-3 font-ar font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            تصفّح الملفات
          </Link>
        </div>
      </div>
    </section>
  );
}
