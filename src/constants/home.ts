import { IMAGES } from "@/constants/images";
import { SITE } from "@/constants/site";
import type { Stat, Step, Value } from "@/types";

/** The opening panel. */
export const HERO = {
  eyebrow: `Manek Chowk · ${SITE.city} · since ${SITE.foundedYear}`,
  heading: "The fruit your customers come back for.",
  body: "Sai Fruits has traded from the Manek Chowk fruit market since 2014. Apples, mangoes, anar, oranges and grapes by the crate — plus a full exotic counter — sorted by hand and sent out the morning they arrive.",
  primaryCta: "Enquire on WhatsApp",
  secondaryCta: "See what we stock",
  /** The arch-cropped photograph beside the copy. */
  portrait: IMAGES.marketStall,
  /** Circular cut-outs that float over the arch. */
  orbs: [IMAGES.mango, IMAGES.pomegranate, IMAGES.grapes],
  /** Repeats around the seal that turns over the arch. */
  sealText: `Fresh daily · Manek Chowk · Est. ${SITE.foundedYear} · `,
} as const;

/** Fruit names scrolling through the band under the hero. */
export const TICKER_WORDS: readonly string[] = [
  "Kesar Mango",
  "Bhagwa Anar",
  "Nagpur Santra",
  "Nashik Grapes",
  "Kashmiri Apple",
  "Robusta Banana",
  "Red Lady Papaya",
  "Allahabad Guava",
  "Dragon Fruit",
  "Zespri Kiwi",
  "Mahabaleshwar Strawberry",
  "Hass Avocado",
];

/** The figures band. */
export const STATS: readonly Stat[] = [
  { value: SITE.yearsServing, unit: "yrs", label: "Trading at Manek Chowk" },
  { value: SITE.buyersServed, label: "Regular buyers on our books" },
  { value: "18", unit: "+", label: "Lines on the counter" },
  { value: "7", unit: "days", label: "Open through the week" },
];

/** "Why buyers stay" cards. */
export const VALUES: readonly Value[] = [
  {
    title: "Graded before it is offered",
    body: "Every lot is opened, sorted and counted on our floor. What does not make the grade never reaches a buyer's crate, and we would rather tell you a line is off than sell you a weak one.",
  },
  {
    title: "One price, said once",
    body: "You get the rate for the day and the reason behind it. No quiet mark-up between the quote and the loading, and nothing on the bill you did not agree to.",
  },
  {
    title: "Loaded the morning it lands",
    body: "Arrivals are broken down and moved the same day. Fruit sitting on a market floor is fruit losing money, and that is as true for us as it is for you.",
  },
  {
    title: "The exotic counter, on order",
    body: "Kiwi, avocado, blueberry, dragon fruit and passion fruit come in against your booking, not off a shelf. Tell us the week and we will have it waiting.",
  },
];

/** How an order actually happens. */
export const STEPS: readonly Step[] = [
  {
    title: "Send the list",
    body: "Message us on WhatsApp with the fruit, the grade and roughly how much you need. A photo of last week's crate works as well as a typed list.",
  },
  {
    title: "We quote the day's rate",
    body: "You get the arrival position, the sizes available and the rate, usually within the hour. If a line is not worth buying that week, we will tell you.",
  },
  {
    title: "Confirm and collect",
    body: "Say yes and we pack it. Pick it up from the market, or hand us your transporter's details and we will load it for you.",
  },
];

/** The deep-green band that sells the exotic range. */
export const EXOTIC_BAND = {
  eyebrow: "The exotic counter",
  heading: "For the buyer whose customers have started asking.",
  body: "Hotels, juice bars and the better retail counters want fruit that was on nobody's list ten years ago. We bring it in to order — cold-chained, punnet-packed and priced honestly — so you can say yes without carrying the risk of stock you may not move.",
  cta: "Ask about exotic lines",
  points: [
    "Booked to arrival, never held long on the floor",
    "Punnet and tray counts confirmed before you pay",
    "Kiwi, avocado, berries, dragon fruit, passion fruit",
  ],
} as const;

/** The gallery teaser above the closing call to action. */
export const GALLERY_STRIP = {
  eyebrow: "From the market floor",
  heading: "A morning at Manek Chowk.",
  cta: "See the gallery",
  images: [
    IMAGES.mangoTray,
    IMAGES.orangeCrate,
    IMAGES.cratesDisplay,
    IMAGES.marketCitrus,
  ],
} as const;

/** The closing call to action, reused at the foot of every page. */
export const CLOSING_CTA = {
  eyebrow: "Ready when you are",
  heading: "Tell us what you need this week.",
  body: `One message is enough to start. ${SITE.partner} handles enquiries and usually replies the same day.`,
  primaryCta: "Message us on WhatsApp",
  secondaryCta: "Find the shop",
} as const;
