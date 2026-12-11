import type { CSSProperties } from "react";

/**
 * ADMIN WHATSAPP NUMBER — replace this one value.
 * Country code + number, digits only (no +, spaces or dashes).
 * Example (UK): "447911123456"
 */
export const WHATSAPP_NUMBER = "441234567890";

export const COPYRIGHT_YEAR = 2026;
export const EMAIL = "hello@maisonandmarrow.com";
export const PHONE_DISPLAY = "+44 (0) 1234 567 890";
export const PHONE_HREF = "tel:+441234567890";

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const ENQUIRY_MESSAGE =
  "Hello Maison & Marrow, we'd love to chat about our wedding.";

/** Sets the stagger index used by the scroll-reveal CSS. */
export const stagger = (i: number) => ({ "--i": i }) as CSSProperties;
