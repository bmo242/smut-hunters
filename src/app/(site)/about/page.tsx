import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";
import PageHeader from "@/components/PageHeader";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the two romance addicts behind Smut Hunters.",
};

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHeader title="About Us" intro={settings.intro} />
      <section className="bg-velvet px-5 py-16">
        <div className="mx-auto max-w-2xl space-y-5 text-lg leading-relaxed text-cream/90">
          {settings.about.split(/\n\s*\n/).filter(Boolean).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="flex flex-wrap gap-3 pt-4">
            <ButtonLink href="/reviews">Read Our Reviews</ButtonLink>
            <ButtonLink href="/our-books" variant="outline">Discover Our Books</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
