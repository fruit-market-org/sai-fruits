import { IMAGES } from "@/constants/images";
import type { GalleryItem } from "@/types";

export const GALLERY_HERO = {
  eyebrow: "Gallery",
  heading: "The floor, the crates and the fruit.",
  body: "Arrivals, grading and the counter at Manek Chowk — plus the lines we are known for, photographed close enough to judge.",
} as const;

/**
 * The masonry. `span` breaks the four-column rhythm: `wide` takes two columns,
 * `tall` takes two rows. Order matters — it is what the grid flows into.
 */
export const GALLERY_ITEMS: readonly GalleryItem[] = [
  { caption: "Mangoes graded and trayed for the morning's buyers", image: IMAGES.mangoTray, span: "wide" },
  { caption: "Anar broken open to check the arils", image: IMAGES.pomegranateOpen, span: "tall" },
  { caption: "Santra by the crate through the winter window", image: IMAGES.orangeCrate },
  { caption: "The counter at first light", image: IMAGES.marketGujarat },
  { caption: "Citrus and pineapple, stacked and sorted", image: IMAGES.marketCitrus, span: "wide" },
  { caption: "Banana bunches, brought down from the ripening chamber", image: IMAGES.bananaVendors },
  { caption: "Apples off the hill crop, still wet from the rain", image: IMAGES.applesOrchard },
  { caption: "Crates set out for the day's trade", image: IMAGES.cratesDisplay, span: "tall" },
  { caption: "Cut citrus — how a buyer checks a lot", image: IMAGES.citrusSlices, span: "wide" },
  { caption: "The market at Manek Chowk, Danapith", image: IMAGES.manekChowk },
  { caption: "Strawberry punnets, straight off the cold chain", image: IMAGES.strawberry },
  { caption: "Dragon fruit, halved to show the flesh", image: IMAGES.dragonFruit },
  { caption: "Guava, cut for a buyer's sample", image: IMAGES.guava },
  { caption: "Watermelon through the summer rush", image: IMAGES.watermelon },
  { caption: "Mosambi stacked for the juice counters", image: IMAGES.sweetLime },
  { caption: "Papaya at colour-break, ready to travel", image: IMAGES.papaya },
];
