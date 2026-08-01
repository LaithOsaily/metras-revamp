/* متراس — business entities (see root CLAUDE.md §3).
   These types are the contract; the data source behind them (mock now,
   WordPress REST later) can change without touching components. */

export type CategorySlug = "politics" | "society" | "culture" | "files";

export interface Category {
  slug: CategorySlug;
  name: string; // Arabic label (سياسة…)
  nameEn: string; // Latin label for kickers (Politics…)
  /** Tailwind text color class for the category accent (AA-safe on paper). */
  accentClass: string;
}

export interface Author {
  slug: string;
  name: string;
  role: string; // مراسل ميداني، محرّرة، محلّل سياسي…
  bio: string;
  avatar?: string; // optional photo; otherwise the initial is used
}

export interface BodyBlock {
  type: "p" | "h2" | "quote";
  text: string;
}

export interface Article {
  slug: string;
  title: string;
  standfirst: string;
  body: BodyBlock[];
  authorSlug: string;
  authorName?: string; // resolved display name (live WP); lists still resolve via getAuthors()
  authorAvatar?: string; // resolved author photo (live WP), if any
  category: CategorySlug;
  date: string; // ISO (YYYY-MM-DD)
  dateDisplay: string; // Levantine Arabic display date
  readingMinutes: number;
  heroImage: string; // /assets/…
  thumb: string; // card thumbnail (may differ from hero — see CLAUDE.md)
  tags: string[];
  featured?: boolean; // مادة مختارة — pinned to the hero regardless of date
  dossierSlug?: string;
  sourceUrl?: string;
}

export interface Dossier {
  slug: string;
  title: string;
  intro: string;
  thumb: string;
  chapterSlugs: string[]; // ordered article slugs
}

export interface Headline {
  title: string;
  href: string;
  external?: boolean;
}

export type ReelColor = "red" | "green" | "petrol" | "gold";

export interface Reel {
  id: string;
  title: string;
  topic: string; // Gaza, Lebanon, West Bank, Academy…
  topicColor: ReelColor;
  views: string;
  poster: string;
  video: string;
  instagramUrl: string;
}

export interface AudioEpisode {
  number: string; // "01"
  title: string;
  artwork: string;
  soundcloudUrl: string;
}
