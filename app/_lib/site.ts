import type { CSSProperties } from "react";

/**
 * ADMIN WHATSAPP NUMBER — replace this one value.
 * Country code + number, digits only (no +, spaces or dashes).
 * Example (UK): "447911123456"
 */
export const WHATSAPP_NUMBER = "919390333310";

export const SITE_NAME = "Yash3Events";
export const ADDRESS = {
  street: "Kothapalem S.No_107, P Kothapalem, Madhuravada",
  city: "Visakhapatnam",
  region: "Andhra Pradesh",
  postalCode: "530048",
  country: "IN",
};
export const FULL_ADDRESS = `${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.postalCode}`;
export const INSTAGRAM_URL = "https://www.instagram.com/yash3events.official";

export const COPYRIGHT_YEAR = 2026;
export const EMAIL = "yash3events@gmail.com";
export const PHONE_NUMBERS = [
  { display: "9390333310", href: "tel:+919390333310" },
  { display: "9395333310", href: "tel:+919395333310" },
];

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const ENQUIRY_MESSAGE =
  "Hello Yash3Events, we'd love to discuss an upcoming event.";

/** Sets the stagger index used by the scroll-reveal CSS. */
export const stagger = (i: number) => ({ "--i": i }) as CSSProperties;
