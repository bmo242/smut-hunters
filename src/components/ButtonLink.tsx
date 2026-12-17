import Link from "next/link";

export default function ButtonLink({
  href,
  children,
  variant = "solid",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  external?: boolean;
}) {
  const cls =
    variant === "solid"
      ? "border-rose/70 bg-burgundy/70 hover:bg-burgundy"
      : "border-cream/70 bg-ink/40 hover:bg-cream/10";
  const className = `inline-flex items-center gap-2 rounded-sm border px-6 py-3 text-[15px] tracking-wide text-cream transition-colors ${cls}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children} <span aria-hidden>→</span>
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children} <span aria-hidden>→</span>
    </Link>
  );
}
