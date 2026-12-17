export default function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="bg-page-header px-5 pt-16 pb-10 text-center">
      <span className="divider mb-3" aria-hidden />
      <h1 className="font-display text-4xl text-cream md:text-5xl">{title}</h1>
      {intro && <p className="mx-auto mt-4 max-w-xl text-champagne/85">{intro}</p>}
    </section>
  );
}
