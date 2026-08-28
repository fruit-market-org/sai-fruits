import { SITE } from "@/constants/site";

export const FRUITS_HERO = {
  eyebrow: "Our fruits",
  heading: "Eighteen lines, and the honest word on each.",
  body: "What follows is what actually moves through our shop across the year — the season we can promise it in, the varieties we buy, and what makes a lot worth taking. Rates change daily, so ask.",
} as const;

export const EVERYDAY_SECTION = {
  eyebrow: "The everyday counter",
  heading: "The lines that move every week.",
  body: "Apple, mango, anar, santra and grapes are the backbone of the shop, with banana, papaya, mosambi and the rest running alongside them through the year.",
} as const;

export const EXOTIC_SECTION = {
  eyebrow: "The exotic counter",
  heading: "Brought in against your booking.",
  body: "These do not sit on our floor waiting for a buyer. Tell us the week you need them and they arrive fresh, cold-chained and counted.",
} as const;

/** The band under the catalogue, for anything not listed. */
export const REQUEST_BAND = {
  eyebrow: "Not on the list?",
  heading: "Ask anyway.",
  body: `Twelve years on the floor means we know who has what. If a line is not ours, it is usually two shops away — and we will tell you that rather than sell you a substitute. Message ${SITE.partner} and find out.`,
  cta: "Ask about a line",
} as const;

/** Legend explaining how to read a fruit card. */
export const CARD_LEGEND: readonly string[] = [
  "Season is the market window in Ahmedabad, not the growing calendar",
  "Varieties are what we actually buy, not everything that exists",
  "Rates move daily — ask on WhatsApp for the day's price",
];
