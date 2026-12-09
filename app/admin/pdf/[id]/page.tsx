import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { toTrekPdfData } from "../trek-pdf-data";
import { PdfBuilder } from "./pdf-builder";

export default async function CustomizePdfPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const trek = await prisma.trek.findUnique({
    where: { id },
    select: {
      slug: true,
      title: true,
      heroImage: true,
      overview: true,
      inclusions: true,
      exclusions: true,
      addons: true,
      customSections: true,
      sectionData: true,
      sectionOrder: true,
      geoJsonUrl: true,
      staticMapImage: true,
      itinerary: {
        orderBy: { dayNumber: "asc" },
        select: { id: true, title: true, description: true, elevation: true, accommodation: true, placeDescription: true },
      },
      pricingTiers: { select: { id: true, groupSize: true, pricePerPerson: true } },
      // In the editor's order, as on the tour page (cuid ids sort by creation time).
      faqs: { orderBy: { id: "asc" }, select: { question: true, answer: true } },
    },
  });
  if (!trek) notFound();

  // Whether the tour has a route file, without loading the route itself, which can be large.
  const hasGeoJsonData = (await prisma.trek.count({ where: { id, geoJsonData: { not: null }, NOT: { geoJsonData: "" } } })) > 0;

  return <PdfBuilder initial={toTrekPdfData({ ...trek, hasGeoJsonData })} />;
}
