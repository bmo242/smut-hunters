import Link from "next/link";

export function PageTitle({
  title,
  intro,
  action,
}: {
  title: string;
  intro?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl text-cream">{title}</h1>
        {intro && <p className="mt-1 max-w-2xl text-champagne/75">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-sm border border-champagne/15 bg-ink/60 p-5 ${className}`}>{children}</div>;
}

export function PrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="rounded-sm border border-rose/70 bg-burgundy/80 px-5 py-2 text-sm tracking-wide text-cream hover:bg-burgundy">
      {children}
    </Link>
  );
}

export function StatusBadge({ status }: { status: "draft" | "published" }) {
  return status === "published" ? (
    <span className="rounded-sm border border-emerald-400/40 bg-emerald-900/30 px-2 py-0.5 text-xs text-emerald-100">Published</span>
  ) : (
    <span className="rounded-sm border border-champagne/30 bg-plum/60 px-2 py-0.5 text-xs text-champagne">Draft</span>
  );
}

export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p role="status" className="mb-6 rounded-sm border border-emerald-400/40 bg-emerald-900/20 px-4 py-2.5 text-sm text-emerald-100">
      {children}
    </p>
  );
}

export function formatDate(d?: string) {
  if (!d) return "";
  const date = new Date(d.length === 10 ? `${d}T12:00:00` : d);
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
