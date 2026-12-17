import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
// Fonts are self-hosted from npm (no Google Fonts request at runtime).
import "@fontsource/cinzel-decorative/latin-400.css";
import "@fontsource/cinzel-decorative/latin-700.css";
import "@fontsource/lora/latin-400.css";
import "@fontsource/lora/latin-400-italic.css";
import "@fontsource/lora/latin-600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Smut Hunters | Book Reviews, Spicy Reads, Romance Obsession",
    template: "%s | Smut Hunters",
  },
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  description:
    "Two romance addicts on the hunt for the hottest, darkest and most addictive reads. Honest reviews, spice ratings and trope breakdowns.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
