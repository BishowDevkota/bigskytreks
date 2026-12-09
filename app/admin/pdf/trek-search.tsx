"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FileDown, Mountain, Search } from "lucide-react";
import { CLOUDINARY_CLOUD_NAME } from "@/lib/cloudinary-url";
import { formatPrice } from "@/lib/utils";

interface TrekRow {
  id: string;
  title: string;
  price: number;
  duration: number;
  region: string | null;
  status: string;
  heroImage: string | null;
  category: string | null;
}

const statusStyles: Record<string, string> = {
  published: "bg-emerald-50 text-emerald-700 border-emerald-200",
  draft: "bg-amber-50 text-amber-700 border-amber-200",
  archived: "bg-slate-50 text-slate-600 border-slate-200",
};

export function PdfTrekSearch({ treks }: { treks: TrekRow[] }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = treks.filter((trek) => {
    const haystack = [trek.title, trek.region, trek.category].filter(Boolean).join(" ").toLowerCase();
    return words.every((word) => haystack.includes(word));
  });

  return (
    <div className="space-y-4">
      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search treks by name, region or category..."
          aria-label="Search treks"
          autoFocus
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm shadow-sm placeholder-slate-400 focus:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-100"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {results.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-16 text-center">
            <Mountain className="h-10 w-10 text-slate-300" />
            <p className="mt-4 text-sm font-medium text-slate-600">No treks found</p>
            <p className="mt-1 text-xs text-slate-400">Try a different search.</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {results.map((trek) => (
              <li key={trek.id} className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-slate-50/50">
                <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                  {trek.heroImage ? (
                    <Image
                      src={`https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/c_fill,w_160,h_120,q_auto,f_auto/${trek.heroImage}`}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    <Mountain className="absolute inset-0 m-auto h-5 w-5 text-slate-300" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">{trek.title}</p>
                  <p className="mt-0.5 truncate text-xs text-slate-400">
                    {[trek.category, trek.region, `${trek.duration} days`, formatPrice(trek.price)].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <span
                  className={`hidden shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize sm:inline-flex ${
                    statusStyles[trek.status] || "bg-slate-50 text-slate-600"
                  }`}
                >
                  {trek.status}
                </span>
                <Link
                  href={`/admin/pdf/${trek.id}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700 ring-1 ring-teal-200 transition-colors hover:bg-teal-100"
                >
                  <FileDown className="h-3.5 w-3.5" /> Customize PDF
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
