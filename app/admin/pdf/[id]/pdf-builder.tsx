"use client";

import { useEffect, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowLeft, ArrowDown, ArrowUp, Check, ChevronRight, Eye, FileDown, Info,
  Loader2, Pencil, Plus, RotateCcw, Trash2, X,
} from "lucide-react";
import { downloadPagePdf } from "@/lib/page-pdf";
import { tourPdfOptions } from "@/lib/pdf-letterhead";
import { slugify } from "@/lib/utils";
import type { PdfAddon, PdfDay, PdfPriceTier, TrekPdfData } from "../trek-pdf-data";
import { TrekPdfDocument } from "./trek-pdf-document";

const RichTextEditor = dynamic(
  () => import("@/components/admin/RichTextEditor").then((m) => ({ default: m.RichTextEditor })),
  { ssr: false, loading: () => <div className="h-[340px] animate-pulse rounded-lg bg-slate-100" /> }
);

/** Rows added while editing need keys of their own. */
let rowCount = 0;
const newKey = () => `new-${++rowCount}`;

type Phase = "idle" | "busy" | "done" | "failed";

/**
 * Makes a one-off PDF of a trek for a client. Everything here is an edit of
 * a copy held in this page: nothing is sent to the server, and once the PDF
 * downloads the copy goes back to the trek as it is saved.
 */
export function PdfBuilder({ initial }: { initial: TrekPdfData }) {
  const [data, setData] = useState(initial);
  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const [phase, setPhase] = useState<Phase>("idle");
  const [openDays, setOpenDays] = useState<Set<string>>(() => new Set());
  // Bumped to start every text editor afresh from `data` after a reset.
  const [editorKey, setEditorKey] = useState(0);
  const dirty = data !== initial;

  // Leaving the page drops the changes, which is the point, but not by accident.
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  /** Applies an edit. Updaters, so an editor's callback can never write back an old copy. */
  function edit(change: (current: TrekPdfData) => TrekPdfData) {
    setData(change);
    setPhase((current) => (current === "busy" ? current : "idle"));
  }

  function restore() {
    setData(initial);
    setOpenDays(new Set());
    setEditorKey((key) => key + 1);
  }

  function reset() {
    if (window.confirm("Discard your changes and go back to the trek's saved details?")) {
      restore();
      setPhase("idle");
    }
  }

  async function download() {
    if (phase === "busy") return;
    // The copy to capture must be in the page before the export looks for it.
    flushSync(() => setPhase("busy"));
    try {
      const title = data.title.trim() || initial.title;
      await downloadPagePdf(tourPdfOptions(slugify(title) || data.slug, title));
      // Nothing outlives the PDF: the builder is back to the trek as saved.
      restore();
      setPhase("done");
    } catch (error) {
      console.error("PDF export failed:", error);
      setPhase("failed");
    }
  }

  // ── Itinerary ──
  const updateDay = (key: string, patch: Partial<PdfDay>) =>
    edit((d) => ({ ...d, itinerary: d.itinerary.map((day) => (day.key === key ? { ...day, ...patch } : day)) }));
  const removeDay = (key: string) => edit((d) => ({ ...d, itinerary: d.itinerary.filter((day) => day.key !== key) }));
  const moveDay = (key: string, step: -1 | 1) =>
    edit((d) => {
      const days = [...d.itinerary];
      const from = days.findIndex((day) => day.key === key);
      const to = from + step;
      if (from === -1 || to < 0 || to >= days.length) return d;
      [days[from], days[to]] = [days[to], days[from]];
      return { ...d, itinerary: days };
    });
  /** A blank day after `afterKey`, or at the end, opened for editing. */
  const addDay = (afterKey?: string) => {
    const day: PdfDay = { key: newKey(), title: "", description: "", elevation: "", accommodation: "", placeDescription: "" };
    edit((d) => {
      const days = [...d.itinerary];
      const at = afterKey ? days.findIndex((item) => item.key === afterKey) + 1 : days.length;
      days.splice(at > 0 ? at : days.length, 0, day);
      return { ...d, itinerary: days };
    });
    setOpenDays((open) => new Set(open).add(day.key));
  };
  const toggleDay = (key: string) =>
    setOpenDays((open) => {
      const next = new Set(open);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  // ── Pricing and add-ons ──
  const updateTier = (key: string, patch: Partial<PdfPriceTier>) =>
    edit((d) => ({ ...d, pricingTiers: d.pricingTiers.map((tier) => (tier.key === key ? { ...tier, ...patch } : tier)) }));
  const removeTier = (key: string) => edit((d) => ({ ...d, pricingTiers: d.pricingTiers.filter((tier) => tier.key !== key) }));
  const addTier = () => edit((d) => ({ ...d, pricingTiers: [...d.pricingTiers, { key: newKey(), groupSize: "", pricePerPerson: 0 }] }));
  const setPricingNote = (description: string) =>
    edit((d) => ({ ...d, sectionText: { ...d.sectionText, pricing: { ...d.sectionText.pricing, description } } }));

  const updateAddon = (key: string, patch: Partial<PdfAddon>) =>
    edit((d) => ({ ...d, addons: d.addons.map((addon) => (addon.key === key ? { ...addon, ...patch } : addon)) }));
  const removeAddon = (key: string) => edit((d) => ({ ...d, addons: d.addons.filter((addon) => addon.key !== key) }));
  const addAddon = () =>
    edit((d) => ({ ...d, addons: [...d.addons, { key: newKey(), title: "", description: "", unit: "", pricePerUnit: 0 }] }));

  const busy = phase === "busy";

  return (
    <div className="space-y-6">
      <Link href="/admin/pdf" className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-700">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to PDF Builder
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-slate-900">Customize PDF</h1>
          <p className="mt-1 text-sm text-slate-500">{initial.title}</p>
        </div>
        <div className="flex items-center gap-2">
          {dirty && (
            <button
              type="button"
              onClick={reset}
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-60"
            >
              <RotateCcw className="h-4 w-4" /> Reset changes
            </button>
          )}
          <button
            type="button"
            onClick={download}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark hover:shadow-md disabled:opacity-80"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileDown className="h-4 w-4" />}
            {busy ? "Preparing PDF…" : "Download PDF"}
          </button>
        </div>
      </div>

      {phase === "done" ? (
        <Notice tone="success" icon={<Check className="h-4 w-4" />}>
          PDF downloaded. Your changes have been cleared, so the form is back to the trek&apos;s saved details.
        </Notice>
      ) : phase === "failed" ? (
        <Notice tone="error" icon={<X className="h-4 w-4" />}>
          The PDF could not be made. Your changes are still here; try again.
        </Notice>
      ) : (
        <Notice tone="info" icon={<Info className="h-4 w-4" />}>
          Changes made here go into this PDF only. Nothing is saved: the trek page stays as it is, and this form clears itself
          once the PDF downloads.
        </Notice>
      )}

      {/* Tabs */}
      <div className="flex gap-1.5">
        <TabButton active={tab === "edit"} onClick={() => setTab("edit")} icon={<Pencil className="h-3.5 w-3.5" />}>
          Customize
        </TabButton>
        <TabButton active={tab === "preview"} onClick={() => setTab("preview")} icon={<Eye className="h-3.5 w-3.5" />}>
          Preview
        </TabButton>
      </div>

      {tab === "preview" ? (
        <div className="space-y-2">
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-100 p-4 sm:p-8">
            {/* The width of an A4 page: 680px of content between 15mm margins. */}
            <div className="mx-auto w-[792px] p-14 shadow-sm" style={{ backgroundColor: "#ffffff" }}>
              <TrekPdfDocument data={data} />
            </div>
          </div>
          <p className="text-xs text-slate-400">
            In the PDF every page also carries the company letterhead: logo, registration number, contact number and website.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <Card title="PDF title" hint="Shown above the cover photo and in the header of every page.">
            <input
              value={data.title}
              onChange={(e) => {
                const title = e.target.value;
                edit((d) => ({ ...d, title }));
              }}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </Card>

          <Card
            title="Itinerary"
            hint={
              data.itinerary.length === initial.itinerary.length
                ? `${data.itinerary.length} days. Days are numbered in the order shown.`
                : `${data.itinerary.length} days (the trek has ${initial.itinerary.length}). Days are numbered in the order shown.`
            }
          >
            <div className="space-y-2">
              {data.itinerary.length === 0 && <p className="py-2 text-center text-xs text-slate-400">No itinerary days.</p>}
              {data.itinerary.map((day, i) => {
                const open = openDays.has(day.key);
                return (
                  <div key={day.key} className="rounded-xl border border-slate-200 bg-slate-50/50">
                    <div className="flex items-center gap-1 px-2 py-1.5">
                      <button
                        type="button"
                        onClick={() => toggleDay(day.key)}
                        aria-expanded={open}
                        className="flex min-w-0 flex-1 items-center gap-2 rounded-lg px-1.5 py-1 text-left"
                      >
                        <ChevronRight className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${open ? "rotate-90" : ""}`} />
                        <span className="shrink-0 rounded bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-700">Day {i + 1}</span>
                        <span className={`truncate text-sm ${day.title ? "font-medium text-slate-700" : "italic text-slate-400"}`}>
                          {day.title || "Untitled day"}
                        </span>
                      </button>
                      <IconButton label="Move up" onClick={() => moveDay(day.key, -1)} disabled={i === 0}>
                        <ArrowUp className="h-3.5 w-3.5" />
                      </IconButton>
                      <IconButton label="Move down" onClick={() => moveDay(day.key, 1)} disabled={i === data.itinerary.length - 1}>
                        <ArrowDown className="h-3.5 w-3.5" />
                      </IconButton>
                      <IconButton label="Add a day after this one" onClick={() => addDay(day.key)}>
                        <Plus className="h-3.5 w-3.5" />
                      </IconButton>
                      <IconButton label="Remove day" onClick={() => removeDay(day.key)} danger>
                        <Trash2 className="h-3.5 w-3.5" />
                      </IconButton>
                    </div>
                    {open && (
                      <div className="space-y-2 border-t border-slate-100 p-3">
                        <input
                          value={day.title}
                          onChange={(e) => updateDay(day.key, { title: e.target.value })}
                          placeholder="Title (e.g. Kathmandu to Pokhara)"
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                        />
                        <div className="grid gap-2 sm:grid-cols-2">
                          <input
                            value={day.elevation}
                            onChange={(e) => updateDay(day.key, { elevation: e.target.value })}
                            placeholder="Elevation (e.g. 2,800m)"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                          />
                          <input
                            value={day.accommodation}
                            onChange={(e) => updateDay(day.key, { accommodation: e.target.value })}
                            placeholder="Accommodation"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                          />
                        </div>
                        <div className="rounded-lg bg-white">
                          <RichTextEditor
                            key={`${editorKey}-${day.key}`}
                            content={day.description}
                            onChange={(description) => updateDay(day.key, { description })}
                            placeholder="Describe the day's trek..."
                            hideStatusBar
                            keepRemovedImages
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
              <AddButton onClick={() => addDay()}>Add day</AddButton>
            </div>
          </Card>

          <Card title="Pricing" hint="Per-person price for each group size. As on the website, each price is shown beside a crossed-out price 10% higher.">
            <div className="space-y-3">
              <label className="block space-y-1">
                <span className="block text-xs font-medium text-slate-500">Note under the heading</span>
                <textarea
                  rows={2}
                  value={data.sectionText.pricing?.description || ""}
                  onChange={(e) => setPricingNote(e.target.value)}
                  placeholder="Per-person pricing based on group size."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </label>
              {data.pricingTiers.map((tier) => (
                <div key={tier.key} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/50 p-2.5">
                  <div className="relative flex-1">
                    <input
                      value={tier.groupSize}
                      onChange={(e) => updateTier(tier.key, { groupSize: e.target.value })}
                      placeholder="Group size (e.g. 1-2)"
                      aria-label="Group size"
                      className="w-full rounded border border-slate-200 bg-white py-1.5 pl-2 pr-10 text-sm"
                    />
                    <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">pax</span>
                  </div>
                  <PriceInput
                    value={tier.pricePerPerson}
                    onChange={(pricePerPerson) => updateTier(tier.key, { pricePerPerson })}
                    label="Price per person"
                  />
                  <IconButton label="Remove price" onClick={() => removeTier(tier.key)} danger>
                    <Trash2 className="h-3.5 w-3.5" />
                  </IconButton>
                </div>
              ))}
              <AddButton onClick={addTier}>Add price</AddButton>
            </div>
          </Card>

          <Card title="Add-ons" hint="Optional extras and their prices.">
            <div className="space-y-2">
              {data.addons.length === 0 && <p className="py-2 text-center text-xs text-slate-400">No add-ons.</p>}
              {data.addons.map((addon) => (
                <div key={addon.key} className="space-y-2 rounded-lg border border-slate-200 bg-slate-50/50 p-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      value={addon.title}
                      onChange={(e) => updateAddon(addon.key, { title: e.target.value })}
                      placeholder="Title (e.g. Extra hotel night)"
                      aria-label="Add-on title"
                      className="min-w-40 flex-1 rounded border border-slate-200 bg-white px-2 py-1.5 text-sm"
                    />
                    <PriceInput
                      value={addon.pricePerUnit}
                      onChange={(pricePerUnit) => updateAddon(addon.key, { pricePerUnit })}
                      label="Price"
                    />
                    <input
                      value={addon.unit}
                      onChange={(e) => updateAddon(addon.key, { unit: e.target.value })}
                      placeholder="per person"
                      aria-label="Priced per"
                      className="w-28 rounded border border-slate-200 bg-white px-2 py-1.5 text-sm"
                    />
                    <IconButton label="Remove add-on" onClick={() => removeAddon(addon.key)} danger>
                      <Trash2 className="h-3.5 w-3.5" />
                    </IconButton>
                  </div>
                  <textarea
                    rows={2}
                    value={addon.description}
                    onChange={(e) => updateAddon(addon.key, { description: e.target.value })}
                    placeholder="Description"
                    aria-label="Add-on description"
                    className="w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-sm"
                  />
                </div>
              ))}
              <AddButton onClick={addAddon}>Add add-on</AddButton>
            </div>
          </Card>

          <Card title="Inclusions & Exclusions">
            <div className="space-y-4">
              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <Check className="h-3 w-3" /> What&apos;s Included
                </p>
                <RichTextEditor
                  key={`${editorKey}-inclusions`}
                  content={data.inclusions}
                  onChange={(inclusions) => edit((d) => ({ ...d, inclusions }))}
                  placeholder="What the price includes..."
                  hideStatusBar
                  keepRemovedImages
                />
              </div>
              <div className="border-t border-slate-100" />
              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                  <X className="h-3 w-3" /> What&apos;s Excluded
                </p>
                <RichTextEditor
                  key={`${editorKey}-exclusions`}
                  content={data.exclusions}
                  onChange={(exclusions) => edit((d) => ({ ...d, exclusions }))}
                  placeholder="What the price leaves out..."
                  hideStatusBar
                  keepRemovedImages
                />
              </div>
            </div>
          </Card>

          <p className="text-xs text-slate-400">
            Everything else comes from the trek page as it is: the cover photo, overview, altitude profile (drawn from the itinerary
            above), route map, FAQs and other sections.
          </p>
        </div>
      )}

      {/* While the PDF is made: a copy of the document for the export to capture,
          outside the admin layout (which the export leaves out), and a cover over
          the screen while it does. */}
      {busy &&
        createPortal(
          <>
            <div className="w-[680px]">
              <TrekPdfDocument data={data} />
            </div>
            <div role="status" className="fixed inset-0 z-[70] flex items-center justify-center bg-white/90 backdrop-blur-sm">
              <div className="flex items-center gap-3 text-base font-medium text-secondary">
                <Loader2 className="h-5 w-5 animate-spin" />
                Preparing PDF…
              </div>
            </div>
          </>,
          document.body
        )}
    </div>
  );
}

function Card({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-800">{title}</h2>
        {hint && <p className="mt-0.5 text-xs text-slate-400">{hint}</p>}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

function Notice({ tone, icon, children }: { tone: "info" | "success" | "error"; icon: React.ReactNode; children: React.ReactNode }) {
  const styles = {
    info: "border-amber-200 bg-amber-50 text-amber-800",
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    error: "border-red-200 bg-red-50 text-red-700",
  }[tone];
  return (
    <div role={tone === "info" ? undefined : "status"} className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${styles}`}>
      <span className="mt-0.5 shrink-0">{icon}</span>
      <p>{children}</p>
    </div>
  );
}

function TabButton({ active, onClick, icon, children }: { active: boolean; onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
        active ? "bg-teal-50 text-teal-700 shadow-sm ring-1 ring-teal-300" : "text-slate-500 hover:bg-slate-100"
      }`}
    >
      {icon}
      {children}
    </button>
  );
}

function IconButton({ label, onClick, disabled, danger, children }: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      className={`shrink-0 rounded p-1.5 text-slate-400 transition-colors disabled:opacity-30 ${
        danger ? "hover:bg-red-50 hover:text-red-500" : "hover:bg-slate-100 hover:text-slate-600"
      }`}
    >
      {children}
    </button>
  );
}

function AddButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-slate-300 px-3 py-2 text-xs font-medium text-slate-500 transition-all hover:border-teal-300 hover:bg-teal-50 hover:text-teal-600"
    >
      <Plus className="h-3.5 w-3.5" /> {children}
    </button>
  );
}

function PriceInput({ value, onChange, label }: { value: number; onChange: (value: number) => void; label: string }) {
  return (
    <div className="relative w-32 shrink-0">
      <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-slate-400">$</span>
      <input
        type="number"
        min={0}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        aria-label={label}
        className="w-full rounded border border-slate-200 bg-white py-1.5 pl-6 pr-2 text-sm"
      />
    </div>
  );
}
