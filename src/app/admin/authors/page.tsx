/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Notice, PageTitle, PrimaryLink } from "@/components/admin/ui";
import { adminAuthors } from "@/lib/admin-data";

export default async function AdminAuthors({ searchParams }: PageProps<"/admin/authors">) {
  const [{ deleted }, authors] = await Promise.all([searchParams, adminAuthors()]);
  return (
    <>
      <PageTitle title="Authors" intro="The people introduced on the About page." action={<PrimaryLink href="/admin/authors/new">+ Add author</PrimaryLink>} />
      {deleted && <Notice>Author removed.</Notice>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {authors.map((a) => (
          <Link key={a.id} href={`/admin/authors/${a.id}`} className="flex items-center gap-4 rounded-sm border border-champagne/15 bg-ink/60 p-4 hover:border-rose/50">
            <span className="block h-16 w-16 shrink-0 overflow-hidden rounded-full border border-rose/50 bg-plum">
              {a.photo && <img src={a.photo} alt="" className="h-full w-full object-cover" />}
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg text-cream">{a.name}</span>
              <span className="block truncate text-sm text-champagne/70">{a.role}</span>
              {!a.visible && <span className="text-xs text-rose">Hidden</span>}
            </span>
          </Link>
        ))}
        {!authors.length && <p className="text-champagne/70">No authors yet.</p>}
      </div>
    </>
  );
}
