import Link from "next/link";

/** Link to the reviews section on the home page, filtered by a genre or trope. */
export function filterHref(kind: "genre" | "trope", value: string) {
  return `/?${kind}=${encodeURIComponent(value)}#reviews`;
}

export default function TropeTag({
  children,
  active = false,
  filter,
}: {
  children: React.ReactNode;
  active?: boolean;
  /** When set, the tag becomes a link that filters the reviews by it. */
  filter?: { kind: "genre" | "trope"; value: string };
}) {
  const cls = `inline-block rounded-sm border px-2.5 py-0.5 text-xs tracking-wide transition-colors ${
    active ? "border-rose bg-rose/25 text-cream" : "border-champagne/30 text-champagne/90"
  }`;
  if (filter) {
    return (
      <Link
        href={filterHref(filter.kind, filter.value)}
        title={`See all ${filter.kind === "genre" ? "" : "“"}${filter.value}${filter.kind === "genre" ? "" : "”"} reviews`}
        className={`${cls} hover:border-rose hover:bg-rose/20 hover:text-cream`}
      >
        {children}
      </Link>
    );
  }
  return <span className={cls}>{children}</span>;
}
