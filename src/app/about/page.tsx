import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the two romance addicts behind Smut Hunters.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" intro="Two romance addicts on the hunt for the hottest, darkest and most addictive reads." />
      <section className="bg-velvet px-5 py-16">
        <div className="mx-auto max-w-2xl space-y-5 text-lg leading-relaxed text-cream/90">
          {/* PLACEHOLDER: replace with the authors' bio */}
          <p>
            PLACEHOLDER: This is where the authors introduce themselves: who they are, how Smut
            Hunters started, and what they look for in a great read.
          </p>
          <p>
            We review romance, romantasy and dark romance with honest opinions, a spice rating for every
            book, and a full breakdown of the tropes so you know exactly what you&apos;re getting into.
          </p>
          <p>
            When we&apos;re not reading, we&apos;re writing our own stories, full of the tropes we love most.
          </p>
          <div className="flex flex-wrap gap-3 pt-4">
            <ButtonLink href="/reviews">Read Our Reviews</ButtonLink>
            <ButtonLink href="/our-books" variant="outline">Discover Our Books</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
