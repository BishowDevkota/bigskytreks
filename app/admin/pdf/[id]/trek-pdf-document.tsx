"use client";

import React from "react";
import Image from "next/image";
import { CLOUDINARY_CLOUD_NAME } from "@/lib/cloudinary-url";
import { AltitudeProfile } from "@/components/trek/AltitudeProfile";
import { GUIDES_HEADING, type TrekPdfData } from "../trek-pdf-data";

/**
 * A customised tour PDF's content, laid out as the tour page's own "Share as
 * PDF" lays it out (the page's pdf: styles, in app/(marketing)/[category]/
 * [slug]/page.tsx): the tour's name over its photo, then each section as plain
 * text and tables, 680px wide. It is drawn ready for paper, so the builder's
 * preview is what the PDF will show; only the altitude chart switches to its
 * print look on export.
 */
export function TrekPdfDocument({ data }: { data: TrekPdfData }) {
  const text = data.sectionText;
  const days = data.itinerary.map((day, i) => ({ ...day, dayNumber: i + 1 }));

  const sections: Record<string, () => React.ReactNode> = {
    overview: () =>
      data.overview.trim() ? (
        <Section key="overview">
          <h2 className="mb-10 text-4xl font-bold" style={{ color: "var(--color-secondary)" }}>
            Trip Overview
          </h2>
          <div
            className="rich-text w-full text-base leading-relaxed [&_p:last-child]:mb-0"
            style={{ color: "var(--color-text)" }}
            dangerouslySetInnerHTML={{ __html: data.overview }}
          />
        </Section>
      ) : null,

    itinerary: () =>
      days.length > 0 ? (
        <Section key="itinerary">
          <h2 className="mb-2 text-3xl font-bold" style={{ color: "var(--color-secondary)" }}>
            {text.itinerary?.heading || "Itinerary"}
          </h2>
          {text.itinerary?.description && (
            <p className="mb-10 text-sm" style={{ color: "var(--color-text-muted)" }}>
              {text.itinerary.description}
            </p>
          )}
          <div className="space-y-3">
            {days.map((day) => (
              <div key={day.key}>
                <div className="pt-3.5 pb-1">
                  <span className="text-lg font-bold" style={{ color: "var(--color-primary)" }}>
                    Day {day.dayNumber}:
                  </span>
                  <h3 className="ml-1.5 inline text-lg font-bold leading-snug" style={{ color: "var(--color-foreground)" }}>
                    {day.title}
                  </h3>
                </div>
                {/* A day left without a description (a rest day, say) is just its title. */}
                <div className="mb-5 pt-1">
                  {hasText(day.description) && (
                    <div
                      className="rich-text text-sm leading-relaxed"
                      style={{ color: "var(--color-text)" }}
                      dangerouslySetInnerHTML={{ __html: day.description }}
                    />
                  )}
                  {(day.elevation || day.accommodation) && (
                    <div
                      className={`flex flex-wrap gap-x-5 gap-y-1.5 text-xs ${hasText(day.description) ? "mt-3" : ""}`}
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {day.elevation && <Detail>Elevation: {day.elevation}</Detail>}
                      {day.accommodation && <Detail>Accommodation: {day.accommodation}</Detail>}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Section>
      ) : null,

    // Kept on one PDF page, as on the tour page.
    altitude: () =>
      days.length > 0 ? (
        <Section key="altitude" keep>
          <AltitudeProfile itinerary={days} />
        </Section>
      ) : null,

    inEx: () => {
      const hasInclusions = hasText(data.inclusions);
      const hasExclusions = hasText(data.exclusions);
      if (!hasInclusions && !hasExclusions) return null;
      return (
        <Section key="inEx">
          <div className="mb-12">
            <h2 className="mb-3 text-3xl font-bold tracking-tight" style={{ color: "var(--color-secondary)" }}>
              {text.inEx?.heading || "Inclusions & Exclusions"}
            </h2>
            {text.inEx?.description && (
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
                {text.inEx.description}
              </p>
            )}
          </div>
          <div className="space-y-8">
            {hasInclusions && (
              <div>
                <h3 className="mb-3 text-lg font-bold tracking-tight" style={{ color: "var(--color-secondary)" }}>
                  What&apos;s Included
                </h3>
                <div
                  className="text-sm leading-relaxed [&_ul]:space-y-3.5 [&_ul]:list-none [&_li]:relative [&_li]:pl-6 [&_li]:before:content-['✓'] [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:text-emerald-500 [&_li]:before:font-bold"
                  style={{ color: "var(--color-text)" }}
                  dangerouslySetInnerHTML={{ __html: data.inclusions }}
                />
              </div>
            )}
            {hasExclusions && (
              <div>
                <h3 className="mb-3 text-lg font-bold tracking-tight" style={{ color: "var(--color-secondary)" }}>
                  What&apos;s Excluded
                </h3>
                <div
                  className="text-sm leading-relaxed [&_ul]:space-y-3.5 [&_ul]:list-none [&_li]:relative [&_li]:pl-6 [&_li]:before:content-['✗'] [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:text-red-400 [&_li]:before:font-bold"
                  style={{ color: "var(--color-text)" }}
                  dangerouslySetInnerHTML={{ __html: data.exclusions }}
                />
              </div>
            )}
          </div>
        </Section>
      );
    },

    pricing: () =>
      data.pricingTiers.length > 0 ? (
        <Section key="pricing">
          <h2 className="mb-2 text-2xl font-bold" style={{ color: "var(--color-secondary)" }}>
            {text.pricing?.heading || "Pricing"}
          </h2>
          <p className="mb-8 text-sm" style={{ color: "var(--color-text-muted)" }}>
            {text.pricing?.description || "Per-person pricing based on group size."}
          </p>
          <div className="overflow-hidden border" style={{ borderColor: "var(--color-border)" }}>
            <div className="grid grid-cols-[1fr_220px]" style={{ backgroundColor: "var(--color-surface-alt)" }}>
              <HeaderCell ruled>Group Size</HeaderCell>
              <HeaderCell className="text-right">Price Per Person</HeaderCell>
            </div>
            {data.pricingTiers.map((tier) => (
              <div key={tier.key} className="grid grid-cols-[1fr_220px] border-t" style={{ borderColor: "var(--color-border)" }}>
                <div className="border-r border-border px-5 py-2.5">
                  <span className="text-sm" style={{ color: "var(--color-text)" }}>
                    {tier.groupSize} pax
                  </span>
                </div>
                <div className="flex items-center justify-end px-5 py-2.5">
                  <span className="whitespace-nowrap text-right text-sm" style={{ color: "var(--color-text-muted)" }}>
                    <span className="text-slate-400 line-through">${Math.round(tier.pricePerPerson * 1.1).toLocaleString()}</span>
                    &nbsp;
                    <span className="font-semibold" style={{ color: "var(--color-primary)" }}>
                      ${tier.pricePerPerson.toLocaleString()}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>
      ) : null,

    addons: () =>
      data.addons.length > 0 ? (
        <Section key="addons">
          <h2 className="mb-2 text-2xl font-bold" style={{ color: "var(--color-secondary)" }}>
            {text.addons?.heading || "Add-ons"}
          </h2>
          <p className="mb-8 text-sm" style={{ color: "var(--color-text-muted)" }}>
            {text.addons?.description || "Optional extras to enhance your experience."}
          </p>
          <div className="overflow-hidden border" style={{ borderColor: "var(--color-border)" }}>
            <div className="grid grid-cols-[170px_1fr_150px]" style={{ backgroundColor: "var(--color-surface-alt)" }}>
              <HeaderCell ruled>Add-on</HeaderCell>
              <HeaderCell ruled>Description</HeaderCell>
              <HeaderCell className="text-right">Price</HeaderCell>
            </div>
            {data.addons.map((addon) => (
              <div key={addon.key} className="grid grid-cols-[170px_1fr_150px] border-t" style={{ borderColor: "var(--color-border)" }}>
                <div className="border-r border-border py-2.5">
                  <span className="block px-5 text-sm font-semibold" style={{ color: "var(--color-secondary)" }}>
                    {addon.title}
                  </span>
                </div>
                <div className="border-r border-border px-5 py-2.5">
                  <span className="block text-sm" style={{ color: "var(--color-text-muted)" }}>
                    {addon.description || "—"}
                  </span>
                </div>
                <div className="flex items-start justify-end whitespace-nowrap px-5 py-2.5">
                  <span className="text-right text-sm" style={{ color: "var(--color-text-muted)" }}>
                    <span className="font-bold" style={{ color: "var(--color-primary)" }}>
                      ${addon.pricePerUnit.toLocaleString()}
                    </span>
                    <span className="font-normal"> / {addon.unit || "person"}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>
      ) : null,

    // Only a route map that is an image goes in a PDF, whole, on one page with its heading.
    map: () =>
      data.mapImage ? (
        <Section key="map" keep>
          <div className="mb-6">
            <h2 className="mb-2 text-2xl font-bold" style={{ color: "var(--color-secondary)" }}>
              {text.map?.heading || "Route Map"}
            </h2>
            <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              {text.map?.description || "Explore the terrain map showing the trek route."}
            </p>
          </div>
          <Image
            src={data.mapImage}
            alt="Trek route map"
            width={1600}
            height={900}
            sizes="1600px"
            className="h-auto w-full rounded-xl border"
            style={{ borderColor: "var(--color-border)" }}
          />
        </Section>
      ) : null,

    faqs: () =>
      data.faqs.length > 0 ? (
        <Section key="faqs">
          <h2 className="mb-2 text-2xl font-bold" style={{ color: "var(--color-secondary)" }}>
            {text.faqs?.heading || "Frequently Asked Questions"}
          </h2>
          {text.faqs?.description && (
            <p className="mb-8 text-sm" style={{ color: "var(--color-text-muted)" }}>
              {text.faqs.description}
            </p>
          )}
          <div className="space-y-3">
            {data.faqs.map((faq, i) => (
              <div key={i}>
                <div className="pt-3.5 pb-1">
                  <span className="text-sm font-semibold" style={{ color: "var(--color-foreground)" }}>
                    {faq.question}
                  </span>
                </div>
                <div className="mb-5 pt-1">
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-text)" }}>
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      ) : null,
  };

  // The blog links section stays out of PDFs.
  const custom = data.customSections.filter((section) => section.heading !== GUIDES_HEADING);
  const customSection = (section: (typeof custom)[number], key: string) => (
    <section key={key} className="py-6">
      <h2 className="mb-4 text-2xl font-bold" style={{ color: "var(--color-secondary)" }}>
        {section.heading || "Custom Section"}
      </h2>
      {section.content && (
        <div
          className="rich-text text-base leading-relaxed"
          style={{ color: "var(--color-text)" }}
          dangerouslySetInnerHTML={{ __html: section.content }}
        />
      )}
    </section>
  );
  for (const section of custom) {
    if (section.id) sections[section.id] = () => customSection(section, section.id!);
  }

  return (
    <div className="w-full" style={{ backgroundColor: "#ffffff", color: "var(--color-text)" }}>
      <p className="pb-6 text-center font-serif text-5xl font-bold leading-tight" style={{ color: "var(--color-secondary)" }}>
        {data.title}
      </p>

      <div className="relative aspect-video w-full overflow-hidden">
        {data.heroImage ? (
          <Image
            src={`https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/c_fill,w_1920,q_auto,f_auto/${data.heroImage}`}
            alt={`${data.title} in Nepal`}
            fill
            sizes="1600px"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-secondary-dark via-primary-dark/30 to-gray-900" />
        )}
      </div>

      <div className="pt-8">
        {sectionIds(data, Object.keys(sections)).map((id) => sections[id]?.() ?? null)}
        {custom.filter((section) => !section.id).map((section, i) => customSection(section, `custom-${i}`))}
      </div>
    </div>
  );
}

/** Whether rich text holds anything to read: an emptied editor leaves "<p></p>" behind. */
function hasText(html: string): boolean {
  return /<img\b/i.test(html) || html.replace(/<[^>]*>|&nbsp;/g, "").trim() !== "";
}

/** Sections every tour page has, in the order it shows them when none is saved. */
const DEFAULT_ORDER = ["overview", "itinerary", "altitude", "inEx", "pricing", "fixedDepartures", "addons", "map", "faqs", "reviews", "gallery", "contact"];

/**
 * The tour page's section order: the saved order, then any section it leaves
 * out, with the altitude profile moved to just after the route map. Sections
 * a PDF never shows (departures, reviews, gallery, contact) have no entry in
 * `known` and drop out.
 */
function sectionIds(data: TrekPdfData, known: string[]): string[] {
  const saved = data.sectionOrder.length > 0 ? data.sectionOrder : DEFAULT_ORDER;
  const ids = [...new Set([...saved, ...known])].filter((id) => known.includes(id));
  const altitude = ids.indexOf("altitude");
  if (altitude !== -1 && ids.includes("map")) {
    ids.splice(altitude, 1);
    ids.splice(ids.indexOf("map") + 1, 0, "altitude");
  }
  return ids;
}

/** A section of the PDF, spaced for paper. `keep` holds it on one page. */
function Section({ keep, children }: { keep?: boolean; children: React.ReactNode }) {
  return (
    <section className="py-6" data-pdf-keep={keep ? "" : undefined}>
      {children}
    </section>
  );
}

function HeaderCell({ ruled, className = "", children }: { ruled?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <span
      className={`px-5 py-2.5 text-sm font-semibold ${ruled ? "border-r border-border" : ""} ${className}`}
      style={{ color: "var(--color-secondary)" }}
    >
      {children}
    </span>
  );
}

function Detail({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="h-1 w-1 rounded-full" style={{ backgroundColor: "var(--color-primary-light)" }} />
      {children}
    </span>
  );
}
