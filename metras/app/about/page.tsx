import type { Metadata } from "next";

export const metadata: Metadata = { title: "عن متراس" };

export default function AboutPage() {
  return (
    <div className="wrap max-w-[760px] py-[clamp(36px,5vw,72px)]">
      <div className="font-lat text-[11px] font-bold uppercase tracking-[.04em] text-gold-deep">About</div>
      <h1 className="mt-2 text-[clamp(30px,4.4vw,52px)] font-bold leading-[1.15] tracking-[-.015em] text-balance">
        عن متراس
      </h1>
      <div className="mt-6 space-y-5 text-[18px] leading-[1.9] text-ink-soft">
        <p>
          <span className="font-semibold text-ink">متراس</span> منصّة إعلامية مستقلّة تُعنى بصناعة المحتوى
          وإنتاج موادّ معرفيّة وصحافيّة عن فلسطين وما حولها، وكلّ ما يمكن أن يتقاطع معها إقليمياً — من موقعٍ
          منحاز إلى الرواية.
        </p>
        <p>
          الاسم نفسه جزء من الموقف: <span className="font-semibold text-ink">المتراس</span> هو كلّ ما يمكن
          أن يوضع في طريق مشروع الاحتلال. نجمع بين الرصانة المهنيّة والأسلوب الرقميّ المعاصر، وهدفنا فهم
          الأخبار لا عرضها فقط.
        </p>
        <h2 className="pt-4 text-[26px] font-bold text-ink">كيف تدعم متراس؟</h2>
        <p>
          عبر التطوّع للكتابة والتحرير ضمن فريق الشباب العربي، أو عبر المنح المؤسّسية والفرديّة الجزئيّة
          المشروطة بعدم التدخّل في السياسة التحريريّة. لا إعلانات ولا اشتراكات مدفوعة على الموقع.
        </p>
      </div>
    </div>
  );
}
