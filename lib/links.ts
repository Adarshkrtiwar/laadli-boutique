import { site } from "@/content/site";

const q = encodeURIComponent(site.mapsQuery);

/** WhatsApp chat link with the message already typed in. */
export const waLink = (message: string) =>
  `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const BOOK_MESSAGE = "Namaste! I would like to book a fitting at Laadli Boutique.";

export const telHref = site.phoneDial ? `tel:${site.phoneDial}` : "#visit";
export const mapsUrl = site.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${q}&output=embed`;
export const reviewsUrl = site.googleReviewsUrl || mapsUrl;
