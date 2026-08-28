import { IMAGES } from "@/constants/images";
import type { Fruit } from "@/types";

/**
 * The everyday counter — the lines that move in volume through Manek Chowk
 * week after week. Seasons are the Gujarat market window, not the growing
 * calendar: they say when a buyer can expect the fruit on our floor.
 */
export const EVERYDAY_FRUITS: readonly Fruit[] = [
  {
    slug: "apple",
    name: "Apple",
    localName: "Seb",
    season: "August – March, cold-store the rest of the year",
    note: "Hill fruit from Himachal and Kashmir through the season, with Washington and Iranian lots filling the summer gap. Counted and tray-packed so nothing arrives bruised.",
    varieties: ["Royal Delicious", "Kashmiri Delicious", "Fuji", "Green Apple"],
    image: IMAGES.apple,
  },
  {
    slug: "mango",
    name: "Mango",
    localName: "Keri",
    season: "March – July",
    note: "The season the whole market waits for. Kesar out of Gir and Talala, Alphonso off the Konkan coast, and Badam and Langra for buyers who want volume at a working price.",
    varieties: ["Kesar", "Alphonso (Hapus)", "Badam", "Langra", "Rajapuri"],
    image: IMAGES.mango,
  },
  {
    slug: "pomegranate",
    name: "Pomegranate",
    localName: "Anar",
    season: "August – February",
    note: "Bhagwa from Nashik and Solapur, graded by count rather than by the crate, so a buyer knows exactly what size is going into the box.",
    varieties: ["Bhagwa", "Ganesh", "Arakta"],
    image: IMAGES.pomegranate,
  },
  {
    slug: "orange",
    name: "Orange",
    localName: "Santra",
    season: "November – March",
    note: "Nagpur santra at its sweetest through winter, Kinnow from Punjab either side of it, and imported navels when the domestic window closes.",
    varieties: ["Nagpur Santra", "Kinnow", "Imported Navel"],
    image: IMAGES.orange,
  },
  {
    slug: "grapes",
    name: "Grapes",
    localName: "Draksh",
    season: "January – April",
    note: "Nashik table grapes, cut and packed the same day they reach us. Black Jumbo and Sonaka for the sweet end, Thompson seedless for steady daily sale.",
    varieties: ["Thompson Seedless", "Sonaka", "Black Jumbo", "Sharad Seedless"],
    image: IMAGES.grapes,
  },
  {
    slug: "banana",
    name: "Banana",
    localName: "Kela",
    season: "All year",
    note: "The one line that never goes quiet. Robusta and Grand Naine by the bunch, ripened in our own chamber so it reaches the counter at the stage the buyer asked for.",
    varieties: ["Robusta", "Grand Naine", "Elaichi (Yelakki)"],
    image: IMAGES.banana,
  },
  {
    slug: "papaya",
    name: "Papaya",
    localName: "Papaiya",
    season: "All year, best October – March",
    note: "Red Lady and Taiwan lots picked at colour-break so they hold the journey and ripen on the shelf instead of in the crate.",
    varieties: ["Red Lady", "Taiwan 786"],
    image: IMAGES.papaya,
  },
  {
    slug: "watermelon",
    name: "Watermelon",
    localName: "Tarbuch",
    season: "March – June",
    note: "Summer's biggest mover. Kiran and Sugar Baby by the tonne, tapped and checked at the truck before a single one comes off.",
    varieties: ["Kiran", "Sugar Baby", "Namdhari"],
    image: IMAGES.watermelon,
  },
  {
    slug: "sweet-lime",
    name: "Sweet Lime",
    localName: "Mosambi",
    season: "August – March",
    note: "Juice-grade mosambi out of Maharashtra, sized for the stalls and the juice counters that buy from us every morning.",
    varieties: ["Mosambi", "Sathgudi"],
    image: IMAGES.sweetLime,
  },
  {
    slug: "guava",
    name: "Guava",
    localName: "Jamfal",
    season: "November – February",
    note: "Allahabad Safeda for the crisp white eaters, and pink-flesh Lalit when a buyer wants something that shows well on the counter.",
    varieties: ["Allahabad Safeda", "Lalit", "L-49"],
    image: IMAGES.guava,
  },
  {
    slug: "pineapple",
    name: "Pineapple",
    localName: "Ananas",
    season: "All year, peak June – September",
    note: "Queen and Kew from Kerala and the north-east, sent with the crown on so shelf life carries through the week.",
    varieties: ["Queen", "Kew", "MD-2"],
    image: IMAGES.pineapple,
  },
  {
    slug: "litchi",
    name: "Litchi",
    localName: "Lichi",
    season: "May – June",
    note: "A short, sharp season out of Muzaffarpur. We book against the crop and move it fast, because litchi does not forgive a slow week.",
    varieties: ["Shahi", "China"],
    image: IMAGES.litchi,
  },
];

/**
 * The exotic counter — imported and speciality lines, brought in against a
 * booking rather than stocked deep, so a buyer always gets fresh arrival.
 */
export const EXOTIC_FRUITS: readonly Fruit[] = [
  {
    slug: "dragon-fruit",
    name: "Dragon Fruit",
    localName: "Kamalam",
    season: "June – October domestic, imported off-season",
    note: "Red-skin white flesh from Gujarat and Maharashtra farms in season, Vietnamese lots the rest of the year.",
    varieties: ["White flesh", "Red flesh", "Yellow"],
    image: IMAGES.dragonFruit,
  },
  {
    slug: "kiwi",
    name: "Kiwi",
    season: "All year",
    note: "Zespri green and gold out of New Zealand, Iranian and Chilean lots when the southern season turns. Sold by tray count.",
    varieties: ["Green (Hayward)", "SunGold"],
    image: IMAGES.kiwi,
  },
  {
    slug: "avocado",
    name: "Avocado",
    season: "All year",
    note: "Hass from Kenya, Peru and Tanzania, held back until it is a day or two off eating so the buyer isn't guessing.",
    varieties: ["Hass", "Fuerte"],
    image: IMAGES.avocado,
  },
  {
    slug: "blueberry",
    name: "Blueberry",
    season: "November – March",
    note: "Punnet-packed and cold-chained the whole way. Ordered to arrival, never held on the floor.",
    varieties: ["Peruvian", "South African"],
    image: IMAGES.blueberry,
  },
  {
    slug: "strawberry",
    name: "Strawberry",
    season: "December – March",
    note: "Mahabaleshwar's winter crop, in punnets, moving from the farm to our floor overnight.",
    varieties: ["Winter Dawn", "Sweet Charlie", "Camarosa"],
    image: IMAGES.strawberry,
  },
  {
    slug: "passion-fruit",
    name: "Passion Fruit",
    season: "August – December",
    note: "Purple and yellow from the Nilgiris and the north-east, for juice bars and hotel kitchens that order it by the kilo.",
    varieties: ["Purple", "Yellow"],
    image: IMAGES.passionFruit,
  },
];

/** Everything in the catalogue, in one list. */
export const ALL_FRUITS: readonly Fruit[] = [...EVERYDAY_FRUITS, ...EXOTIC_FRUITS];

/** The six lines shown on the home page, before the buyer reaches the catalogue. */
export const FEATURED_FRUIT_SLUGS: readonly string[] = [
  "mango",
  "apple",
  "pomegranate",
  "grapes",
  "orange",
  "dragon-fruit",
];

export const FEATURED_FRUITS: readonly Fruit[] = FEATURED_FRUIT_SLUGS.flatMap(
  (slug) => ALL_FRUITS.filter((fruit) => fruit.slug === slug),
);
