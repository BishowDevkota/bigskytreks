"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { Loader2, Palette, RotateCcw, Save, Type, Wand2 } from "lucide-react";
import { updateTheme } from "./actions";
import {
  DEFAULT_THEME,
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
  FONT_SIZE_STEP,
  SAME_AS_BODY,
  THEME_COLOR_GROUPS,
  THEME_FONTS,
  THEME_FONT_SLOTS,
  THEME_PRESETS,
  contrastRatio,
  fontStack,
  normalizeHex,
  shadesOf,
  themeVariables,
  type GoogleFontFamilies,
  type SiteTheme,
  type ThemeColorToken,
  type ThemeColors,
  type ThemeFontCategory,
  type ThemeFontChoice,
  type ThemeFontSlot,
} from "@/lib/theme";

const FONT_GROUPS: { category: ThemeFontCategory; label: string }[] = [
  { category: "sans", label: "Sans-serif" },
  { category: "serif", label: "Serif" },
  { category: "mono", label: "Monospace" },
];

const FONT_SAMPLES: Record<ThemeFontSlot, string> = {
  sans: "Trek through rhododendron forests to the foot of Annapurna.",
  heading: "Annapurna Base Camp Trek",
  display: "Walk into the Himalayas",
  serif: "Himalayas",
  mono: "28.53°N · 83.88°E · 4,130 m",
};

function sameColors(a: ThemeColors, b: ThemeColors) {
  return (Object.keys(a) as ThemeColorToken[]).every((token) => a[token] === b[token]);
}

function sameTheme(a: SiteTheme, b: SiteTheme) {
  return (
    sameColors(a.colors, b.colors) &&
    THEME_FONT_SLOTS.every(({ key }) => a.fonts[key] === b.fonts[key] && a.sizes[key] === b.sizes[key])
  );
}

export function ThemeForm({
  initialTheme,
  fontFamilies,
}: {
  initialTheme: SiteTheme;
  fontFamilies: GoogleFontFamilies;
}) {
  const router = useRouter();
  const [theme, setTheme] = useState(initialTheme);
  const [savedTheme, setSavedTheme] = useState(initialTheme);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"saved" | "error" | null>(null);

  useEffect(() => {
    if (status === "saved") {
      const t = setTimeout(() => setStatus(null), 3000);
      return () => clearTimeout(t);
    }
  }, [status]);

  const dirty = !sameTheme(theme, savedTheme);
  const isDefault = sameTheme(theme, DEFAULT_THEME);

  function setColor(token: ThemeColorToken, value: string) {
    setTheme((current) => ({ ...current, colors: { ...current.colors, [token]: value } }));
  }

  function setFont(slot: ThemeFontSlot, value: ThemeFontChoice) {
    setTheme((current) => ({ ...current, fonts: { ...current.fonts, [slot]: value } }));
  }

  function setSize(slot: ThemeFontSlot, value: number) {
    setTheme((current) => ({ ...current, sizes: { ...current.sizes, [slot]: value } }));
  }

  function generateShades(base: ThemeColorToken) {
    const { dark, light } = shadesOf(theme.colors[base]);
    setTheme((current) => ({
      ...current,
      colors: { ...current.colors, [`${base}-dark`]: dark, [`${base}-light`]: light },
    }));
  }

  /** The font a slot renders in, with "Same as body" resolved to the draft body font. */
  function slotStack(slot: ThemeFontSlot) {
    const choice = theme.fonts[slot];
    return fontStack(choice === SAME_AS_BODY ? theme.fonts.sans : choice, fontFamilies);
  }

  async function handleSave() {
    setSaving(true);
    setStatus(null);
    try {
      await updateTheme(theme);
      setSavedTheme(theme);
      setStatus("saved");
      router.refresh();
    } catch {
      setStatus("error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
      {/* Preview and actions come first on small screens. */}
      <aside className="space-y-4 xl:sticky xl:top-0 xl:order-last xl:self-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving || !dirty}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-teal-600 hover:to-teal-700 hover:shadow-md disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? "Saving..." : "Save Theme"}
            </button>
            <button
              type="button"
              onClick={() => setTheme(savedTheme)}
              disabled={saving || !dirty}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
            >
              Discard
            </button>
            <button
              type="button"
              onClick={() => setTheme(DEFAULT_THEME)}
              disabled={saving || isDefault}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700 disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Defaults
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-500" aria-live="polite">
            {status === "saved" ? (
              <span className="font-medium text-emerald-600">Saved — the site now uses this theme.</span>
            ) : status === "error" ? (
              <span className="font-medium text-red-600">Could not save the theme. Please try again.</span>
            ) : dirty ? (
              <span className="font-medium text-amber-600">Unsaved changes — the preview shows them, the site does not yet.</span>
            ) : (
              "This is the theme the site is using."
            )}
          </p>
        </div>

        <ThemePreview theme={theme} fontFamilies={fontFamilies} />
        <ContrastChecks colors={theme.colors} />
      </aside>

      <div className="space-y-6">
        {/* Presets */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <SectionHeader
            icon={<Wand2 className="h-5 w-5" />}
            title="Color presets"
            description="Start from a ready-made palette, then fine-tune any color below."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {THEME_PRESETS.map((preset) => {
              const active = sameColors(theme.colors, preset.colors);
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setTheme((current) => ({ ...current, colors: { ...preset.colors } }))}
                  aria-pressed={active}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    active
                      ? "border-teal-300 bg-teal-50 ring-2 ring-teal-100"
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex h-8 overflow-hidden rounded-lg border border-slate-200">
                    {(["primary", "secondary", "accent", "background", "footer"] as const).map((token) => (
                      <span key={token} className="flex-1" style={{ backgroundColor: preset.colors[token] }} />
                    ))}
                  </span>
                  <span className="mt-2 block text-sm font-medium text-slate-700">
                    {preset.label}
                    {preset.id === THEME_PRESETS[0].id && <span className="ml-1 text-xs font-normal text-slate-400">(default)</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Colors */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <SectionHeader
            icon={<Palette className="h-5 w-5" />}
            title="Colors"
            description="Every color token the site is built from. Click a swatch to pick, or type a hex value."
          />
          <div className="divide-y divide-slate-100">
            {THEME_COLOR_GROUPS.map((group) => (
              <div key={group.id} className="py-5 first:pt-0 last:pb-0">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">{group.label}</h3>
                    <p className="text-xs text-slate-500">{group.description}</p>
                  </div>
                  {group.shadesFrom && (
                    <button
                      type="button"
                      onClick={() => generateShades(group.shadesFrom!)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-teal-600"
                    >
                      <Wand2 className="h-3.5 w-3.5" /> Generate dark &amp; light
                    </button>
                  )}
                </div>
                <div className="grid gap-2">
                  {group.tokens.map((token) => (
                    <ColorField
                      key={token.key}
                      label={token.label}
                      hint={token.hint}
                      value={theme.colors[token.key]}
                      defaultValue={DEFAULT_THEME.colors[token.key]}
                      onChange={(value) => setColor(token.key, value)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Fonts */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <SectionHeader
            icon={<Type className="h-5 w-5" />}
            title="Fonts"
            description="Pick a font and a size for each kind of text. Arial and Times New Roman are built into devices; Google fonts are served from this site, and a visitor only downloads the ones in use."
          />
          <div className="space-y-4">
            {THEME_FONT_SLOTS.map((slot) => (
              <div key={slot.key} className="rounded-xl border border-slate-200 p-4">
                <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-start">
                  <div>
                    <label htmlFor={`font-${slot.key}`} className="block text-sm font-medium text-slate-700">
                      {slot.label}
                    </label>
                    <p className="text-xs text-slate-500">{slot.hint}</p>
                  </div>
                  <select
                    id={`font-${slot.key}`}
                    value={theme.fonts[slot.key]}
                    onChange={(e) => setFont(slot.key, e.target.value as ThemeFontChoice)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-100"
                  >
                    {slot.key === "heading" && <option value={SAME_AS_BODY}>Same as body</option>}
                    {FONT_GROUPS.map((group) => (
                      <optgroup key={group.category} label={group.label}>
                        {THEME_FONTS.filter((font) => font.category === group.category).map((font) => (
                          <option key={font.id} value={font.id}>
                            {font.label}
                            {font.id === DEFAULT_THEME.fonts[slot.key] ? " (default)" : ""}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <label htmlFor={`size-${slot.key}`} className="shrink-0 text-xs font-medium text-slate-500">
                    Size
                  </label>
                  <input
                    id={`size-${slot.key}`}
                    type="range"
                    min={FONT_SIZE_MIN}
                    max={FONT_SIZE_MAX}
                    step={FONT_SIZE_STEP}
                    value={theme.sizes[slot.key]}
                    onChange={(e) => setSize(slot.key, Number(e.target.value))}
                    aria-valuetext={`${theme.sizes[slot.key]}%`}
                    className="h-1.5 min-w-0 flex-1 cursor-pointer accent-primary"
                  />
                  <span className="w-11 shrink-0 text-right font-mono text-xs text-slate-600">
                    {theme.sizes[slot.key]}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setSize(slot.key, DEFAULT_THEME.sizes[slot.key])}
                    disabled={theme.sizes[slot.key] === DEFAULT_THEME.sizes[slot.key]}
                    title="Reset to 100%"
                    aria-label={`Reset ${slot.label} size`}
                    className="shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:invisible"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
                {/* --type-scale sizes the sample the way the site sizes this font's text. */}
                <p
                  className={`mt-3 truncate rounded-lg bg-slate-50 px-3 py-2 text-slate-800 ${
                    slot.key === "mono" ? "text-sm" : slot.key === "sans" ? "text-base" : "text-xl"
                  } ${slot.key === "serif" ? "italic" : ""} ${slot.key === "heading" ? "font-bold" : ""}`}
                  style={{ fontFamily: slotStack(slot.key), "--type-scale": theme.sizes[slot.key] / 100 } as CSSProperties}
                >
                  {FONT_SAMPLES[slot.key]}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function SectionHeader({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">{icon}</div>
      <div>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function ColorField({
  label,
  hint,
  value,
  defaultValue,
  onChange,
}: {
  label: string;
  hint: string;
  value: string;
  defaultValue: string;
  onChange: (value: string) => void;
}) {
  // The hex box keeps its own text so a half-typed value is not thrown away;
  // it resyncs whenever the color changes from outside (picker, preset, reset).
  const [text, setText] = useState(value);
  const [syncedValue, setSyncedValue] = useState(value);
  if (value !== syncedValue) {
    setSyncedValue(value);
    setText(value);
  }

  function handleText(next: string) {
    setText(next);
    const hex = next.startsWith("#") ? next : `#${next}`;
    // Commit full six-digit values only: "#abc" is also the start of "#abcdef".
    if (/^#[0-9a-f]{6}$/i.test(hex)) onChange(hex.toLowerCase());
  }

  function handleBlur() {
    const hex = normalizeHex(text.startsWith("#") ? text : `#${text}`);
    if (hex && hex !== value) onChange(hex);
    else setText(value);
  }

  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2">
      <label
        className="relative h-9 w-9 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-slate-200 shadow-inner"
        style={{ backgroundColor: value }}
      >
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={`${label} color`}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </label>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-700">{label}</p>
        <p className="truncate text-xs text-slate-400">{hint}</p>
      </div>
      <input
        value={text}
        onChange={(e) => handleText(e.target.value.trim())}
        onBlur={handleBlur}
        maxLength={7}
        spellCheck={false}
        aria-label={`${label} hex value`}
        className="w-[5.75rem] shrink-0 rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-xs uppercase focus:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-100"
      />
      <button
        type="button"
        onClick={() => onChange(defaultValue)}
        disabled={value === defaultValue}
        title={`Reset to default (${defaultValue})`}
        aria-label={`Reset ${label} to default`}
        className="shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:invisible"
      >
        <RotateCcw className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/**
 * A miniature of the site drawn with the real utilities (bg-primary,
 * font-display, …). The draft theme's variables are set on the wrapper, so
 * everything inside renders in the draft rather than the saved theme.
 */
function ThemePreview({ theme, fontFamilies }: { theme: SiteTheme; fontFamilies: GoogleFontFamilies }) {
  const style = themeVariables(theme, fontFamilies) as CSSProperties;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
      <p className="border-b border-slate-200 bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
        Live preview
      </p>
      <div style={style} className="bg-background font-sans text-foreground">
        <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
          <span className="flex items-center gap-2">
            <span className="h-5 w-5 rounded-md bg-gradient-to-br from-primary-light to-primary" />
            <span className="font-heading text-sm font-bold">Green Compass</span>
          </span>
          <span className="flex gap-3 text-xs text-text-muted">
            <span className="font-semibold text-primary">Treks</span>
            <span>Blog</span>
            <span>About</span>
          </span>
        </div>

        <div className="px-4 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Nepal · Annapurna</p>
          <h3 className="mt-2 font-display text-3xl font-bold leading-tight">
            Walk into the <em className="font-serif font-bold italic text-primary">Himalayas</em>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-text">
            Expert-guided treks through rhododendron forests, terraced villages and high passes, planned around
            your pace and the season.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white">Start exploring</span>
            <span className="rounded-full border border-secondary px-4 py-2 text-xs font-semibold text-secondary">
              View field notes
            </span>
          </div>

          <div className="mt-5 rounded-xl border border-border bg-surface p-3 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-full bg-accent-light px-2 py-0.5 text-xs font-semibold text-secondary-dark">
                  Best seller
                </span>
                <h4 className="mt-1.5 font-heading text-base font-semibold">Mardi Himal Trek</h4>
              </div>
              <span className="text-sm font-bold text-primary-dark">$680</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-text-muted">
              Seven days on a quiet ridge trail with close views of Machapuchare.
            </p>
            <p className="mt-2 rounded-lg bg-surface-alt px-2 py-1 font-mono text-xs text-text-muted">
              28.53°N · 83.88°E · 4,500 m
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5 text-xs font-semibold text-white">
            <span className="rounded-full bg-success px-2 py-0.5">Confirmed</span>
            <span className="rounded-full bg-warning px-2 py-0.5">Pending</span>
            <span className="rounded-full bg-error px-2 py-0.5">Cancelled</span>
          </div>
        </div>

        <div className="bg-footer px-4 py-3 text-xs text-footer-text">
          <span className="font-heading font-semibold">Green Compass Treks</span>
          <span className="opacity-70"> · Lakeside, Pokhara</span>
        </div>
      </div>
    </div>
  );
}

function ContrastChecks({ colors }: { colors: ThemeColors }) {
  const checks = [
    { label: "Button text on primary", fg: "#ffffff", bg: colors.primary },
    { label: "Body text on background", fg: colors.text, bg: colors.background },
    { label: "Muted text on surface", fg: colors["text-muted"], bg: colors.surface },
    { label: "Footer text on footer", fg: colors["footer-text"], bg: colors.footer },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-800">Readability</h3>
      <p className="mt-0.5 text-xs text-slate-500">
        WCAG contrast. Normal text needs 4.5:1; large or bold text needs 3:1.
      </p>
      <ul className="mt-3 space-y-2">
        {checks.map((check) => {
          const ratio = contrastRatio(check.fg, check.bg);
          const [badge, badgeClass] =
            ratio >= 4.5 ? ["AA", "bg-emerald-50 text-emerald-700"]
            : ratio >= 3 ? ["Large text", "bg-amber-50 text-amber-700"]
            : ["Too low", "bg-red-50 text-red-700"];
          return (
            <li key={check.label} className="flex items-center gap-3">
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 text-xs font-bold"
                style={{ backgroundColor: check.bg, color: check.fg }}
              >
                Aa
              </span>
              <span className="min-w-0 flex-1 truncate text-xs text-slate-600">{check.label}</span>
              <span className="font-mono text-xs text-slate-500">{ratio.toFixed(1)}:1</span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeClass}`}>{badge}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
