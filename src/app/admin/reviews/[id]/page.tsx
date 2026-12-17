import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteReview } from "@/app/admin/actions";
import { ConfirmButton } from "@/components/admin/fields";
import ReviewForm from "@/components/admin/ReviewForm";
import { Notice, PageTitle, StatusBadge } from "@/components/admin/ui";
import { adminReview, termCounts } from "@/lib/admin-data";

export default async function EditReview({ params, searchParams }: PageProps<"/admin/reviews/[id]">) {
  const [{ id }, { saved }] = await Promise.all([params, searchParams]);
  const [review, { genres, tropes }] = await Promise.all([adminReview(id), termCounts()]);
  if (!review) notFound();

  return (
    <>
      <Link href="/admin/reviews" className="text-sm text-champagne/70 hover:text-cream">← All reviews</Link>
      <PageTitle
        title={review.title}
        action={
          <div className="flex items-center gap-3">
            <StatusBadge status={review.status} />
            <form action={deleteReview}>
              <input type="hidden" name="id" value={review.id} />
              <input type="hidden" name="slug" value={review.slug} />
              <ConfirmButton message={`Delete "${review.title}"? This can't be undone.`}>Delete</ConfirmButton>
            </form>
          </div>
        }
      />
      {saved === "published" && <Notice>Published. It&apos;s live on the site now.</Notice>}
      {saved === "draft" && <Notice>Saved as a draft. Visitors can&apos;t see it.</Notice>}
      <ReviewForm key={review.updatedAt} review={review} genres={genres.map((g) => g.name)} tropes={tropes.map((t) => t.name)} />
    </>
  );
}
