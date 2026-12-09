/**
 * Site theme: the colors, fonts and font sizes edited on the admin
 * "Layout & Theme" page.
 *
 * app/globals.css declares every token in its `@theme` block, and Tailwind
 * builds the utilities (bg-primary, text-text-muted, font-display, …) as
 * references to those CSS variables. The values there are the defaults below.
 * A saved theme overrides them with a `:root` rule the root layout renders, so
 * a change goes live without a rebuild.
 *
 * Nothing here imports next/font: the Google fonts are loaded in
 * lib/theme-fonts.ts, and their generated font-family names are passed in.
 */

// ==============================
// COLORS
// ==============================

/** The defaults — keep in step with the `@theme` block in app/globals.css. */
export const DEFAULT_THEME_COLORS = {
  background: "#f8f9fc",
  foreground: "#1b2032",
  primary: "#46578d",
  "primary-dark": "#34426f",
  "primary-light": "#6e82c4",
  secondary: "#3a455f",
  "secondary-dark": "#252d41",
  "secondary-light": "#67738e",
  accent: "#cad2ec",
  "accent-dark": "#a8b4dc",
  "accent-light": "#e7ebf9",
  surface: "#ffffff",
  "surface-alt": "#f1f3f8",
  border: "#dee2ed",
  text: "#293042",
  "text-muted": "#646c82",
  success: "#16a34a",
  error: "#dc2626",
  warning: "#f59e0b",
  footer: "#1b213c",
  "footer-text": "#f8f9fc",
} as const;

export type ThemeColorToken = keyof typeof DEFAULT_THEME_COLORS;
export type ThemeColors = Record<ThemeColorToken, string>;

const COLOR_TOKENS = Object.keys(DEFAULT_THEME_COLORS) as ThemeColorToken[];

export interface ThemeColorGroup {
  id: string;
  label: string;
  description: string;
  tokens: { key: ThemeColorToken; label: string; hint: string }[];
  /** The token the group's darker and lighter shades are generated from. */
  shadesFrom?: ThemeColorToken;
}

export const THEME_COLOR_GROUPS: ThemeColorGroup[] = [
  {
    id: "page",
    label: "Page",
    description: "The canvas behind every page and its strongest text.",
    tokens: [
      { key: "background", label: "Background", hint: "Page background" },
      { key: "foreground", label: "Foreground", hint: "Headings and strong text" },
    ],
  },
  {
    id: "primary",
    label: "Primary (brand)",
    description: "Buttons, links, highlights and active states.",
    shadesFrom: "primary",
    tokens: [
      { key: "primary", label: "Primary", hint: "Main brand color" },
      { key: "primary-dark", label: "Primary dark", hint: "Hover and pressed states" },
      { key: "primary-light", label: "Primary light", hint: "Gradients and soft highlights" },
    ],
  },
  {
    id: "secondary",
    label: "Secondary",
    description: "Supporting color for outlines, icons and section accents.",
    shadesFrom: "secondary",
    tokens: [
      { key: "secondary", label: "Secondary", hint: "Supporting brand color" },
      { key: "secondary-dark", label: "Secondary dark", hint: "Deep accents and shadows" },
      { key: "secondary-light", label: "Secondary light", hint: "Soft secondary tints" },
    ],
  },
  {
    id: "accent",
    label: "Accent",
    description: "Soft fills behind badges, chips and hover states.",
    shadesFrom: "accent",
    tokens: [
      { key: "accent", label: "Accent", hint: "Badge and chip fill" },
      { key: "accent-dark", label: "Accent dark", hint: "Accent borders" },
      { key: "accent-light", label: "Accent light", hint: "Hover backgrounds" },
    ],
  },
  {
    id: "surface",
    label: "Surfaces",
    description: "Cards, panels and the lines between them.",
    tokens: [
      { key: "surface", label: "Surface", hint: "Cards, header and panels" },
      { key: "surface-alt", label: "Surface alt", hint: "Alternate rows and inset panels" },
      { key: "border", label: "Border", hint: "Dividers and outlines" },
    ],
  },
  {
    id: "text",
    label: "Text",
    description: "Body copy and secondary information.",
    tokens: [
      { key: "text", label: "Text", hint: "Body copy" },
      { key: "text-muted", label: "Muted text", hint: "Captions, meta and hints" },
    ],
  },
  {
    id: "status",
    label: "Status",
    description: "Success, error and warning messages.",
    tokens: [
      { key: "success", label: "Success", hint: "Confirmations" },
      { key: "error", label: "Error", hint: "Errors and destructive actions" },
      { key: "warning", label: "Warning", hint: "Warnings and pending states" },
    ],
  },
  {
    id: "footer",
    label: "Footer",
    description: "The site footer.",
    tokens: [
      { key: "footer", label: "Footer", hint: "Footer background" },
      { key: "footer-text", label: "Footer text", hint: "Text on the footer" },
    ],
  },
];

const STATUS_COLORS = {
  success: "#16a34a",
  error: "#dc2626",
  warning: "#f59e0b",
} as const;

export interface ThemePreset {
  id: string;
  label: string;
  colors: ThemeColors;
}

/** Ready-made palettes. The first is the site's default. */
export const THEME_PRESETS: ThemePreset[] = [
  { id: "indigo-ridge", label: "Indigo Ridge", colors: { ...DEFAULT_THEME_COLORS } },
  {
    // The site's original green palette.
    id: "green-compass",
    label: "Green Compass",
    colors: {
      background: "#f7faf8",
      foreground: "#1f2937",
      primary: "#00a671",
      "primary-dark": "#00885d",
      "primary-light": "#00e198",
      secondary: "#365c50",
      "secondary-dark": "#24483d",
      "secondary-light": "#5f8277",
      accent: "#b8ead8",
      "accent-dark": "#8ed5bc",
      "accent-light": "#dcf7ed",
      surface: "#ffffff",
      "surface-alt": "#f1f7f4",
      border: "#dce9e4",
      text: "#263832",
      "text-muted": "#647872",
      ...STATUS_COLORS,
      footer: "#163b31",
      "footer-text": "#f7faf8",
    },
  },
  {
    id: "himalayan-blue",
    label: "Himalayan Blue",
    colors: {
      background: "#f6f9fc",
      foreground: "#1e293b",
      primary: "#1d6fd8",
      "primary-dark": "#1758ad",
      "primary-light": "#4f95ec",
      secondary: "#2f4a6b",
      "secondary-dark": "#1f3550",
      "secondary-light": "#5a7596",
      accent: "#c9defa",
      "accent-dark": "#9fc3f2",
      "accent-light": "#e6f0fd",
      surface: "#ffffff",
      "surface-alt": "#eff4fa",
      border: "#d9e3ef",
      text: "#243447",
      "text-muted": "#64748b",
      ...STATUS_COLORS,
      footer: "#14263d",
      "footer-text": "#f6f9fc",
    },
  },
  {
    id: "sunset-trail",
    label: "Sunset Trail",
    colors: {
      background: "#fcf8f5",
      foreground: "#2b1d16",
      primary: "#c4531f",
      "primary-dark": "#a14318",
      "primary-light": "#ec7a42",
      secondary: "#6b4434",
      "secondary-dark": "#4e3026",
      "secondary-light": "#8f6a5a",
      accent: "#f6d6c4",
      "accent-dark": "#eeb898",
      "accent-light": "#fbebe2",
      surface: "#ffffff",
      "surface-alt": "#f8f1ec",
      border: "#eddfd5",
      text: "#3b2a22",
      "text-muted": "#7d6a60",
      ...STATUS_COLORS,
      footer: "#3a2119",
      "footer-text": "#fcf8f5",
    },
  },
  {
    id: "rhododendron",
    label: "Rhododendron",
    colors: {
      background: "#fcf7f8",
      foreground: "#2a1a1f",
      primary: "#c0284f",
      "primary-dark": "#9d1f40",
      "primary-light": "#e2557a",
      secondary: "#5c3a46",
      "secondary-dark": "#422832",
      "secondary-light": "#84626e",
      accent: "#f5cfda",
      "accent-dark": "#eba8bb",
      "accent-light": "#fbe8ee",
      surface: "#ffffff",
      "surface-alt": "#f8eff2",
      border: "#efdde3",
      text: "#35242a",
      "text-muted": "#7a6870",
      ...STATUS_COLORS,
      footer: "#3a1822",
      "footer-text": "#fcf7f8",
    },
  },
  {
    id: "glacier",
    label: "Glacier",
    colors: {
      background: "#f7f9fa",
      foreground: "#1f2933",
      primary: "#0f8a9d",
      "primary-dark": "#0b6f7f",
      "primary-light": "#2fb5c9",
      secondary: "#3d5560",
      "secondary-dark": "#2a3e47",
      "secondary-light": "#687f8a",
      accent: "#c3e7ec",
      "accent-dark": "#96d3dc",
      "accent-light": "#e2f4f6",
      surface: "#ffffff",
      "surface-alt": "#f0f5f6",
      border: "#dbe5e8",
      text: "#26363d",
      "text-muted": "#66777e",
      ...STATUS_COLORS,
      footer: "#17313a",
      "footer-text": "#f7f9fa",
    },
  },
];

// ==============================
// FONTS
// ==============================

const SANS_FALLBACK = 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const SERIF_FALLBACK = 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif';
const MONO_FALLBACK = '"SFMono-Regular", Consolas, "Liberation Mono", monospace';

export type ThemeFontCategory = "sans" | "serif" | "mono";

export interface ThemeFont {
  id: string;
  label: string;
  category: ThemeFontCategory;
  /** Loaded through next/font in lib/theme-fonts.ts. */
  google?: true;
  /** The full font-family value of a font the browser already has. */
  stack?: string;
}

export const THEME_FONTS = [
  // Built-in stacks: fonts devices already have, nothing to download. The
  // system stacks are the site's defaults.
  { id: "system-sans", label: "System sans-serif", category: "sans", stack: `Inter, ${SANS_FALLBACK}` },
  { id: "arial", label: "Arial", category: "sans", stack: 'Arial, "Helvetica Neue", Helvetica, sans-serif' },
  { id: "system-serif", label: "System serif", category: "serif", stack: SERIF_FALLBACK },
  { id: "times-new-roman", label: "Times New Roman", category: "serif", stack: '"Times New Roman", Times, serif' },
  { id: "system-mono", label: "System monospace", category: "mono", stack: MONO_FALLBACK },
  // Google fonts, self-hosted by next/font.
  { id: "inter", label: "Inter", category: "sans", google: true },
  { id: "poppins", label: "Poppins", category: "sans", google: true },
  { id: "montserrat", label: "Montserrat", category: "sans", google: true },
  { id: "open-sans", label: "Open Sans", category: "sans", google: true },
  { id: "lato", label: "Lato", category: "sans", google: true },
  { id: "dm-sans", label: "DM Sans", category: "sans", google: true },
  { id: "manrope", label: "Manrope", category: "sans", google: true },
  { id: "nunito", label: "Nunito", category: "sans", google: true },
  { id: "plus-jakarta-sans", label: "Plus Jakarta Sans", category: "sans", google: true },
  { id: "raleway", label: "Raleway", category: "sans", google: true },
  { id: "playfair-display", label: "Playfair Display", category: "serif", google: true },
  { id: "merriweather", label: "Merriweather", category: "serif", google: true },
  { id: "lora", label: "Lora", category: "serif", google: true },
  { id: "cormorant-garamond", label: "Cormorant Garamond", category: "serif", google: true },
  { id: "fraunces", label: "Fraunces", category: "serif", google: true },
  { id: "libre-baskerville", label: "Libre Baskerville", category: "serif", google: true },
  { id: "eb-garamond", label: "EB Garamond", category: "serif", google: true },
  { id: "jetbrains-mono", label: "JetBrains Mono", category: "mono", google: true },
  { id: "fira-code", label: "Fira Code", category: "mono", google: true },
] as const satisfies readonly ThemeFont[];

export type ThemeFontId = (typeof THEME_FONTS)[number]["id"];
export type GoogleFontId = Extract<(typeof THEME_FONTS)[number], { google: true }>["id"];
/** next/font's generated font-family for each Google font. */
export type GoogleFontFamilies = Record<GoogleFontId, string>;

/** Headings can follow the body font instead of naming one of their own. */
export const SAME_AS_BODY = "same-as-body";

export const THEME_FONT_SLOTS = [
  { key: "sans", label: "Body", hint: "Paragraphs, navigation, buttons and forms — most of the site." },
  { key: "heading", label: "Headings", hint: "Page and section headings (h1–h6)." },
  { key: "display", label: "Display", hint: "The large title in the home page hero." },
  { key: "serif", label: "Serif accents", hint: "The italic highlight in the hero and trek page titles." },
  { key: "mono", label: "Monospace", hint: "Small coordinate-style labels and code." },
] as const;

export type ThemeFontSlot = (typeof THEME_FONT_SLOTS)[number]["key"];
export type ThemeFontChoice = ThemeFontId | typeof SAME_AS_BODY;
export type ThemeFonts = Record<ThemeFontSlot, ThemeFontChoice>;

/** The defaults — keep in step with the `@theme` block in app/globals.css. */
export const DEFAULT_THEME_FONTS: ThemeFonts = {
  sans: "system-sans",
  heading: SAME_AS_BODY,
  display: "system-serif",
  serif: "system-serif",
  mono: "system-mono",
};

/**
 * Each font's text size, as a percentage of the size the design uses (100).
 * The text-* utilities multiply by it — see "Font sizes" in app/globals.css.
 */
export type ThemeFontSizes = Record<ThemeFontSlot, number>;

export const FONT_SIZE_MIN = 75;
export const FONT_SIZE_MAX = 150;
export const FONT_SIZE_STEP = 5;

export const DEFAULT_THEME_FONT_SIZES: ThemeFontSizes = {
  sans: 100,
  heading: 100,
  display: 100,
  serif: 100,
  mono: 100,
};

const FONT_SLOTS = THEME_FONT_SLOTS.map((slot) => slot.key) as ThemeFontSlot[];
const FONTS_BY_ID = new Map<string, ThemeFont>(THEME_FONTS.map((font) => [font.id, font]));

const CATEGORY_FALLBACK: Record<ThemeFontCategory, string> = {
  sans: SANS_FALLBACK,
  serif: SERIF_FALLBACK,
  mono: MONO_FALLBACK,
};

/** The CSS font-family value for a font choice. */
export function fontStack(choice: ThemeFontChoice, families: Partial<GoogleFontFamilies>): string {
  if (choice === SAME_AS_BODY) return "var(--font-sans)";
  const font = FONTS_BY_ID.get(choice);
  if (!font) return SANS_FALLBACK;
  if (font.stack) return font.stack;
  const family = families[choice as GoogleFontId];
  return family ? `${family}, ${CATEGORY_FALLBACK[font.category]}` : CATEGORY_FALLBACK[font.category];
}

// ==============================
// THEME
// ==============================

export interface SiteTheme {
  colors: ThemeColors;
  fonts: ThemeFonts;
  sizes: ThemeFontSizes;
}

export const DEFAULT_THEME: SiteTheme = {
  colors: { ...DEFAULT_THEME_COLORS },
  fonts: { ...DEFAULT_THEME_FONTS },
  sizes: { ...DEFAULT_THEME_FONT_SIZES },
};

/** "#ABC" or "#aabbcc" → "#aabbcc"; anything else → null. */
export function normalizeHex(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const hex = value.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(hex)) return hex;
  if (/^#[0-9a-f]{3}$/.test(hex)) return `#${[...hex.slice(1)].map((c) => c + c).join("")}`;
  return null;
}

function isFontChoice(slot: ThemeFontSlot, value: unknown): value is ThemeFontChoice {
  if (value === SAME_AS_BODY) return slot === "heading";
  return typeof value === "string" && FONTS_BY_ID.has(value);
}

/** A whole-number percentage within the allowed range, or null. */
function fontSize(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  return Math.min(FONT_SIZE_MAX, Math.max(FONT_SIZE_MIN, Math.round(value)));
}

/**
 * Turn untrusted input (a request body, a stored row) into a complete theme.
 * Unknown keys are dropped and invalid values fall back to the defaults, so
 * the result is always safe to write into a stylesheet.
 */
export function sanitizeTheme(input: unknown): SiteTheme {
  const source = (input && typeof input === "object" ? input : {}) as {
    colors?: Record<string, unknown>;
    fonts?: Record<string, unknown>;
    sizes?: Record<string, unknown>;
  };
  const colors = { ...DEFAULT_THEME_COLORS } as ThemeColors;
  const fonts = { ...DEFAULT_THEME_FONTS };
  const sizes = { ...DEFAULT_THEME_FONT_SIZES };

  for (const token of COLOR_TOKENS) {
    const hex = normalizeHex(source.colors?.[token]);
    if (hex) colors[token] = hex;
  }
  for (const slot of FONT_SLOTS) {
    const choice = source.fonts?.[slot];
    if (isFontChoice(slot, choice)) fonts[slot] = choice;
    const size = fontSize(source.sizes?.[slot]);
    if (size !== null) sizes[slot] = size;
  }
  return { colors, fonts, sizes };
}

/** Read the JSON stored in siteSetting.theme. */
export function parseTheme(raw: string | null | undefined): SiteTheme {
  if (!raw) return sanitizeTheme(null);
  try {
    return sanitizeTheme(JSON.parse(raw));
  } catch {
    return sanitizeTheme(null);
  }
}

/** Only the values that differ from the defaults. */
function themeOverrides(theme: SiteTheme) {
  const colors = COLOR_TOKENS.filter((token) => theme.colors[token] !== DEFAULT_THEME_COLORS[token]);
  const fonts = FONT_SLOTS.filter((slot) => theme.fonts[slot] !== DEFAULT_THEME_FONTS[slot]);
  const sizes = FONT_SLOTS.filter((slot) => theme.sizes[slot] !== DEFAULT_THEME_FONT_SIZES[slot]);
  return { colors, fonts, sizes };
}

/**
 * The JSON to store: only the values that differ from the defaults, so tokens
 * nobody touched follow any later change to the defaults. Null when the theme
 * is the default.
 */
export function serializeTheme(theme: SiteTheme): string | null {
  const overrides = themeOverrides(theme);
  if (overrides.colors.length === 0 && overrides.fonts.length === 0 && overrides.sizes.length === 0) return null;
  return JSON.stringify({
    colors: Object.fromEntries(overrides.colors.map((token) => [token, theme.colors[token]])),
    fonts: Object.fromEntries(overrides.fonts.map((slot) => [slot, theme.fonts[slot]])),
    sizes: Object.fromEntries(overrides.sizes.map((slot) => [slot, theme.sizes[slot]])),
  });
}

/** The multiplier the stylesheet reads for a font's size: 110 → "1.1". */
function sizeScale(size: number): string {
  return String(size / 100);
}

/** Every theme variable — used to scope the admin preview to a draft theme. */
export function themeVariables(theme: SiteTheme, families: Partial<GoogleFontFamilies>): Record<string, string> {
  return {
    ...Object.fromEntries(COLOR_TOKENS.map((token) => [`--color-${token}`, theme.colors[token]])),
    ...Object.fromEntries(FONT_SLOTS.map((slot) => [`--font-${slot}`, fontStack(theme.fonts[slot], families)])),
    ...Object.fromEntries(FONT_SLOTS.map((slot) => [`--type-scale-${slot}`, sizeScale(theme.sizes[slot])])),
  };
}

/**
 * The `:root` rule that applies a theme over the stylesheet's defaults, or ""
 * for the default theme. Values come from sanitizeTheme and the font list, so
 * the result is safe to inline in a <style> tag.
 */
export function themeToCss(theme: SiteTheme, families: Partial<GoogleFontFamilies>): string {
  const overrides = themeOverrides(theme);
  const declarations = [
    ...overrides.colors.map((token) => `--color-${token}:${theme.colors[token]}`),
    ...overrides.fonts.map((slot) => `--font-${slot}:${fontStack(theme.fonts[slot], families)}`),
    ...overrides.sizes.map((slot) => `--type-scale-${slot}:${sizeScale(theme.sizes[slot])}`),
  ];
  return declarations.length > 0 ? `:root{${declarations.join(";")}}` : "";
}

// ==============================
// COLOR HELPERS (admin editor)
// ==============================

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function rgbToHex([r, g, b]: [number, number, number]): string {
  return `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;
}

function rgbToHsl([r, g, b]: [number, number, number]): [number, number, number] {
  const [rn, gn, bn] = [r / 255, g / 255, b / 255];
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h =
    max === rn ? (gn - bn) / d + (gn < bn ? 6 : 0)
    : max === gn ? (bn - rn) / d + 2
    : (rn - gn) / d + 4;
  return [h / 6, s, l];
}

function hslToRgb([h, s, l]: [number, number, number]): [number, number, number] {
  if (s === 0) return [l * 255, l * 255, l * 255];
  const hueToChannel = (p: number, q: number, t: number) => {
    const tt = t < 0 ? t + 1 : t > 1 ? t - 1 : t;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [hueToChannel(p, q, h + 1 / 3) * 255, hueToChannel(p, q, h) * 255, hueToChannel(p, q, h - 1 / 3) * 255];
}

/** A darker and a lighter shade of a color, for the -dark / -light tokens. */
export function shadesOf(hex: string): { dark: string; light: string } {
  const [h, s, l] = rgbToHsl(hexToRgb(hex));
  const clamp = (value: number) => Math.min(0.97, Math.max(0.03, value));
  return {
    dark: rgbToHex(hslToRgb([h, s, clamp(l - 0.07)])),
    light: rgbToHex(hslToRgb([h, s, clamp(l + 0.12)])),
  };
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const channel = c / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two colors, from 1 to 21. */
export function contrastRatio(a: string, b: string): number {
  const [lighter, darker] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
}
