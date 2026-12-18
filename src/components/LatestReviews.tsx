"use client";

import { useCallback, useState } from "react";
import type { ReviewedBook } from "@/lib/types";
import { ReviewCardWide } from "./ReviewCard";
import ReviewPanel from "./ReviewPanel";

/** "Latest Reviews" row: clicking a book opens its review in place. */
export default function LatestReviews({ reviews }: { reviews: ReviewedBook[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <div className="grid grid-flow-row-dense gap-12 md:grid-cols-3 md:gap-8">
      {reviews.map((r) =>
        r.slug === open ? (
          <ReviewPanel key={r.slug} review={r} onClose={close} coverClassName="w-40 sm:w-48" />
        ) : (
          <ReviewCardWide key={r.slug} review={r} onOpen={() => setOpen(r.slug)} />
        ),
      )}
    </div>
  );
}
