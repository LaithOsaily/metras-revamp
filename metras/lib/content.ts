/* متراس — mock content seeded from the real metras.co scrape.
   This is the ONLY file that changes when we move to headless WordPress;
   lib/api.ts reads from here today and would read from the REST API instead. */

import type {
  Article,
  Author,
  Category,
  Dossier,
  Headline,
  Reel,
  AudioEpisode,
} from "./types";
import { bodies } from "./bodies";

export const categories: Category[] = [
  { slug: "politics", name: "سياسة", nameEn: "Politics", accentClass: "text-cat-politics" },
  { slug: "society", name: "مجتمع", nameEn: "Society", accentClass: "text-cat-society" },
  { slug: "culture", name: "ثقافة", nameEn: "Culture", accentClass: "text-cat-culture" },
  { slug: "files", name: "ملفات", nameEn: "Dossiers", accentClass: "text-gold-deep" },
];

export const authors: Author[] = [
  { slug: "metras-team", name: "فريق متراس", role: "هيئة التحرير", bio: "فريق تحرير متراس، يتولّى الملفات والتحقيقات الجماعية." },
  { slug: "mohammad-ghafari", name: "محمد غفري", role: "مراسل اقتصادي", bio: "من كتّاب متراس، يتابع الاقتصاد والمجتمع في الضفة الغربية." },
  { slug: "moayyad-tanina", name: "مؤيد طنينة", role: "مراسل ميداني", bio: "مراسل ميداني يغطّي القرى ومواجهات الاستيطان في الضفة." },
  { slug: "sujood-awayes", name: "سجود عوايص", role: "محلّلة سياسية", bio: "تكتب في الشأن الدولي والدبلوماسية وعلاقات الاحتلال بالمنظمات." },
  { slug: "heba-buairat", name: "هبة بعيرات", role: "باحثة", bio: "باحثة في الشأن الثقافي والاجتماعي وتاريخ فلسطين." },
  { slug: "hadi-majdalani", name: "هادي المجدلاني", role: "محلّل سياسي", bio: "محلّل سياسي مختصّ بالشأن الإقليمي." },
  { slug: "yaser-manaa", name: "ياسر مناع", role: "كاتب", bio: "يكتب في التاريخ والجغرافيا السياسية للمشرق." },
  { slug: "shatha-hammad", name: "شذى حمّاد", role: "محرّرة", bio: "محرّرة وصحفية، تكتب السرد الميداني والتحقيقات." },
  { slug: "abdulaziz", name: "عبد العزيز", role: "كاتب", bio: "يكتب الشهادات والسرد المرتبط بالمقاومة والذاكرة." },
];

const teaser = (t: string) => [{ type: "p" as const, text: t }];

export const articles: Article[] = [
  {
    slug: "who-rules-westbank",
    title: "من يحكم الضفّة؟",
    standfirst:
      "قراءة في تعدّد مراكز القوة بين السلطة والاحتلال والفصائل، وكيف تتشكّل الخرائط اليومية للسيطرة في مدن الضفة وقراها — من الحواجز العسكرية إلى غرف العمليات، ومن الاعتقالات الليلية إلى اقتصاد التصاريح.",
    body: [
      { type: "p", text: "لا شيء يدوم إلى الأبد، كذلك هي الحدود والخرائط التي لها أعمارٌ محددة وأطوارٌ متعاقبة. في الضفة الغربية تتوزّع السلطة بين أكثر من فاعل، وتُرسم خرائط السيطرة يومياً على الأرض." },
      { type: "h2", text: "تعدّد مراكز القوة" },
      { type: "p", text: "من الحواجز العسكرية إلى غرف العمليات، ومن الاعتقالات الليلية إلى اقتصاد التصاريح، تتشابك الأدوار بين الاحتلال والسلطة والفصائل." },
    ],
    authorSlug: "metras-team",
    category: "files",
    date: "2023-03-26",
    dateDisplay: "26 آذار 2023",
    readingMinutes: 3,
    heroImage: "/assets/art-annexation.jpg",
    thumb: "/assets/art-annexation.jpg",
    tags: ["الضفة الغربية", "الاحتلال", "السلطة الفلسطينية", "ملف"],
    featured: true,
    dossierSlug: "who-rules-westbank",
  },
  {
    slug: "fuel",
    title: "لماذا لا تنتهي أزمة الوقود في الضفة؟",
    standfirst:
      "لم تنته أزمة الوقود في الضفة الغربية بتوقف الحرب، وما زال الفلسطينيون يهرعون نحو محطات الوقود عند كل شائعة حول نقصه أو انقطاعه.",
    body: [
      { type: "p", text: "لا تعد أزمة المحروقات في الضفة الغربية مجرد أزمة عابرة، وإنما هي حالة يومية ناتجة عن تعقيدات داخلية فلسطينية متراكمة، أبرزها أزمة فائض الشيكل واحتجاز أموال المقاصة." },
      { type: "h2", text: "المورد الوحيد" },
      { type: "p", text: "ترتبط جذور الأزمة ببنية العلاقة الاقتصادية التي فرضتها اتفاقية باريس، والتي جعلت الجانب الإسرائيلي المورد الرئيسي والوحيد تقريباً للمحروقات." },
    ],
    authorSlug: "mohammad-ghafari",
    category: "society",
    date: "2026-07-01",
    dateDisplay: "1 تموز 2026",
    readingMinutes: 4,
    heroImage: "/assets/reals/fuel-hero.jpeg",
    thumb: "/assets/art-fuel.jpg",
    tags: ["أزمة الوقود", "الضفة الغربية", "اقتصاد", "بروتوكول باريس"],
  },
  {
    slug: "mughayyir",
    title: '"مُحاجرة" المغيّر وكمينها المفتوح',
    standfirst:
      "توجهت صباحاً من رام الله شرقاً إلى قرية المغيّر، حيث تحرس القرية أرضها في مواجهة توسّع المستوطنات على أطرافها.",
    body: teaser("يوميّات قرية تقاوم توسّع المستوطنات على أطرافها، وتنظّم حراستها الليلية لصدّ اعتداءات المستوطنين."),
    authorSlug: "moayyad-tanina",
    category: "politics",
    date: "2026-06-16",
    dateDisplay: "16 حزيران 2026",
    readingMinutes: 9,
    heroImage: "/assets/reals/mughayyir-hero.webp",
    thumb: "/assets/art-mughayyir.jpg",
    tags: ["الاستيطان", "الضفة الغربية", "المغير", "مقاومة"],
  },
  {
    slug: "diplomacy",
    title: 'دبلوماسية الابتزاز.. ماذا تفعل "إسرائيل" داخل المنظمات الدولية؟',
    standfirst:
      "اتجهت “إسرائيل” مبكراً إلى الانخراط في المنظمات الدولية وبرامج التعاون لتبييض سياساتها.",
    body: teaser("كيف توظّف “إسرائيل” المنظمات الدولية وبرامج التعاون لتبييض سياساتها أمام العالم؟"),
    authorSlug: "sujood-awayes",
    category: "politics",
    date: "2026-06-12",
    dateDisplay: "12 حزيران 2026",
    readingMinutes: 9,
    heroImage: "/assets/reals/diplomacy-hero.jpeg",
    thumb: "/assets/art-diplomacy.jpg",
    tags: ["الدبلوماسية", "المنظمات الدولية", "الاحتلال", "فلسطين"],
  },
  {
    slug: "christianity",
    title: "مشرط طبي وقرطاس: إعادة هندسة المسيحية في فلسطين",
    standfirst:
      "قراءة في مسار التبشير والمؤسسات والتمويل، وأثره البعيد في نسيج المجتمع الفلسطيني.",
    body: teaser("هل استطاعت أميركا إعادة هندسة المسيحية في فلسطين عبر الإرساليات والمؤسسات والتمويل؟"),
    authorSlug: "heba-buairat",
    category: "culture",
    date: "2026-06-19",
    dateDisplay: "19 حزيران 2026",
    readingMinutes: 12,
    heroImage: "/assets/reals/christianity-hero.webp",
    thumb: "/assets/art-christianity.jpg",
    tags: ["المسيحية العربية", "فلسطين", "تاريخ", "الإرساليات"],
  },
  {
    slug: "hermon",
    title: "جبل الشيخ: عين الصهيونية على الإقليم",
    standfirst: "قراءة في موقع جبل الشيخ ضمن معادلات الصراع على المشرق.",
    body: teaser("لماذا يمثّل جبل الشيخ عيناً للصهيونية على الإقليم، وما دوره في الجغرافيا العسكرية؟"),
    authorSlug: "hadi-majdalani",
    category: "politics",
    date: "2026-05-30",
    dateDisplay: "30 أيار 2026",
    readingMinutes: 8,
    heroImage: "/assets/reals/hermon-hero.jpg",
    thumb: "/assets/art-hermon.jpg",
    tags: ["جبل الشيخ", "الجولان", "سوريا", "الإقليم"],
  },
  {
    slug: "torah",
    title: "خرائط التوراة تشقّ طريقها نحو لبنان وسوريا",
    standfirst: "كيف تحضر الخرائط التوراتية في مشاريع التوسّع نحو لبنان وسوريا؟",
    body: teaser("قراءة في حضور الخرائط التوراتية داخل الخطاب الصهيوني التوسّعي نحو لبنان وسوريا."),
    authorSlug: "yaser-manaa",
    category: "politics",
    date: "2026-05-22",
    dateDisplay: "22 أيار 2026",
    readingMinutes: 9,
    heroImage: "/assets/reals/torah-hero.jpg",
    thumb: "/assets/art-torah.jpg",
    tags: ["الخرائط التوراتية", "لبنان", "سوريا", "التوسّع"],
  },
  {
    slug: "majdo",
    title: "الفتى العائد من مجدو",
    standfirst: "رحلة اعتقال طفل فلسطيني وعودته، وما تتركه أشهر السجن على معنى الطفولة نفسه.",
    body: teaser("أتلوى بأوجاعي التي بلغت أقصاها، في رحلة العودة من معتقل مجدو إلى البيت."),
    authorSlug: "shatha-hammad",
    category: "politics",
    date: "2026-06-05",
    dateDisplay: "5 حزيران 2026",
    readingMinutes: 15,
    heroImage: "/assets/reals/majdo-hero.jpeg",
    thumb: "/assets/art-majdo.jpg",
    tags: ["الأسرى", "الاعتقال الإداري", "الضفة الغربية", "معتقل مجدو"],
  },
  {
    slug: "secret",
    title: "السر الذي بيني وبين عز الدين الحداد",
    standfirst: "شهادة شخصية تتقاطع مع سؤال الذاكرة والمقاومة، مكتوبة من قلب التجربة لا من خارجها.",
    body: teaser("ثمة رجال يشبهون البحر، لا تملك حين تقف أمامهم إلا أن تشعر بشيء أكبر من الكلام."),
    authorSlug: "abdulaziz",
    category: "politics",
    date: "2026-06-28",
    dateDisplay: "28 حزيران 2026",
    readingMinutes: 11,
    heroImage: "/assets/reals/secret-hero.jpeg",
    thumb: "/assets/art-secret.jpg",
    tags: ["المقاومة", "غزة", "شهادة", "عز الدين الحداد"],
  },
];

// Seed the full real article text (scraped from the static article-*.html prose)
// over the short mock stubs, wherever a body exists in lib/bodies.ts, and
// recompute reading time from the real length (~180 Arabic words/min).
for (const article of articles) {
  const full = bodies[article.slug];
  if (full && full.length) {
    article.body = full;
    const words = full.reduce((n, b) => n + b.text.split(/\s+/).length, 0);
    article.readingMinutes = Math.max(1, Math.round(words / 180));
  }
}

export const dossiers: Dossier[] = [
  {
    slug: "who-rules-westbank",
    title: "من يحكم الضفّة؟",
    intro:
      "ملفّ معمّق يقرأ تعدّد مراكز القوة وخرائط السيطرة اليومية في الضفة الغربية، عبر سلسلة من التحقيقات والتحليلات.",
    thumb: "/assets/art-sykes.jpg",
    chapterSlugs: ["torah", "hermon", "who-rules-westbank"],
  },
];

export const headlines: Headline[] = [
  { title: "من يحكم الضفّة؟", href: "/article/who-rules-westbank" },
  { title: "لماذا لا تنتهي أزمة الوقود في الضفة؟", href: "/article/fuel" },
  { title: "خرائط التوراة تشقّ طريقها نحو لبنان وسوريا", href: "/article/torah" },
  { title: "جبل الشيخ: عين الصهيونية على الإقليم", href: "/article/hermon" },
  { title: "أكاديمية متراس: فتح باب التسجيل", href: "https://metras.co", external: true },
];

export const reels: Reel[] = [
  { id: "r3", title: "معارك دفاعٍ مستميتة نفّذها مقاومو حزب الله", topic: "لبنان", topicColor: "green", views: "26.8 ألف مشاهدة", poster: "/assets/reels/reel-3.jpg", video: "/assets/reels/reel-3.mp4", instagramUrl: "https://www.instagram.com/metraswebsite" },
  { id: "r2", title: "الجنازة تسير في الطريق نفسه الذي سارت به الزفّة", topic: "فلسطين", topicColor: "petrol", views: "21 ألف مشاهدة", poster: "/assets/reels/reel-2.jpg", video: "/assets/reels/reel-2.mp4", instagramUrl: "https://www.instagram.com/metraswebsite" },
  { id: "r1", title: "الإبادة تُغيّر قاموس الطفولة عند إلهام وجودي", topic: "غزة", topicColor: "red", views: "7.3 ألف مشاهدة", poster: "/assets/reels/reel-1.jpg", video: "/assets/reels/reel-1.mp4", instagramUrl: "https://www.instagram.com/metraswebsite" },
  { id: "r5", title: "عامٌ كامل في أكاديمية متراس بكلمات طلبتها", topic: "أكاديمية", topicColor: "gold", views: "2 ألف مشاهدة", poster: "/assets/reels/reel-5.jpg", video: "/assets/reels/reel-5.mp4", instagramUrl: "https://www.instagram.com/metraswebsite" },
  { id: "r4", title: "يسرى الصغيرة تستقبلنا خلف البوابة الحديدية", topic: "الضفة", topicColor: "petrol", views: "1.6 ألف مشاهدة", poster: "/assets/reels/reel-4.jpg", video: "/assets/reels/reel-4.mp4", instagramUrl: "https://www.instagram.com/metraswebsite" },
  { id: "r6", title: "العم سليمان زايد.. نكبةٌ تتكرّر بكل تفاصيلها", topic: "شهادات", topicColor: "gold", views: "1.3 ألف مشاهدة", poster: "/assets/reels/reel-6.jpg", video: "/assets/reels/reel-6.mp4", instagramUrl: "https://www.instagram.com/metraswebsite" },
];

export const audioEpisodes: AudioEpisode[] = [
  { number: "01", title: "جنين: مخيم النار والثوار", artwork: "https://i1.sndcdn.com/artworks-9du8KOl3gPOTyxfZ-85jK1A-t500x500.jpg", soundcloudUrl: "https://soundcloud.com/metraswebsite" },
  { number: "02", title: "كاسيت ثامن: هات هات", artwork: "https://i1.sndcdn.com/artworks-aQsaIgdVCn1yd9ZT-iY5w4Q-t500x500.jpg", soundcloudUrl: "https://soundcloud.com/metraswebsite" },
  { number: "03", title: "الشهيدان محمد فروانة وحامد الرنتيسي — وجوه فلسطين", artwork: "https://i1.sndcdn.com/artworks-Xzj9rLydr9HTzDiU-MTEzTA-t500x500.jpg", soundcloudUrl: "https://soundcloud.com/metraswebsite" },
  { number: "04", title: "غزة.. شعر أسامة غاوجي", artwork: "https://i1.sndcdn.com/artworks-zaen0YfGvxJcVkyg-R0kzGA-t500x500.jpg", soundcloudUrl: "https://soundcloud.com/metraswebsite" },
];
