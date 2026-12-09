import { prisma } from "@/lib/prisma";
import { PdfTrekSearch } from "./trek-search";

export default async function PdfBuilderPage() {
  const treks = await prisma.trek.findMany({
    orderBy: { title: "asc" },
    // Only what the list shows: trek rows also hold large route JSON.
    select: {
      id: true,
      title: true,
      price: true,
      duration: true,
      region: true,
      status: true,
      heroImage: true,
      category: { select: { name: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">PDF Builder</h1>
        <p className="mt-1 text-sm text-slate-500">
          Make a PDF of a trek for a client, with their own itinerary, prices and inclusions. Nothing you change here is saved
          to the trek.
        </p>
      </div>
      <PdfTrekSearch
        treks={treks.map((trek) => ({
          id: trek.id,
          title: trek.title,
          price: trek.price,
          duration: trek.duration,
          region: trek.region,
          status: trek.status,
          heroImage: trek.heroImage,
          category: trek.category?.name ?? null,
        }))}
      />
    </div>
  );
}
