import { SITE } from "@/constants/site";
import type { ContactDetail } from "@/types";

export const CONTACT_HERO = {
  eyebrow: "Contact",
  heading: "One message and we will get you a rate.",
  body: `WhatsApp is the fastest way to reach us — ${SITE.partner} handles enquiries and usually replies the same day. Rates, sizes and arrival positions all move quickly, so we would rather talk than publish a list that is stale by lunch.`,
} as const;

/** The primary panel: everything points at WhatsApp. */
export const WHATSAPP_PANEL = {
  eyebrow: "The quickest way in",
  heading: "Message us on WhatsApp",
  body: "Send the fruit, the grade and the quantity. If you are not sure of the grade, send a photo of what you bought last — that tells us more than a description will.",
  cta: "Open WhatsApp",
  note: "Opens a chat with the enquiry already typed.",
  prompts: [
    "“What is Kesar running at this week?”",
    "“Need 40 crates of Bhagwa anar, 250g count.”",
    "“Can you get kiwi and blueberry for Friday?”",
  ],
} as const;

/** Structured rows shown beside the WhatsApp panel. */
export const CONTACT_DETAILS: readonly ContactDetail[] = [
  {
    label: "Shop",
    lines: [...SITE.address.lines],
    href: SITE.mapsUrl,
    external: true,
  },
  {
    label: "WhatsApp",
    lines: [SITE.whatsappDisplay],
  },
  {
    label: "Email",
    lines: [SITE.email],
    href: `mailto:${SITE.email}`,
  },
  {
    label: "Hours",
    lines: [SITE.marketHours],
  },
  {
    label: "Owner",
    lines: [SITE.owner],
  },
  {
    label: "Enquiries",
    lines: [SITE.partner],
  },
];

/** Practical notes for a buyer coming to the market for the first time. */
export const VISITING = {
  eyebrow: "Finding us",
  heading: "Shops 15 and 16, inside the fruit market.",
  body: "Manek Chowk sits in the middle of the old city at Danapith. Come in from the fruit market gate and we are on the left-hand row, two shopfronts run together. Mornings are busiest — that is when the arrivals are broken down and the best of the day is still on the floor.",
  cta: "Open in Google Maps",
} as const;
