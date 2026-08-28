import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FruitCatalogue } from "@/components/sections/FruitCatalogue";
import { RequestBand } from "@/components/sections/RequestBand";
import { PageHero } from "@/components/ui/PageHero";
import { EVERYDAY_FRUITS, EXOTIC_FRUITS } from "@/constants/fruits";
import {
  EVERYDAY_SECTION,
  EXOTIC_SECTION,
  FRUITS_HERO,
} from "@/constants/fruits-page";
import { IMAGES } from "@/constants/images";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Our Fruits",
  description: `Apple, mango, anar, santra, grapes and fourteen more lines supplied by ${SITE.name} at Manek Chowk, ${SITE.city} — plus an exotic counter brought in to order.`,
};

const HERO_STRIP = [IMAGES.mango, IMAGES.pomegranate, IMAGES.orange, IMAGES.grapes];

export default function FruitsPage() {
  return (
    <>
      <PageHero
        eyebrow={FRUITS_HERO.eyebrow}
        heading={FRUITS_HERO.heading}
        body={FRUITS_HERO.body}
        strip={HERO_STRIP}
      />
      <FruitCatalogue
        eyebrow={EVERYDAY_SECTION.eyebrow}
        heading={EVERYDAY_SECTION.heading}
        body={EVERYDAY_SECTION.body}
        fruits={EVERYDAY_FRUITS}
      />
      <FruitCatalogue
        eyebrow={EXOTIC_SECTION.eyebrow}
        heading={EXOTIC_SECTION.heading}
        body={EXOTIC_SECTION.body}
        fruits={EXOTIC_FRUITS}
        shape="round"
        tone="alt"
      />
      <RequestBand />
      <ClosingCta />
    </>
  );
}
