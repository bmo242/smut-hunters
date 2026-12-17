/**
 * Small site-wide switches that live in code (not in the admin).
 */

/**
 * Background videos for the home banner, in /public/videos/.
 * The site picks the one whose shape best fits the visitor's screen:
 * - wide:     21:9, for wide monitors (screen wider than 2:1)
 * - standard: 16:9, for laptops and most desktop screens
 * - mobile:   phones (null = phones show the still image, which loads faster)
 * Set any of them to null to fall back to the next one / the still image.
 */
export const HERO_VIDEO: {
  wide: { src: string; poster: string } | null;
  standard: { src: string; poster: string } | null;
  mobile: { src: string; poster: string } | null;
} = {
  wide: { src: "/videos/hero-desktop.mp4", poster: "/videos/hero-desktop-poster.webp" },
  standard: { src: "/videos/hero-16x9.mp4", poster: "/videos/hero-16x9-poster.webp" },
  mobile: null,
};
