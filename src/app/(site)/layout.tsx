import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getSettings } from "@/lib/data";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const settings = await getSettings();
  return (
    <>
      <Header socials={settings.socials} />
      <main className="flex-1">{children}</main>
      <Footer socials={settings.socials} />
    </>
  );
}
