"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_VIDEO } from "@/lib/site-config";

/**
 * Looping background video for the home banner (candles flickering).
 * - Sits on top of the still banner image (.bg-hero), which shows while it loads
 *   and for anyone whose device asks for reduced motion.
 * - Desktop and phone each get their own crop.
 * Which files to play is set in src/lib/site-config.ts (HERO_VIDEO).
 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 767px)");
    const pick = () => {
      if (reduce.matches) return setSrc(null);
      setSrc(mobile.matches ? HERO_VIDEO.mobile : HERO_VIDEO.desktop);
    };
    pick();
    reduce.addEventListener("change", pick);
    mobile.addEventListener("change", pick);
    return () => {
      reduce.removeEventListener("change", pick);
      mobile.removeEventListener("change", pick);
    };
  }, []);

  if (!src) return null;

  return (
    <video
      ref={ref}
      key={src}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={src === HERO_VIDEO.desktop ? "/videos/hero-desktop-poster.webp" : undefined}
      aria-hidden
      onCanPlay={() => setReady(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
    />
  );
}
