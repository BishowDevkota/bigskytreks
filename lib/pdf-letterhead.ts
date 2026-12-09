import type { PdfOptions } from "@/lib/page-pdf";

// Letterhead of every page of the admin PDF exports: a tour page's
// "Share as PDF" and the PDF builder's customised copies.
const REGISTRATION_LABEL = "Reg. No.";
const REGISTRATION_NUMBER = "155491";
const CONTACT_LABEL = "Call / WhatsApp";
const CONTACT_NUMBER = "+977 9846139572";
const WEBSITE = "Website: bigskytreks.com";
const WEBSITE_URL = "https://bigskytreks.com";
const LOCATION = "Location: Lakeside, Pokhara";

/** The PDF of one tour, saved as `<fileSlug>.pdf` with `title` in its header. */
export function tourPdfOptions(fileSlug: string, title: string): PdfOptions {
  return {
    fileName: `${fileSlug}.pdf`,
    title,
    registrationLabel: REGISTRATION_LABEL,
    registrationNumber: REGISTRATION_NUMBER,
    contactLabel: CONTACT_LABEL,
    contactNumber: CONTACT_NUMBER,
    contactUrl: `https://wa.me/${CONTACT_NUMBER.replace(/\D/g, "")}`,
    website: WEBSITE,
    websiteUrl: WEBSITE_URL,
    location: LOCATION,
  };
}
