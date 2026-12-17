export default function SectionHeading({
  title,
  intro,
  as: Tag = "h2",
}: {
  title: string;
  intro?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mb-10 text-center">
      <span className="divider mb-3" aria-hidden />
      <Tag className="font-display text-3xl text-cream md:text-4xl">{title}</Tag>
      {intro && <p className="mx-auto mt-3 max-w-xl text-champagne/80">{intro}</p>}
    </div>
  );
}
