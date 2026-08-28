/**
 * Canonical company identity and contact points.
 * Every page reads from here — nothing about the business is hard-coded in a
 * component.
 */
export const SITE = {
  name: "Sai Fruits",
  /** Rendered as two stacked lines in the wordmark. */
  wordmark: { top: "SAI", bottom: "FRUITS" },
  tagline: "Fresh fruit merchants at Manek Chowk",
  /** The three words that ring the brand mark. */
  creed: ["Freshness", "Quality", "Nature"],
  owner: "Manish Bhai",
  partner: "Pawan",
  foundedOn: "13 February 2014",
  foundedYear: "2014",
  yearsServing: "12",
  buyersServed: "80–100",
  city: "Ahmedabad",
  state: "Gujarat",
  address: {
    /** Stacked form, used in cards. */
    lines: ["15–16, Manek Chowk Fruit Market,", "Danapith, Ahmedabad – 380001"],
    /** One line, used in the footer. */
    single: "15–16, Manek Chowk Fruit Market, Danapith, Ahmedabad – 380001",
    /** One line including the state, used on the Contact page and in schema. */
    full: "15–16, Manek Chowk Fruit Market, Danapith, Ahmedabad – 380001, Gujarat",
    postalCode: "380001",
    locality: "Danapith",
  },
  /** Opens Google Maps directions to the market. */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Manek+Chowk+Fruit+Market%2C+Danapith%2C+Ahmedabad+380001",
  email: "pawanbajarangi45@gmail.com",
  /** International format, digits only — used to build the wa.me link. */
  whatsappNumber: "919510754994",
  whatsappDisplay: "+91 95107 54994",
  whatsappPrefill: "Hello Sai Fruits, I would like to enquire about ",
  marketHours: "Monday to Sunday, 5:00 am – 9:00 pm",
  marketHoursShort: "Open 7 days · 5 am – 9 pm",
  copyrightYear: "2026",
  photoCredit:
    "Fruit and market photographs courtesy Wikimedia Commons contributors, used under CC BY-SA.",
  url: "https://www.saifruits.in",
} as const;
