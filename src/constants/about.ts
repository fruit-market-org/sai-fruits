import { IMAGES } from "@/constants/images";
import { SITE } from "@/constants/site";
import type { Milestone, Value } from "@/types";

export const ABOUT_HERO = {
  eyebrow: "About us",
  heading: "A stall at Manek Chowk, and twelve years of getting it right.",
  body: `${SITE.name} opened on ${SITE.foundedOn} in the fruit market at Manek Chowk. It is still the same family, the same two shop numbers, and the same way of working: buy well, grade honestly, and move it before it ages.`,
} as const;

export const STORY = {
  eyebrow: "Our story",
  heading: "Started small, on purpose.",
  paragraphs: [
    `${SITE.owner} took shops 15 and 16 in the Manek Chowk fruit market in February 2014 with a single line and a short list of buyers. The plan was never to be the biggest trader on the floor — it was to be the one a retailer could ring at six in the morning and trust the answer.`,
    "That reputation was built one crate at a time. Buyers who started with a box of apples now take mango through the whole Kesar season. Juice counters that came for mosambi stayed for kiwi and passion fruit. Nearly every account we hold came from someone on the floor pointing at our shop.",
    `Today ${SITE.partner} handles the enquiries and the day's rates, ${SITE.owner} still buys the arrivals himself, and between eighty and a hundred buyers work with us across the year.`,
  ],
  image: IMAGES.manekChowk,
  caption: "The fruit and vegetable market at Manek Chowk, Danapith",
} as const;

export const MILESTONES: readonly Milestone[] = [
  {
    year: "2014",
    title: "Shops 15 and 16 open",
    body: `${SITE.name} starts trading at Manek Chowk on ${SITE.foundedOn}, working a handful of retail counters in Danapith and the old city.`,
  },
  {
    year: "2016",
    title: "The mango season doubles",
    body: "Direct booking with Gir and Talala growers turns Kesar from a line we bought into a line we could promise, and the season becomes the year's anchor.",
  },
  {
    year: "2019",
    title: "Ripening moves in-house",
    body: "Our own chamber means banana and papaya leave the shop at the stage a buyer asked for, instead of the stage the truck happened to deliver.",
  },
  {
    year: "2022",
    title: "The exotic counter opens",
    body: "Kiwi, avocado, dragon fruit and berries added on a booking model, for hotels and juice bars whose customers had started asking.",
  },
  {
    year: "Today",
    title: "Eighty to a hundred buyers",
    body: "Eighteen-odd lines across the year, open seven days, and still run by the two people whose names are over the door.",
  },
];

export const PRINCIPLES: readonly Value[] = [
  {
    title: "Buy it ourselves",
    body: `${SITE.owner} is at the arrivals himself. Nobody grades our fruit on our behalf, which is why we can tell you where a lot came from and how it was handled.`,
  },
  {
    title: "Say the hard thing",
    body: "If the anar is weak this week or the mango is a fortnight off its best, you hear that before you hear the price. A bad crate costs us more than a lost sale.",
  },
  {
    title: "Keep it moving",
    body: "Fruit is a business run on hours, not days. We would rather clear a line at a fair rate than hold it for a better one and hand you tired fruit.",
  },
  {
    title: "Answer the phone",
    body: "Small buyer or standing account, the reply comes the same day. Most of what we have was built by being reachable when it mattered.",
  },
];

export const PEOPLE = {
  eyebrow: "Who you will deal with",
  heading: "Two people, both on the floor.",
  members: [
    {
      name: SITE.owner,
      role: "Owner",
      body: "Opened the shop in 2014 and still buys every arrival. If you want to talk grades, sizes or where a lot was grown, this is the conversation.",
      initial: "M",
    },
    {
      name: SITE.partner,
      role: "Partner · enquiries",
      body: "Handles the day's rates, bookings and everything that comes in over WhatsApp. Usually the first reply you will get.",
      initial: "P",
    },
  ],
} as const;
