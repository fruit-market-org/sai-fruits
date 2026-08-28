import { Fraunces, Manrope } from "next/font/google";

/**
 * Display face — headings, the wordmark and stat numerals.
 *
 * Fraunces is a variable "old-style with a wink" serif. The soft/wonk axes are
 * left at their defaults; the warmth comes from the weight range alone.
 */
export const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  variable: "--font-display-face",
  display: "swap",
});

/** Body and UI face. */
export const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body-face",
  display: "swap",
});

export const FONT_VARIABLES = [fraunces.variable, manrope.variable].join(" ");
