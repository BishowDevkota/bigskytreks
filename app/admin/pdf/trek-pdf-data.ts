/**
 * What the PDF builder (/admin/pdf) puts in a customised tour PDF. It is a
 * throwaway copy of a trek: the builder edits it in the browser only, and
 * nothing in it is ever written back.
 */

import { CLOUDINARY_CLOUD_NAME } from "@/lib/cloudinary-url";

// Heading of the blog links section, which tour PDFs leave out (GUIDES_HEADING
// in app/(marketing)/[category]/[slug]/page.tsx).
export const GUIDES_HEADING = "Trekking Guides & Articles";

/** `key` only tells rows apart while editing; days are numbered by position. */
export interface PdfDay {
  key: string;
  title: string;
  description: string; // rich text HTML
  elevation: string;
  accommodation: string;
  placeDescription: string;
}

export interface PdfPriceTier {
  key: string;
  groupSize: string;
  pricePerPerson: number;
}

export interface PdfAddon {
  key: string;
  title: string;
  description: string;
  unit: string;
  pricePerUnit: number;
}

export interface PdfSectionText {
  heading?: string;
  description?: string;
}

export interface TrekPdfData {
  slug: string;
  title: string;
  heroImage: string | null;
  overview: string; // rich text HTML
  itinerary: PdfDay[];
  pricingTiers: PdfPriceTier[];
  addons: PdfAddon[];
  inclusions: string; // rich text HTML
  exclusions: string; // rich text HTML
  faqs: { question: string; answer: string }[];
  /** The route map as an image, when the tour has no route file (only an image goes in a PDF). */
  mapImage: string | null;
  customSections: { id: string | null; heading: string; content: string }[];
  /** Each section's own heading and description, by section id. */
  sectionText: Record<string, PdfSectionText>;
  /** Section ids in the order the tour page shows them. */
  sectionOrder: string[];
}

/** The parts of a trek record the PDF is made from. */
export interface TrekPdfSource {
  slug: string;
  title: string;
  heroImage: string | null;
  overview: string;
  inclusions: string;
  exclusions: string;
  addons: string | null;
  customSections: string | null;
  sectionData: string | null;
  sectionOrder: string | null;
  geoJsonUrl: string | null;
  hasGeoJsonData: boolean;
  staticMapImage: string | null;
  itinerary: {
    id: string;
    title: string;
    description: string;
    elevation: string | null;
    accommodation: string | null;
    placeDescription: string | null;
  }[];
  pricingTiers: { id: string; groupSize: string; pricePerPerson: number }[];
  faqs: { question: string; answer: string }[];
}

/** The trek as the tour page shows it, parsed the way that page parses it. */
export function toTrekPdfData(trek: TrekPdfSource): TrekPdfData {
  const sectionText = parseJson<Record<string, PdfSectionText>>(trek.sectionData, {});
  const sectionOrder = parseJson<unknown[]>(trek.sectionOrder, []).filter((id): id is string => typeof id === "string");
  const addons = parseJson<any[]>(trek.addons, []);
  const customSections = parseJson<any[]>(trek.customSections, []);

  const mapIsImageOnly = !trek.geoJsonUrl && !trek.hasGeoJsonData && !!trek.staticMapImage;
  const mapImage = !mapIsImageOnly
    ? null
    : trek.staticMapImage!.startsWith("http")
      ? trek.staticMapImage!
      : `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto/${trek.staticMapImage}`;

  return {
    slug: trek.slug,
    title: trek.title,
    heroImage: trek.heroImage,
    overview: trek.overview || "",
    itinerary: trek.itinerary.map((day) => ({
      key: day.id,
      title: day.title,
      description: day.description || "",
      elevation: day.elevation || "",
      accommodation: day.accommodation || "",
      placeDescription: day.placeDescription || "",
    })),
    pricingTiers: trek.pricingTiers.map((tier) => ({
      key: tier.id,
      groupSize: tier.groupSize,
      pricePerPerson: tier.pricePerPerson,
    })),
    addons: (Array.isArray(addons) ? addons : []).map((addon, i) => ({
      key: `addon-${i}`,
      title: String(addon?.title ?? ""),
      description: String(addon?.description ?? ""),
      unit: String(addon?.unit ?? ""),
      pricePerUnit: Number(addon?.pricePerUnit) || 0,
    })),
    inclusions: listHtml(trek.inclusions),
    exclusions: listHtml(trek.exclusions),
    faqs: trek.faqs.map(({ question, answer }) => ({ question, answer })),
    mapImage,
    customSections: (Array.isArray(customSections) ? customSections : []).map((section) => ({
      id: typeof section?.id === "string" && section.id ? section.id : null,
      heading: String(section?.data?.heading ?? ""),
      content: String(section?.data?.content ?? ""),
    })),
    sectionText: sectionText && typeof sectionText === "object" ? sectionText : {},
    sectionOrder,
  };
}

function parseJson<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;
  try {
    return (JSON.parse(value) as T) ?? fallback;
  } catch {
    return fallback;
  }
}

/**
 * Inclusions and exclusions as HTML. Older treks saved them as a JSON array of
 * strings, which becomes a bulleted list so it can be edited like the rest.
 */
function listHtml(value: string): string {
  const text = (value || "").trim();
  if (!(text.startsWith("[") && text.endsWith("]"))) return text;
  const items = parseJson<unknown[]>(text, []);
  if (!Array.isArray(items) || items.length === 0) return "";
  return `<ul>${items.map((item) => `<li><p>${escapeHtml(String(item))}</p></li>`).join("")}</ul>`;
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
