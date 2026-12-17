import type { Metadata } from "next";
import BookCover from "@/components/BookCover";
import ButtonLink from "@/components/ButtonLink";
import PageHeader from "@/components/PageHeader";
import SpiceRating from "@/components/SpiceRating";
import TropeTag from "@/components/TropeTag";
import { getOwnBooks } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Books",
  description: "The novels we've written: spicy, emotional and full of the tropes we love most.",
};

export default async function OurBooksPage() {
  const books = await getOwnBooks();
  return (
    <>
      <PageHeader
        title="Our Books"
        intro="The novels we've written: spicy, emotional and full of the tropes we love most."
      />
      <section className="bg-velvet px-5 py-16">
        <div className="mx-auto max-w-4xl space-y-16">
          {books.map((book, i) => (
            <article
              key={book.slug}
              id={book.slug}
              className={`flex flex-col items-center gap-8 md:items-center ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}
            >
              <BookCover src={book.coverImage} title={book.title} className="w-52 shrink-0 md:w-60" />
              <div className="flex-1">
                <h2 className="font-display text-3xl text-cream md:text-4xl">{book.title}</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {book.tropes.map((t) => <TropeTag key={t} filter={{ kind: "trope", value: t }}>{t}</TropeTag>)}
                </div>
                <p className="mt-4 text-lg italic text-champagne">{book.tagline}</p>
                <p className="mt-3 leading-relaxed text-cream/85">{book.description}</p>
                <div className="mt-4"><SpiceRating value={book.spice} showLabel /></div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {book.buyLinks.map((l) => (
                    <ButtonLink key={l.url} href={l.url} external>Buy on {l.label}</ButtonLink>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
