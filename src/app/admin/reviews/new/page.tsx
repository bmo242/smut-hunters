import ReviewForm from "@/components/admin/ReviewForm";
import { PageTitle } from "@/components/admin/ui";
import { termCounts } from "@/lib/admin-data";

export default async function NewReview() {
  const { genres, tropes } = await termCounts();
  return (
    <>
      <PageTitle title="New review" />
      <ReviewForm genres={genres.map((g) => g.name)} tropes={tropes.map((t) => t.name)} />
    </>
  );
}
