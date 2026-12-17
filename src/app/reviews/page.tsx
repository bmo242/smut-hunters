import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ReviewsBrowser from "@/components/ReviewsBrowser";
import { getFilterOptions, getReviews } from "@/lib/data";

export const metadata: Metadata = {
  title: "Book Reviews",
  description: "Honest reviews, spice ratings and trope breakdowns for romance and romantasy books.",
};

export default async function ReviewsPage() {
  const [reviews, { genres, tropes }] = await Promise.all([getReviews(), getFilterOptions()]);
  return (
    <>
      <PageHeader
        title="Book Reviews"
        intro="Honest reviews, spice ratings and trope breakdowns for all our favourite (and not-so-favourite) reads."
      />
      <section className="bg-velvet px-5 py-14">
        <div className="mx-auto max-w-7xl">
          <ReviewsBrowser reviews={reviews} genres={genres} tropes={tropes} />
        </div>
      </section>
    </>
  );
}
