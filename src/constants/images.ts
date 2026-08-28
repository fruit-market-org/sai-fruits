import type { ImageAsset } from "@/types";

/**
 * Every photograph shipped in `public/images`, with its intrinsic size so
 * `next/image` can reserve the box and avoid layout shift.
 *
 * Everything is WebP: fruit portraits cropped to 4:5, exotic lines to a
 * square, and market scenes capped at 1400px on the long edge. `next/image`
 * re-encodes to AVIF/WebP per request on top of that.
 */
export const IMAGES = {
  apple: {
    src: "/images/apple.webp",
    width: 900,
    height: 1125,
    alt: "A polished red apple resting on a wooden counter",
  },
  mango: {
    src: "/images/mango.webp",
    width: 900,
    height: 1125,
    alt: "A ripe blushing mango against a plain backdrop",
  },
  pomegranate: {
    src: "/images/pomegranate.webp",
    width: 900,
    height: 1125,
    alt: "A deep red pomegranate, skin taut and unblemished",
  },
  orange: {
    src: "/images/orange.webp",
    width: 900,
    height: 1125,
    alt: "Oranges halved to show the juice-heavy segments",
  },
  grapes: {
    src: "/images/grapes.webp",
    width: 900,
    height: 1125,
    alt: "Dark seedless grapes still on the vine",
  },
  banana: {
    src: "/images/banana.webp",
    width: 900,
    height: 1125,
    alt: "Hands of ripe bananas stacked for sale",
  },
  papaya: {
    src: "/images/papaya.webp",
    width: 900,
    height: 1125,
    alt: "A papaya split lengthwise, its flesh deep orange",
  },
  watermelon: {
    src: "/images/watermelon.webp",
    width: 900,
    height: 1125,
    alt: "A watermelon cut open to a crisp red heart",
  },
  sweetLime: {
    src: "/images/sweet-lime.webp",
    width: 900,
    height: 1125,
    alt: "Sweet limes stacked in a neat pyramid",
  },
  guava: {
    src: "/images/guava.webp",
    width: 900,
    height: 1125,
    alt: "A pink-fleshed guava cut beside a whole one",
  },
  pineapple: {
    src: "/images/pineapple.webp",
    width: 900,
    height: 1125,
    alt: "A pineapple with its crown intact",
  },
  litchi: {
    src: "/images/litchi.webp",
    width: 900,
    height: 1125,
    alt: "A pair of litchis still joined at the stem",
  },
  dragonFruit: {
    src: "/images/dragon-fruit.webp",
    width: 900,
    height: 900,
    alt: "Dragon fruit halved to show the speckled white flesh",
  },
  kiwi: {
    src: "/images/kiwi.webp",
    width: 900,
    height: 900,
    alt: "A kiwi halved and set in a wooden bowl",
  },
  avocado: {
    src: "/images/avocado.webp",
    width: 900,
    height: 900,
    alt: "Avocados, one of them halved to the stone",
  },
  blueberry: {
    src: "/images/blueberry.webp",
    width: 900,
    height: 900,
    alt: "Blueberries heaped in a white dish",
  },
  strawberry: {
    src: "/images/strawberry.webp",
    width: 900,
    height: 900,
    alt: "Punnets of strawberries lined up at the market",
  },
  passionFruit: {
    src: "/images/passion-fruit.webp",
    width: 900,
    height: 900,
    alt: "Passion fruit halved to the pulp",
  },
  marketStall: {
    src: "/images/market-stall.webp",
    width: 1200,
    height: 1500,
    alt: "A fruit stall stacked high with the day's produce",
  },
  marketCitrus: {
    src: "/images/market-citrus.webp",
    width: 1400,
    height: 931,
    alt: "Citrus and pineapple heaped across a market stall",
  },
  marketGujarat: {
    src: "/images/market-gujarat.webp",
    width: 1400,
    height: 1050,
    alt: "A Gujarati fruit stall under a bright tarpaulin",
  },
  manekChowk: {
    src: "/images/manek-chowk.webp",
    width: 1400,
    height: 933,
    alt: "The fruit and vegetable market at Manek Chowk, Ahmedabad",
  },
  cratesDisplay: {
    src: "/images/crates-display.webp",
    width: 1182,
    height: 1400,
    alt: "Bananas and citrus arranged in wooden crates",
  },
  orangeCrate: {
    src: "/images/orange-crate.webp",
    width: 1400,
    height: 933,
    alt: "A crate filled to the brim with oranges",
  },
  mangoTray: {
    src: "/images/mango-tray.webp",
    width: 1400,
    height: 931,
    alt: "A tray of mangoes graded and laid out for buyers",
  },
  applesOrchard: {
    src: "/images/apples-orchard.webp",
    width: 1400,
    height: 933,
    alt: "Red apples on the branch after rain",
  },
  citrusSlices: {
    src: "/images/citrus-slices.webp",
    width: 1400,
    height: 922,
    alt: "Citrus slices laid out in a bright grid",
  },
  pomegranateOpen: {
    src: "/images/pomegranate-open.webp",
    width: 1046,
    height: 1400,
    alt: "Pomegranates broken open to the arils",
  },
  bananaVendors: {
    src: "/images/banana-vendors.webp",
    width: 1400,
    height: 1050,
    alt: "Vendors behind their stacked bunches of bananas",
  },
} as const satisfies Record<string, ImageAsset>;
