import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import path from "path";
import {
  DEFAULT_THEME,
  DEFAULT_THEME_COLORS,
  SAME_AS_BODY,
  THEME_PRESETS,
  contrastRatio,
  fontStack,
  parseTheme,
  sanitizeTheme,
  serializeTheme,
  shadesOf,
  themeToCss,
  themeVariables,
} from "@/lib/theme";

const families = { inter: "'Inter', 'Inter Fallback'", lora: "'Lora', 'Lora Fallback'" };

describe("theme defaults", () => {
  it("match the @theme block in app/globals.css", () => {
    const css = readFileSync(path.resolve(__dirname, "../../app/globals.css"), "utf8");
    const block = css.match(/@theme\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
    const declared = Object.fromEntries(
      [...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()])
    );

    for (const [token, hex] of Object.entries(DEFAULT_THEME_COLORS)) {
      expect(declared[`color-${token}`], `--color-${token}`).toBe(hex);
    }
    for (const [slot, choice] of Object.entries(DEFAULT_THEME.fonts)) {
      expect(declared[`font-${slot}`], `--font-${slot}`).toBe(fontStack(choice, {}));
    }
  });

  it("produce no CSS and nothing to store", () => {
    expect(themeToCss(DEFAULT_THEME, families)).toBe("");
    expect(serializeTheme(DEFAULT_THEME)).toBeNull();
  });

  it("start the preset list with the default palette", () => {
    expect(THEME_PRESETS[0].colors).toEqual(DEFAULT_THEME_COLORS);
  });
});

describe("sanitizeTheme", () => {
  it("keeps valid colors and normalizes their case and short form", () => {
    const theme = sanitizeTheme({ colors: { primary: "#1D6FD8", footer: "#abc" } });
    expect(theme.colors.primary).toBe("#1d6fd8");
    expect(theme.colors.footer).toBe("#aabbcc");
    expect(theme.colors.secondary).toBe(DEFAULT_THEME_COLORS.secondary);
  });

  it("drops values that could break out of the stylesheet", () => {
    const theme = sanitizeTheme({
      colors: { primary: "red;}</style><script>alert(1)</script>", "not-a-token": "#ffffff" },
      fonts: { sans: "'Comic Sans'; color: red", mono: 42 },
    });
    expect(theme).toEqual(DEFAULT_THEME);
  });

  it("only lets headings follow the body font", () => {
    expect(sanitizeTheme({ fonts: { heading: SAME_AS_BODY } }).fonts.heading).toBe(SAME_AS_BODY);
    expect(sanitizeTheme({ fonts: { display: SAME_AS_BODY } }).fonts.display).toBe(DEFAULT_THEME.fonts.display);
  });

  it("falls back to the defaults for missing or malformed stored JSON", () => {
    expect(parseTheme(null)).toEqual(DEFAULT_THEME);
    expect(parseTheme("{not json")).toEqual(DEFAULT_THEME);
  });
});

describe("theme CSS", () => {
  const theme = sanitizeTheme({ colors: { primary: "#1d6fd8" }, fonts: { sans: "inter", heading: "lora" } });

  it("overrides only the values that differ from the defaults", () => {
    expect(themeToCss(theme, families)).toBe(
      ":root{--color-primary:#1d6fd8;" +
        "--font-sans:'Inter', 'Inter Fallback', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;" +
        "--font-heading:'Lora', 'Lora Fallback', ui-serif, Georgia, Cambria, \"Times New Roman\", Times, serif}"
    );
  });

  it("round-trips through storage", () => {
    expect(parseTheme(serializeTheme(theme))).toEqual(theme);
    expect(JSON.parse(serializeTheme(theme)!)).toEqual({
      colors: { primary: "#1d6fd8" },
      fonts: { sans: "inter", heading: "lora" },
      sizes: {},
    });
  });

  it("gives the preview every variable", () => {
    const variables = themeVariables(DEFAULT_THEME, families);
    expect(variables["--color-footer-text"]).toBe(DEFAULT_THEME_COLORS["footer-text"]);
    expect(variables["--font-heading"]).toBe("var(--font-sans)");
  });
});

describe("font sizes", () => {
  it("keeps whole percentages inside the allowed range", () => {
    const theme = sanitizeTheme({ sizes: { sans: 112.4, heading: 400, display: 10, serif: "120", mono: Number.NaN } });
    expect(theme.sizes).toEqual({ sans: 112, heading: 150, display: 75, serif: 100, mono: 100 });
  });

  it("are written as multipliers the stylesheet reads", () => {
    const theme = sanitizeTheme({ sizes: { sans: 110, heading: 125 } });
    expect(themeToCss(theme, families)).toBe(":root{--type-scale-sans:1.1;--type-scale-heading:1.25}");
    expect(themeVariables(theme, families)["--type-scale-display"]).toBe("1");
    expect(parseTheme(serializeTheme(theme))).toEqual(theme);
  });
});

describe("built-in fonts", () => {
  it("need no download", () => {
    expect(fontStack("arial", {})).toBe('Arial, "Helvetica Neue", Helvetica, sans-serif');
    expect(fontStack("times-new-roman", {})).toBe('"Times New Roman", Times, serif');
    expect(themeToCss(sanitizeTheme({ fonts: { sans: "arial" } }), {})).toContain("--font-sans:Arial,");
  });
});

describe("color helpers", () => {
  it("computes WCAG contrast", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrastRatio("#ffffff", "#ffffff")).toBeCloseTo(1, 5);
  });

  it("makes a darker and a lighter shade", () => {
    const { dark, light } = shadesOf(DEFAULT_THEME_COLORS.primary);
    expect(contrastRatio(dark, "#ffffff")).toBeGreaterThan(contrastRatio(DEFAULT_THEME_COLORS.primary, "#ffffff"));
    expect(contrastRatio(light, "#ffffff")).toBeLessThan(contrastRatio(DEFAULT_THEME_COLORS.primary, "#ffffff"));
  });
});
