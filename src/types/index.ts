import type { Route } from "next";

/** An image in `public/images`, with intrinsic size so `next/image` can reserve space. */
export interface ImageAsset {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

/** An entry in the primary or footer navigation. */
export interface NavItem {
  readonly label: string;
  readonly href: Route;
}

/** A headline figure in the stat band. */
export interface Stat {
  readonly value: string;
  readonly unit?: string;
  readonly label: string;
}

/** One fruit in the catalogue. */
export interface Fruit {
  readonly slug: string;
  readonly name: string;
  /** Regional name buyers use at the market, when it differs. */
  readonly localName?: string;
  /** Months the line is at its best. */
  readonly season: string;
  readonly note: string;
  readonly varieties: readonly string[];
  readonly image: ImageAsset;
}

/** A reason-to-buy card. */
export interface Value {
  readonly title: string;
  readonly body: string;
}

/** A numbered step in the ordering flow. */
export interface Step {
  readonly title: string;
  readonly body: string;
}

/** A dated milestone on the About page. */
export interface Milestone {
  readonly year: string;
  readonly title: string;
  readonly body: string;
}

/** A photograph in the gallery, with the grid span it should take. */
export interface GalleryItem {
  readonly caption: string;
  readonly image: ImageAsset;
  /** `tall` and `wide` items break the rhythm of the masonry. */
  readonly span?: "tall" | "wide";
}

/** A labelled block of contact information. */
export interface ContactDetail {
  readonly label: string;
  readonly lines: readonly string[];
  readonly href?: string;
  /** Set when the link leaves the site. */
  readonly external?: boolean;
}
