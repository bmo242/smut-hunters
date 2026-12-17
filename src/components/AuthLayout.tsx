import Image from "next/image";

export default function AuthLayout({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-page-header relative flex min-h-[80vh] items-center justify-center overflow-hidden px-5 py-16">
      <Image
        src="/images/rose-corner.webp"
        alt=""
        width={420}
        height={420}
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-24 hidden w-[320px] rotate-[20deg] opacity-70 md:block"
      />
      <div className="relative w-full max-w-md rounded-sm border border-champagne/20 bg-ink/80 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur sm:p-10">
        <div className="mb-8 text-center">
          <span className="divider mb-3" aria-hidden />
          <h1 className="font-display text-3xl text-cream">{title}</h1>
          <p className="mt-2 text-sm text-champagne/80">{intro}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
