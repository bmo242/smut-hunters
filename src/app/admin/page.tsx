import Link from "next/link";
import { Card, PageTitle, PrimaryLink, StatusBadge, formatDate } from "@/components/admin/ui";
import { adminBooks, adminReviews } from "@/lib/admin-data";

export default async function AdminDashboard() {
  const [reviews, books] = await Promise.all([adminReviews(), adminBooks()]);
  const published = reviews.filter((r) => r.status === "published").length;
  const drafts = reviews.length - published;
  const featured = reviews.filter((r) => r.featured && r.status === "published").length;
  const recent = reviews.slice(0, 6);

  const stats = [
    { label: "Published reviews", value: published, href: "/admin/reviews" },
    { label: "Drafts", value: drafts, href: "/admin/reviews" },
    { label: "Featured on home", value: featured, href: "/admin/reviews" },
    { label: "Our books", value: books.length, href: "/admin/books" },
  ];

  return (
    <>
      <PageTitle
        title="Dashboard"
        intro="Everything you publish here goes live on the site straight away."
        action={
          <div className="flex gap-3">
            <PrimaryLink href="/admin/reviews/new">+ New review</PrimaryLink>
            <Link href="/admin/books/new" className="rounded-sm border border-champagne/40 px-5 py-2 text-sm text-cream hover:border-rose">
              + New book
            </Link>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}>
            <Card className="transition-colors hover:border-rose/50">
              <p className="text-sm text-champagne/70">{s.label}</p>
              <p className="mt-1 font-display text-4xl text-cream">{s.value}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card>
          <h2 className="mb-4 font-display text-lg text-cream">Recently edited reviews</h2>
          {recent.length ? (
            <ul className="divide-y divide-champagne/10">
              {recent.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-4 py-3">
                  <Link href={`/admin/reviews/${r.id}`} className="min-w-0 hover:text-rose">
                    <span className="block truncate text-cream">{r.title}</span>
                    <span className="text-xs text-champagne/60">by {r.author} · edited {formatDate(r.updatedAt)}</span>
                  </Link>
                  <StatusBadge status={r.status} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-champagne/70">No reviews yet. <Link href="/admin/reviews/new" className="text-rose underline">Write the first one</Link>.</p>
          )}
        </Card>
        <Card>
          <h2 className="mb-4 font-display text-lg text-cream">Quick links</h2>
          <ul className="space-y-2 text-champagne/85">
            <li><Link href="/admin/settings" className="hover:text-rose">Edit home page text &amp; social links</Link></li>
            <li><Link href="/admin/tropes" className="hover:text-rose">Tidy tropes &amp; genres</Link></li>
            <li><Link href="/admin/media" className="hover:text-rose">Upload images</Link></li>
            <li><Link href="/admin/team" className="hover:text-rose">Invite another admin</Link></li>
            <li><a href="/" target="_blank" className="hover:text-rose">View the live site ↗</a></li>
          </ul>
        </Card>
      </div>
    </>
  );
}
