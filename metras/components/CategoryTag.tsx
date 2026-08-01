import type { CategorySlug } from "@/lib/types";

const META: Record<CategorySlug, { name: string; accent: string }> = {
  politics: { name: "سياسة", accent: "text-cat-politics" },
  society: { name: "مجتمع", accent: "text-cat-society" },
  culture: { name: "ثقافة", accent: "text-cat-culture" },
  files: { name: "ملفات", accent: "text-gold-deep" },
};

export function CategoryTag({
  category,
  label,
  className = "",
}: {
  category: CategorySlug;
  label?: string;
  className?: string;
}) {
  const m = META[category];
  return (
    <span className={`font-ar text-[12.5px] font-semibold ${m.accent} ${className}`}>
      {label ?? m.name}
    </span>
  );
}

export function categoryName(slug: CategorySlug) {
  return META[slug].name;
}
