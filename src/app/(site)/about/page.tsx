import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { SocialIcons } from "@/components/SocialIcons";
import SpiceRating from "@/components/SpiceRating";
import TropeTag from "@/components/TropeTag";
import { getAuthors, getSettings } from "@/lib/data";
import type { Author } from "@/lib/types";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the two romance addicts behind Smut Hunters, how we rate the spice, and how to get in touch.",
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

function AuthorCard({ author }: { author: Author }) {
  return (
    <article className="flex flex-col items-center rounded-sm border border-champagne/15 bg-ink/60 p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
      <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-rose/60 shadow-[0_0_0_6px_rgba(168,61,107,0.15)]">
        {author.photo ? (
          <Image src={author.photo} alt={author.name} fill sizes="160px" className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_30%,#6b1e3f,#2a0f24_70%)] font-display text-4xl text-gradient">
            {initials(author.name)}
          </div>
        )}
      </div>
      <h3 className="mt-6 font-display text-2xl text-cream">{author.name}</h3>
      {author.role && <p className="mt-1 text-sm tracking-wide text-rose">{author.role}</p>}
      <div className="mt-5 space-y-3 text-left leading-relaxed text-cream/85">
        {author.bio.split(/\n\s*\n/).filter(Boolean).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {author.favouriteTropes.length > 0 && (
        <div className="mt-6 w-full text-left">
          <p className="mb-2 text-xs tracking-[0.2em] text-champagne/60 uppercase">Favourite tropes</p>
          <div className="flex flex-wrap gap-1.5">
            {author.favouriteTropes.map((t) => (
              <TropeTag key={t} filter={{ kind: "trope", value: t }}>{t}</TropeTag>
            ))}
          </div>
        </div>
      )}
      {(author.currentRead || author.instagram) && (
        <div className="mt-6 flex w-full flex-wrap items-center justify-between gap-3 border-t border-champagne/10 pt-4 text-sm">
          {author.currentRead && (
            <p className="text-champagne/80">
              <span className="text-champagne/55">Currently reading: </span>
              <span className="italic text-cream">{author.currentRead}</span>
            </p>
          )}
          {author.instagram && (
            <a href={author.instagram} target="_blank" rel="noopener noreferrer" className="text-champagne/80 hover:text-rose">
              Instagram ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}

const features = [
  {
    title: "Honest Reviews",
    text: "What worked, what didn't, and who we'd hand it to. No sponsored gushing.",
    href: "/#reviews",
    cta: "Read our reviews",
  },
  {
    title: "Spice Ratings",
    text: "Every book gets one to five flames, so you know exactly how hot it runs before you start.",
    href: "#spice-guide",
    cta: "How we rate",
  },
  {
    title: "Trope Breakdowns",
    text: "Filter by the tropes you crave, from enemies to lovers to morally grey villains.",
    href: "/#reviews",
    cta: "Browse by trope",
  },
];

export default async function AboutPage() {
  const [settings, authors] = await Promise.all([getSettings(), getAuthors()]);
  const story = settings.about.split(/\n\s*\n/).filter(Boolean);

  return (
    <>
      <PageHeader title="About Us" intro={settings.intro} />

      {/* Our story */}
      <section className="bg-velvet relative overflow-hidden px-5 py-20">
        <Image
          src="/images/rose-corner.webp"
          alt=""
          width={420}
          height={420}
          aria-hidden
          className="pointer-events-none absolute -right-24 -bottom-24 hidden w-[340px] -rotate-12 opacity-60 lg:block"
        />
        <div
          className={`relative mx-auto grid items-center gap-12 ${settings.aboutImage ? "max-w-6xl lg:grid-cols-[380px_1fr]" : "max-w-3xl"}`}
        >
          {settings.aboutImage && (
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div className="absolute -inset-3 rounded-sm border border-champagne/25" aria-hidden />
              <Image
                src={settings.aboutImage}
                alt="Lindy and Lu, the Smut Hunters"
                width={810}
                height={981}
                sizes="(max-width: 1024px) 384px, 380px"
                className="relative aspect-[4/5] w-full rounded-sm object-cover shadow-2xl shadow-black/60"
                priority
              />
            </div>
          )}
          <div>
          <span className={`divider mb-4 ${settings.aboutImage ? "lg:ml-0!" : ""}`} aria-hidden />
          <h2 className={`text-center font-display text-3xl text-cream md:text-4xl ${settings.aboutImage ? "lg:text-left" : ""}`}>
            {settings.aboutHeading || "Our Story"}
          </h2>
          <div className="mt-10 space-y-5 text-lg leading-relaxed text-cream/90 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-rose">
            {story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Authors */}
      {authors.length > 0 && (
        <section className="px-5 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <span className="divider mb-3" aria-hidden />
              <h2 className="font-display text-3xl text-cream md:text-4xl">Meet the Hunters</h2>
            </div>
            <div className={`grid gap-8 ${authors.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-md"}`}>
              {authors.map((a) => (
                <AuthorCard key={a.id} author={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Spice guide */}
      {settings.spiceGuide.length > 0 && (
        <section id="spice-guide" className="bg-velvet scroll-mt-20 px-5 py-20">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <span className="divider mb-3" aria-hidden />
              <h2 className="font-display text-3xl text-cream md:text-4xl">How We Rate the Spice</h2>
              <p className="mt-3 text-champagne/80">Every review gets a flame rating, so you can pick your heat.</p>
            </div>
            <ol className="divide-y divide-champagne/10 rounded-sm border border-champagne/15 bg-ink/60">
              {[...settings.spiceGuide]
                .sort((a, b) => a.level - b.level)
                .map((s) => (
                  <li key={s.level} className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:gap-6">
                    <div className="flex shrink-0 items-center gap-4 sm:w-72">
                      <SpiceRating value={s.level} size={20} />
                      <span className="font-display text-lg text-cream">{s.label}</span>
                    </div>
                    <p className="text-champagne/85">{s.text}</p>
                  </li>
                ))}
            </ol>
          </div>
        </section>
      )}

      {/* What you'll find here */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <span className="divider mb-3" aria-hidden />
            <h2 className="font-display text-3xl text-cream md:text-4xl">What You&apos;ll Find Here</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-sm border border-champagne/15 bg-ink/60 p-6">
                <h3 className="font-display text-xl text-cream">{f.title}</h3>
                <p className="mt-3 text-champagne/80">{f.text}</p>
                <Link href={f.href} className="mt-4 inline-block text-sm text-cream underline decoration-rose underline-offset-4 hover:text-rose">
                  {f.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-books-banner px-5 py-20 text-center">
        <h2 className="font-display text-3xl text-cream md:text-4xl">Ready to Find Your Next Obsession?</h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
          <ButtonLink href="/#reviews">Read Our Reviews</ButtonLink>
          <ButtonLink href="/our-books" variant="outline">Discover Our Books</ButtonLink>
          <ButtonLink href="#contact" variant="outline">Want to Recommend a Book?</ButtonLink>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-velvet scroll-mt-20 px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="divider mb-3" aria-hidden />
            <h2 className="font-display text-3xl text-cream md:text-4xl">Get in Touch</h2>
            <p className="mx-auto mt-3 max-w-xl text-champagne/80">
              Got a book we need to read? Review requests, collaborations, or just want to scream about a book?
              We&apos;d love to hear from you.
            </p>
          </div>
          <div className="grid gap-12 rounded-sm border border-champagne/15 bg-ink/60 p-6 sm:p-10 md:grid-cols-[1fr_220px]">
            <ContactForm email={settings.email} />
            <aside className="space-y-4 text-champagne/85">
              <h3 className="font-display text-lg text-cream">Find us</h3>
              {settings.email && (
                <p>
                  <a href={`mailto:${settings.email}`} className="break-all underline decoration-rose underline-offset-4 hover:text-cream">
                    {settings.email}
                  </a>
                </p>
              )}
              <SocialIcons socials={settings.socials} />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
