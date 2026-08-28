import { SITE } from "@/constants/site";

/**
 * Builds a `wa.me` deep link with the enquiry already typed, so a buyer only
 * has to add what they need before hitting send.
 */
export function buildWhatsAppLink(message: string = SITE.whatsappPrefill): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** The default enquiry link used across the site. */
export const WHATSAPP_LINK = buildWhatsAppLink();
