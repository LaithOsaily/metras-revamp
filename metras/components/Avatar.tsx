/** Author avatar: photo when available, otherwise the name's first letter on ink. */
export function Avatar({
  name,
  src,
  size = 44,
  className = "",
}: {
  name: string;
  src?: string;
  size?: number;
  className?: string;
}) {
  const base = `shrink-0 overflow-hidden rounded-full bg-ink ${className}`;
  const style = { width: size, height: size };
  if (src) {
    return (
      <span className={base} style={style}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={name} loading="lazy" className="h-full w-full object-cover" />
      </span>
    );
  }
  return (
    <span
      className={`grid place-items-center font-serif text-paper ${base}`}
      style={{ ...style, fontSize: Math.round(size * 0.42) }}
      aria-hidden
    >
      {name.slice(0, 1)}
    </span>
  );
}
