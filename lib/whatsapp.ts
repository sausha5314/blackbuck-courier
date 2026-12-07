import type { SpeedOption } from "./data";
import { SITE } from "./site";

const UK_POSTCODE_REGEX = /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/;

export const POSTCODE_ERROR_MESSAGE =
  "Enter two valid UK postcodes, for example E1 6AN.";

export function isValidUkPostcode(value: string): boolean {
  return UK_POSTCODE_REGEX.test(value.trim());
}

export function formatUkPostcode(value: string): string {
  const compact = value.trim().toUpperCase().replace(/\s+/g, "");
  if (compact.length >= 5 && UK_POSTCODE_REGEX.test(compact)) {
    return `${compact.slice(0, -3)} ${compact.slice(-3)}`;
  }
  return value.trim().toUpperCase();
}

export function buildWhatsAppUrl(
  from: string,
  to: string,
  speed: SpeedOption,
  load?: string,
  notes?: string,
): string {
  const fromFormatted = formatUkPostcode(from) || "-";
  const toFormatted = formatUkPostcode(to) || "-";
  const trimmedNotes = notes?.trim();

  const detailLines = [
    `Collection postcode: ${fromFormatted}`,
    `Delivery postcode: ${toFormatted}`,
    `Delivery speed: ${speed}`,
  ];

  if (load) {
    detailLines.push(`Load type: ${load}`);
  }

  if (trimmedNotes) {
    detailLines.push(`Notes: ${trimmedNotes}`);
  }

  const message = [
    "Hello Blackbuck Courier,",
    "",
    "I would like to request a courier quotation.",
    "",
    ...detailLines,
    "",
    "Please confirm the availability and price.",
    "",
    "Thank you.",
  ].join("\n");

  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
