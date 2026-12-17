export default function TropeTag({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={`inline-block rounded-sm border px-2.5 py-0.5 text-xs tracking-wide ${
        active ? "border-rose bg-rose/25 text-cream" : "border-champagne/30 text-champagne/90"
      }`}
    >
      {children}
    </span>
  );
}
