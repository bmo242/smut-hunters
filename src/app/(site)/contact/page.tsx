import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { SocialIcons } from "@/components/SocialIcons";
import ContactForm from "@/components/ContactForm";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Smut Hunters: review requests, collaborations and fan mail.",
};

export default async function ContactPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHeader title="Contact" intro="Review requests, collaborations or just want to scream about a book? We'd love to hear from you." />
      <section className="bg-velvet px-5 py-16">
        <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-[1fr_240px]">
          <ContactForm email={settings.email} />
          <aside className="space-y-4 text-champagne/85">
            <h2 className="font-display text-lg text-cream">Find us</h2>
            <p>
              <a href={`mailto:${settings.email}`} className="underline decoration-rose underline-offset-4 hover:text-cream">
                {settings.email}
              </a>
            </p>
            <SocialIcons socials={settings.socials} />
          </aside>
        </div>
      </section>
    </>
  );
}
