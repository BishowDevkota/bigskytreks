import { describe, it, expect } from "vitest";
import {
  MAX_HERO_SLIDES,
  SLIDE_INTERVAL_DEFAULT,
  SLIDE_INTERVAL_MAX,
  SLIDE_INTERVAL_MIN,
  isShowableSlide,
  readHeroCarousel,
  sanitizeHeroSlides,
  sanitizeSlideInterval,
} from "@/lib/hero-slides";

const slide = (extra: Record<string, unknown> = {}) => ({
  id: "a",
  image: "big-sky-treks/photo",
  title: "Annapurna Base Camp",
  ...extra,
});

describe("sanitizeHeroSlides", () => {
  it("keeps half-finished slides as drafts and drops blank ones", () => {
    const slides = sanitizeHeroSlides([slide(), slide({ image: "" }), slide({ title: "  " }), slide({ image: "", title: "" }), null, "x"]);
    expect(slides).toHaveLength(3);
    expect(slides.map(isShowableSlide)).toEqual([true, false, false]);
  });

  it("fills missing text with empty strings and trims", () => {
    const [s] = sanitizeHeroSlides([slide({ eyebrow: "  Annapurna Region  ", description: 42 })]);
    expect(s.eyebrow).toBe("Annapurna Region");
    expect(s.description).toBe("");
    expect(s.titleHighlight).toBe("");
  });

  it("keeps only site paths and http(s) links on buttons", () => {
    const [s] = sanitizeHeroSlides([
      slide({
        primaryCta: { label: "View the trek", href: "/trekking/annapurna-base-camp-trek" },
        secondaryCta: { label: "Evil", href: "javascript:alert(1)" },
      }),
      slide({ primaryCta: { label: "Other site", href: "//evil.example" } }),
      slide({ primaryCta: { label: "Partner", href: "https://example.com/page" } }),
    ]).slice(0, 1);
    expect(s.primaryCta).toEqual({ label: "View the trek", href: "/trekking/annapurna-base-camp-trek" });
    expect(s.secondaryCta).toEqual({ label: "", href: "" });

    const slides = sanitizeHeroSlides([
      slide({ primaryCta: { label: "Other site", href: "//evil.example" } }),
      slide({ primaryCta: { label: "Partner", href: "https://example.com/page" } }),
    ]);
    expect(slides[0].primaryCta.href).toBe("");
    expect(slides[1].primaryCta.href).toBe("https://example.com/page");
  });

  it("drops a button that has a link but no label", () => {
    const [s] = sanitizeHeroSlides([slide({ primaryCta: { label: "", href: "/contact" } })]);
    expect(s.primaryCta).toEqual({ label: "", href: "" });
  });

  it(`keeps at most ${MAX_HERO_SLIDES} slides`, () => {
    const many = Array.from({ length: MAX_HERO_SLIDES + 3 }, (_, i) => slide({ id: `s${i}` }));
    expect(sanitizeHeroSlides(many)).toHaveLength(MAX_HERO_SLIDES);
  });
});

describe("carousel settings", () => {
  it("clamps the interval and falls back to the default", () => {
    expect(sanitizeSlideInterval(1)).toBe(SLIDE_INTERVAL_MIN);
    expect(sanitizeSlideInterval(99)).toBe(SLIDE_INTERVAL_MAX);
    expect(sanitizeSlideInterval("8")).toBe(8);
    expect(sanitizeSlideInterval("soon")).toBe(SLIDE_INTERVAL_DEFAULT);
  });

  it("is only enabled when explicitly switched on", () => {
    expect(readHeroCarousel({ carouselEnabled: "true", slides: [slide()] }).enabled).toBe(false);
    expect(readHeroCarousel({ carouselEnabled: true, slides: [slide()] }).enabled).toBe(true);
    expect(readHeroCarousel(undefined)).toEqual({ enabled: false, interval: SLIDE_INTERVAL_DEFAULT, slides: [] });
  });
});
