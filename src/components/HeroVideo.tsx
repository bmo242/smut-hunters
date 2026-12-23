"use client";

import { useEffect, useState } from "react";
import { HERO_VIDEO } from "@/lib/site-config";

type Clip = { src: string; poster: string };

/**
 * Looping background video for the home banner (candles flickering).
 * - Sits on top of the still banner image (.bg-hero), which shows while it loads
 *   and for anyone whose device asks for reduced motion.
 * - Picks the clip whose shape fits the screen (see src/lib/site-config.ts).
 */
export default function HeroVideo() {
  const [clip, setClip] = useState<Clip | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pick = () => {
      if (reduce.matches) return setClip(null);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w < 768) return setClip(HERO_VIDEO.mobile);
      // Wider than 2:1 → the 21:9 clip fits best; otherwise the 16:9 one.
      const next = w / h > 2 ? HERO_VIDEO.wide ?? HERO_VIDEO.standard : HERO_VIDEO.standard ?? HERO_VIDEO.wide;
      setClip((prev) => (prev?.src === next?.src ? prev : next));
    };
    pick();
    reduce.addEventListener("change", pick);
    window.addEventListener("resize", pick);
    return () => {
      reduce.removeEventListener("change", pick);
      window.removeEventListener("resize", pick);
    };
  }, []);

  if (!clip) return null;

  return (
    <div
      aria-hidden
      className={`absolute inset-0 overflow-hidden bg-ink transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
    >
    {/* Anchored to the bottom and only trimmed a little at the sides, so laptops keep
        the candles and the sword; any space above fades into the dark ceiling. */}
    <video
      key={clip.src}
      src={clip.src}
      poster={clip.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onCanPlay={() => setReady(true)}
      onEmptied={() => setReady(false)}
      className="hero-video absolute inset-x-0 bottom-0 h-auto min-h-full md:min-h-[84%] w-full object-cover object-[50%_100%] md:object-[58%_100%]"
    />
    </div>
  );
}
