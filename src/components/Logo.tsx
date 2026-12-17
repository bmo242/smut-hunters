import Image from "next/image";
import Link from "next/link";

// Logo artwork is 1400×811 (transparent WebP in /public/images/logo.webp).
const RATIO = 811 / 1400;

export default function Logo({ size = "nav" }: { size?: "nav" | "hero" | "footer" }) {
  const width = size === "hero" ? 680 : size === "footer" ? 200 : 116;
  return (
    <Link href="/" aria-label="Smut Hunters home" className="inline-block leading-none">
      <Image
        src="/images/logo.webp"
        alt="Smut Hunters"
        width={width}
        height={Math.round(width * RATIO)}
        priority={size !== "footer"}
        sizes={size === "hero" ? "(max-width: 768px) 90vw, 680px" : `${width}px`}
        className={size === "hero" ? "h-auto w-[min(90vw,680px)] drop-shadow-[0_4px_24px_rgba(11,11,15,0.8)]" : "h-auto"}
      />
    </Link>
  );
}
