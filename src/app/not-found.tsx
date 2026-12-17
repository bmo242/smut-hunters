import ButtonLink from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="bg-page-header flex min-h-[60vh] flex-col items-center justify-center gap-5 px-5 text-center">
      <span className="divider" aria-hidden />
      <h1 className="font-display text-4xl text-cream">Lost in the stacks</h1>
      <p className="text-champagne/85">That page doesn&apos;t exist, but plenty of good books do.</p>
      <ButtonLink href="/#reviews">Browse Reviews</ButtonLink>
    </section>
  );
}
