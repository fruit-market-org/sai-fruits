import type { Metadata } from "next";
import { ContactPanel } from "@/components/sections/ContactPanel";
import { VisitPanel } from "@/components/sections/VisitPanel";
import { PageHero } from "@/components/ui/PageHero";
import { CONTACT_HERO } from "@/constants/contact";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Reach ${SITE.name} on WhatsApp at ${SITE.whatsappDisplay}, or visit shops 15–16 at the Manek Chowk fruit market, Danapith, ${SITE.city}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={CONTACT_HERO.eyebrow}
        heading={CONTACT_HERO.heading}
        body={CONTACT_HERO.body}
      />
      <ContactPanel />
      <VisitPanel />
    </>
  );
}
