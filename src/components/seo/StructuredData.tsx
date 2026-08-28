import { ALL_FRUITS } from "@/constants/fruits";
import { SITE } from "@/constants/site";

/**
 * Schema.org markup describing the shop, so search engines can render the
 * address, hours and contact number without a buyer opening the site.
 */
export function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    "@id": `${SITE.url}/#shop`,
    name: SITE.name,
    description: `Fresh fruit merchants at the Manek Chowk fruit market, ${SITE.city}, trading since ${SITE.foundedYear}.`,
    url: SITE.url,
    telephone: `+${SITE.whatsappNumber}`,
    email: SITE.email,
    foundingDate: "2014-02-13",
    founder: { "@type": "Person", name: SITE.owner },
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      streetAddress: "15–16, Manek Chowk Fruit Market",
      addressLocality: SITE.address.locality,
      addressRegion: SITE.state,
      postalCode: SITE.address.postalCode,
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "05:00",
        closes: "21:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Fruit range",
      itemListElement: ALL_FRUITS.map((fruit) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Product", name: fruit.name },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // The payload is built from our own constants, never from user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
