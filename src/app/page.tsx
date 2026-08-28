import { ClosingCta } from "@/components/sections/ClosingCta";
import { ExoticBand } from "@/components/sections/ExoticBand";
import { FruitPreview } from "@/components/sections/FruitPreview";
import { GalleryStrip } from "@/components/sections/GalleryStrip";
import { Hero } from "@/components/sections/Hero";
import { OrderSteps } from "@/components/sections/OrderSteps";
import { StatsBand } from "@/components/sections/StatsBand";
import { Ticker } from "@/components/sections/Ticker";
import { ValueGrid } from "@/components/sections/ValueGrid";
import { VALUES } from "@/constants/home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <StatsBand />
      <FruitPreview />
      <ValueGrid
        eyebrow="Why buyers stay"
        heading="Twelve years of buyers who did not need a second supplier."
        body="Nothing here is a promise we cannot keep on a bad week. It is simply how the shop has run since 2014."
        values={VALUES}
      />
      <ExoticBand />
      <OrderSteps />
      <GalleryStrip />
      <ClosingCta />
    </>
  );
}
