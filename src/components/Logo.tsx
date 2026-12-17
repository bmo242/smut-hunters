import Link from "next/link";

/**
 * Text stand-in for the logo.
 * When the final logo is ready, save it as /public/images/logo.svg (or .png)
 * and replace the <span> below with:
 *   <Image src="/images/logo.svg" alt="Smut Hunters" width={220} height={70} priority />
 */
export default function Logo({ size = "nav" }: { size?: "nav" | "hero" }) {
  const cls =
    size === "hero"
      ? "text-7xl sm:text-8xl md:text-9xl"
      : "text-3xl md:text-4xl";
  return (
    <Link href="/" aria-label="Smut Hunters home" className="inline-block leading-none">
      <span className={`font-script text-gradient ${cls} drop-shadow-[0_2px_12px_rgba(168,61,107,0.45)]`}>
        Smut Hunters
      </span>
    </Link>
  );
}
