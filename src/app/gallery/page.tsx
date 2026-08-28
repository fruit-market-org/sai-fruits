import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { PageHero } from "@/components/ui/PageHero";
import { GALLERY_HERO } from "@/constants/gallery";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photographs from the ${SITE.name} floor at Manek Chowk — arrivals, grading and the lines we are known for.`,
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow={GALLERY_HERO.eyebrow}
        heading={GALLERY_HERO.heading}
        body={GALLERY_HERO.body}
      />
      <GalleryGrid />
      <ClosingCta />
    </>
  );
}
