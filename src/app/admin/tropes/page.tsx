import TermRow from "@/components/admin/TermRow";
import { Card, PageTitle } from "@/components/admin/ui";
import { termCounts } from "@/lib/admin-data";

export default async function TropesPage() {
  const { genres, tropes } = await termCounts();
  const section = (kind: "trope" | "genre", title: string, items: { name: string; count: number }[]) => (
    <Card>
      <h2 className="mb-2 font-display text-lg text-cream">
        {title} <span className="text-sm text-champagne/60">({items.length})</span>
      </h2>
      <ul className="divide-y divide-champagne/10">
        {items.map((t) => (
          <TermRow key={t.name} kind={kind} name={t.name} count={t.count} others={items.map((i) => i.name).filter((n) => n !== t.name)} />
        ))}
        {!items.length && <li className="py-3 text-champagne/70">None yet. Add them while editing a review.</li>}
      </ul>
    </Card>
  );
  return (
    <>
      <PageTitle
        title="Tropes & Genres"
        intro="These power the filters on the Reviews page. Fix typos, rename, or merge duplicates (e.g. “Enemies-to-Lovers” into “Enemies to Lovers”), and every review updates."
      />
      <div className="grid gap-6 xl:grid-cols-2">
        {section("trope", "Tropes", tropes)}
        {section("genre", "Genres", genres)}
      </div>
    </>
  );
}
