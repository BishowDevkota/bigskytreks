"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import * as m from "framer-motion/m";
import { SearchBar } from "@/components/search/SearchBar";
import { EASE_OUT } from "@/components/motion/presets";
import { CLOUDINARY_CLOUD_NAME } from "@/lib/cloudinary-url";
import type { HeroSlide } from "@/lib/hero-slides";

function slideImageUrl(image: string): string {
  return /^https?:\/\//i.test(image)
    ? image
    : `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/c_fill,w_1920,q_auto,f_auto/${image}`;
}

/**
 * Home page hero carousel. Slides come from Admin → Page Manager → Home.
 *
 * It advances every `interval` seconds and holds while the pointer is over it
 * or focus is inside it; the dots at the bottom pick a slide. Visitors who ask
 * for reduced motion get no autoplay and no zoom.
 */
export function HeroSlider({ slides, interval }: { slides: HeroSlide[]; interval: number }) {
  const count = slides.length;
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();
  // A photo is mounted once its slide is current or next, then kept. The
  // crossfade never waits on the network, and slides nobody reaches are never
  // downloaded.
  const [loaded, setLoaded] = useState(() => new Set([0, 1 % count]));
  const pointerStart = useRef<number | null>(null);

  const go = useCallback(
    (index: number) => {
      const next = (index + count) % count;
      const after = (next + 1) % count;
      setActive(next);
      setLoaded((prev) => (prev.has(next) && prev.has(after) ? prev : new Set([...prev, next, after])));
    },
    [count]
  );

  const running = count > 1 && !reduceMotion && !hovered && !focused;
  // Each slide (or each resume) gets a full interval before the next one.
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => go(active + 1), interval * 1000);
    return () => clearTimeout(timer);
  }, [active, running, interval, go]);

  const slide = slides[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured journeys"
      className="relative isolate flex min-h-[clamp(540px,82svh,880px)] bg-secondary-dark text-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (count < 2 || (e.target as HTMLElement).closest("input, textarea")) return;
        if (e.key === "ArrowLeft") go(active - 1);
        if (e.key === "ArrowRight") go(active + 1);
      }}
      onPointerDown={(e) => {
        if (e.pointerType === "touch") pointerStart.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (pointerStart.current === null) return;
        const dx = e.clientX - pointerStart.current;
        pointerStart.current = null;
        if (Math.abs(dx) > 50 && count > 1) go(active + (dx < 0 ? 1 : -1));
      }}
    >
      {/* Photos. Their own clipping box, so the search dropdown can still hang below the hero. */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {slides.map((s, i) =>
          loaded.has(i) ? (
            <div
              key={s.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
            >
              <div
                className="absolute inset-0"
                style={
                  i === active && !reduceMotion
                    ? { animation: `hero-zoom ${interval + 2}s ease-out forwards` }
                    : undefined
                }
              >
                <Image src={slideImageUrl(s.image)} alt="" fill sizes="100vw" preload={i === 0} className="object-cover" />
              </div>
            </div>
          ) : null
        )}
        {/* Darken the left and the bottom, where the text and controls sit. */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/5" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
      </div>

      {/* Text */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-end px-4 pb-28 pt-24 sm:px-6 sm:pb-32 lg:px-8">
        <div className="max-w-[720px]" aria-live={running ? "off" : "polite"}>
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${active + 1} of ${count}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              {slide.eyebrow && (
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:text-sm">
                  {slide.eyebrow}
                </p>
              )}
              {/* Only the current slide's text is on the page (AnimatePresence
                  waits for the old one to leave), so the page always has
                  exactly one h1: the slide being shown. */}
              <h1 className="font-display text-[calc(2.5rem*var(--type-scale,1))] font-bold leading-[1.05] tracking-[-0.02em] text-white sm:text-6xl lg:text-[calc(4.5rem*var(--type-scale,1))]">
                {slide.title}
                {slide.titleHighlight && (
                  <>
                    {" "}
                    <em className="font-serif font-bold italic text-accent">{slide.titleHighlight}</em>
                  </>
                )}
              </h1>
              {slide.description && (
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{slide.description}</p>
              )}
              {(slide.primaryCta.href || slide.secondaryCta.href) && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {slide.primaryCta.href && (
                    <Link
                      href={slide.primaryCta.href}
                      className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-colors hover:bg-primary-dark"
                    >
                      {slide.primaryCta.label}
                    </Link>
                  )}
                  {slide.secondaryCta.href && (
                    <Link
                      href={slide.secondaryCta.href}
                      className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                      {slide.secondaryCta.label}
                    </Link>
                  )}
                </div>
              )}
            </m.div>
          </AnimatePresence>
          <div className="mt-8 max-w-[480px]">
            <SearchBar />
          </div>
        </div>
      </div>

      {/* The motto, the same on every slide, bottom right. On phones it sits just
          above the dots so the two can't collide; from sm up it shares their row. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-14 z-20 sm:bottom-8">
        <p className="mx-auto flex h-8 w-full max-w-7xl items-center justify-end gap-3 px-4 font-serif text-sm italic tracking-wide text-white/85 sm:px-6 sm:text-base lg:px-8">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          I trek, therefore I am
        </p>
      </div>

      {/* One dot per slide, centred at the bottom. The current one stretches into a pill. */}
      {count > 1 && (
        <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center pb-6 sm:pb-8">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1} of ${count}: ${s.title}`}
              aria-current={i === active ? "true" : undefined}
              // The button is the 32px tap target; the dot inside is what shows.
              className="group flex h-8 cursor-pointer items-center justify-center px-1.5"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-white" : "w-2.5 bg-white/50 group-hover:bg-white/80"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
