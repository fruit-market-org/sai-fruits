import type { NavItem } from "@/types";

/** Primary navigation, mirrored in the footer and the sitemap. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Fruits", href: "/fruits" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
