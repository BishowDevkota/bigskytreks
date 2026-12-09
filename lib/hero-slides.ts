/**
 * Home page hero carousel, edited in Admin → Page Manager → Home and stored in
 * pageContent.home.hero alongside the globe hero's fields:
 *
 *   { carouselEnabled: boolean, slideInterval: number, slides: HeroSlide[] }
 *
 * The carousel replaces the globe hero while it is enabled and has at least
 * one slide that can be shown (a photo and a title, see isShowableSlide).
 * Unfinished slides are still stored, so an admin who uploads a photo and
 * saves before writing the text does not lose the slide.
 */

export interface HeroSlideCta {
  label: string;
  href: string;
}

export interface HeroSlide {
  /** Stable key, so a reorder never mixes up a slide's pending image upload. */
  id: string;
  /** Cloudinary public ID (or a full image URL). */
  image: string;
  eyebrow: string;
  title: string;
  /** Shown after the title in the accent style. */
  titleHighlight: string;
  description: string;
  primaryCta: HeroSlideCta;
  secondaryCta: HeroSlideCta;
}

export interface HeroCarousel {
  enabled: boolean;
  /** Seconds each slide stays before the next one. */
  interval: number;
  slides: HeroSlide[];
}

export const MAX_HERO_SLIDES = 8;
export const SLIDE_INTERVAL_MIN = 4;
export const SLIDE_INTERVAL_MAX = 15;
export const SLIDE_INTERVAL_DEFAULT = 7;

export function newHeroSlide(): HeroSlide {
  return {
    id: `slide-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    image: "",
    eyebrow: "",
    title: "",
    titleHighlight: "",
    description: "",
    primaryCta: { label: "", href: "" },
    secondaryCta: { label: "", href: "" },
  };
}

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** A site path ("/trekking/...") or an http(s) URL; anything else is dropped. */
function safeHref(value: unknown): string {
  const href = text(value, 500);
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  return /^https?:\/\//i.test(href) ? href : "";
}

function cta(value: unknown): HeroSlideCta {
  const source = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const label = text(source.label, 40);
  const href = safeHref(source.href);
  // A button needs both; half of one renders as a dead link or an empty pill.
  return label && href ? { label, href } : { label: "", href: "" };
}

/** Untrusted input (a form post, a stored row) → slides safe to render. */
export function sanitizeHeroSlides(input: unknown): HeroSlide[] {
  if (!Array.isArray(input)) return [];
  const slides: HeroSlide[] = [];
  for (const raw of input) {
    if (!raw || typeof raw !== "object") continue;
    const s = raw as Record<string, unknown>;
    const image = text(s.image, 300);
    const title = text(s.title, 120);
    // Only a slide with neither is dropped; a half-finished one is kept as a draft.
    if (!image && !title) continue;
    slides.push({
      id: text(s.id, 60) || `slide-${slides.length + 1}`,
      image,
      eyebrow: text(s.eyebrow, 60),
      title,
      titleHighlight: text(s.titleHighlight, 60),
      description: text(s.description, 300),
      primaryCta: cta(s.primaryCta),
      secondaryCta: cta(s.secondaryCta),
    });
    if (slides.length === MAX_HERO_SLIDES) break;
  }
  return slides;
}

/** A slide the carousel can render: it needs a photo and a title. */
export function isShowableSlide(slide: HeroSlide): boolean {
  return Boolean(slide.image && slide.title);
}

export function sanitizeSlideInterval(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return SLIDE_INTERVAL_DEFAULT;
  return Math.min(SLIDE_INTERVAL_MAX, Math.max(SLIDE_INTERVAL_MIN, Math.round(n)));
}

/** The carousel settings stored on pageContent.home.hero. */
export function readHeroCarousel(hero: unknown): HeroCarousel {
  const source = (hero && typeof hero === "object" ? hero : {}) as Record<string, unknown>;
  return {
    enabled: source.carouselEnabled === true,
    interval: sanitizeSlideInterval(source.slideInterval),
    slides: sanitizeHeroSlides(source.slides),
  };
}
