import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://eevifqutdxkqgjtccwor.supabase.co";

const nextConfig: NextConfig = {
  images: {
    // Covers and images uploaded in /admin live in Supabase Storage.
    remotePatterns: [new URL(`${supabaseUrl}/storage/v1/object/public/**`)],
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
