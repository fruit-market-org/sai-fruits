import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { People } from "@/components/sections/People";
import { StoryPanel } from "@/components/sections/StoryPanel";
import { Timeline } from "@/components/sections/Timeline";
import { ValueGrid } from "@/components/sections/ValueGrid";
import { PageHero } from "@/components/ui/PageHero";
import { ABOUT_HERO, PRINCIPLES } from "@/constants/about";
import { IMAGES } from "@/constants/images";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "About",
  description: `${SITE.name} has traded from the Manek Chowk fruit market in ${SITE.city} since ${SITE.foundedOn}. Run by ${SITE.owner}, with ${SITE.partner} on enquiries.`,
};

const HERO_STRIP = [
  IMAGES.marketGujarat,
  IMAGES.mangoTray,
  IMAGES.cratesDisplay,
  IMAGES.pomegranateOpen,
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={ABOUT_HERO.eyebrow}
        heading={ABOUT_HERO.heading}
        body={ABOUT_HERO.body}
        strip={HERO_STRIP}
      />
      <StoryPanel />
      <Timeline />
      <ValueGrid
        eyebrow="How we work"
        heading="Four rules the shop has never bent."
        body="They cost us business now and again. They are also the reason most of our buyers have never gone looking for a second supplier."
        values={PRINCIPLES}
      />
      <People />
      <ClosingCta />
    </>
  );
}
