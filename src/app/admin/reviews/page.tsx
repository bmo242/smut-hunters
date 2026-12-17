/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Notice, PageTitle, PrimaryLink, StatusBadge, formatDate } from "@/components/admin/ui";
import SpiceRating from "@/components/SpiceRating";
import { adminReviews } from "@/lib/admin-data";

export default async function AdminReviews({ searchParams }: PageProps<"/admin/reviews">) {
  const [{ deleted }, reviews] = await Promise.all([searchParams, adminReviews()]);
  return (
    <>
      <PageTitle title="Reviews" intro={`${reviews.length} total, newest edits first.`} action={<PrimaryLink href="/admin/reviews/new">+ New review</PrimaryLink>} />
      {deleted && <Notice>Review deleted.</Notice>}
      <div className="overflow-x-auto rounded-sm border border-champagne/15">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-ink/80 text-champagne/70">
            <tr>
              <th className="px-4 py-3 font-normal">Book</th>
              <th className="px-4 py-3 font-normal">Spice</th>
              <th className="px-4 py-3 font-normal">Status</th>
              <th className="px-4 py-3 font-normal">Review date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-champagne/10">
            {reviews.map((r) => (
              <tr key={r.id} className="bg-ink/40 hover:bg-plum/50">
                <td className="px-4 py-3">
                  <Link href={`/admin/reviews/${r.id}`} className="flex items-center gap-3">
                    <span className="block h-14 w-10 shrink-0 overflow-hidden rounded-sm border border-champagne/20 bg-plum">
                      {r.coverImage && <img src={r.coverImage} alt="" className="h-full w-full object-cover" />}
                    </span>
                    <span>
                      <span className="block text-cream hover:text-rose">{r.title}{r.featured && <span className="ml-2 text-xs text-rose">★ Featured</span>}</span>
                      <span className="text-xs text-champagne/60">{r.author}</span>
                    </span>
                  </Link>
                </td>
                <td className="px-4 py-3"><SpiceRating value={r.spice} size={14} /></td>
                <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                <td className="px-4 py-3 text-champagne/70">{formatDate(r.publishedAt)}</td>
              </tr>
            ))}
            {!reviews.length && (
              <tr><td colSpan={4} className="px-4 py-10 text-center text-champagne/70">No reviews yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
