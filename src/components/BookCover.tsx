import Image from "next/image";

/**
 * Shows the real cover when `src` is set, otherwise a styled title card
 * so the layout works before cover images are added.
 */
export default function BookCover({
  src,
  title,
  author,
  className = "",
  priority = false,
}: {
  src?: string;
  title: string;
  author?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative aspect-[2/3] overflow-hidden rounded-sm border border-champagne/20 shadow-[0_10px_30px_rgba(0,0,0,0.6)] ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={`Cover of ${title}`}
          fill
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 320px"
          className="object-cover"
          priority={priority}
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-between bg-[radial-gradient(ellipse_at_top,#6b1e3f_0%,#2a0f24_55%,#0b0b0f_100%)] p-4 text-center">
          <span className="text-[10px] uppercase tracking-[0.3em] text-champagne/60">Cover</span>
          <span className="font-display text-lg leading-tight text-gradient">{title}</span>
          <span className="text-xs text-champagne/70">{author ?? ""}</span>
        </div>
      )}
    </div>
  );
}
