/* eslint-disable @next/next/no-img-element */
/** 1–5 flames, supports halves (e.g. 3.5). */
export default function SpiceRating({
  value,
  size = 18,
  showLabel = false,
}: {
  value: number;
  size?: number;
  showLabel?: boolean;
}) {
  const flames = [1, 2, 3, 4, 5].map((i) =>
    value >= i ? "full" : value >= i - 0.5 ? "half" : "empty",
  );
  return (
    <div className="flex items-center gap-1" aria-label={`Spice level ${value} out of 5`} role="img">
      {flames.map((kind, i) => (
        <img
          key={i}
          src={`/icons/flame-${kind}.svg`}
          width={size}
          height={size}
          alt=""
          className={kind === "empty" ? "" : "flame-flicker"}
          style={{ animationDelay: `${(i * 0.37) % 1.3}s` }}
        />
      ))}
      {showLabel && <span className="ml-2 text-sm text-champagne/80">Smut rating {value}/5</span>}
    </div>
  );
}
