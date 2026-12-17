/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Notice, PageTitle, PrimaryLink, StatusBadge } from "@/components/admin/ui";
import { adminBooks } from "@/lib/admin-data";

export default async function AdminBooks({ searchParams }: PageProps<"/admin/books">) {
  const [{ deleted }, books] = await Promise.all([searchParams, adminBooks()]);
  return (
    <>
      <PageTitle title="Our Books" intro="The novels you've written, in the order they appear on the site." action={<PrimaryLink href="/admin/books/new">+ New book</PrimaryLink>} />
      {deleted && <Notice>Book deleted.</Notice>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {books.map((b) => (
          <Link key={b.id} href={`/admin/books/${b.id}`} className="flex gap-4 rounded-sm border border-champagne/15 bg-ink/60 p-4 hover:border-rose/50">
            <span className="block h-28 w-20 shrink-0 overflow-hidden rounded-sm border border-champagne/20 bg-plum">
              {b.coverImage && <img src={b.coverImage} alt="" className="h-full w-full object-cover" />}
            </span>
            <span className="min-w-0 space-y-2">
              <span className="block font-display text-lg text-cream">{b.title}</span>
              <span className="line-clamp-2 block text-sm text-champagne/70">{b.tagline}</span>
              <StatusBadge status={b.status} />
            </span>
          </Link>
        ))}
        {!books.length && <p className="text-champagne/70">No books yet.</p>}
      </div>
    </>
  );
}
