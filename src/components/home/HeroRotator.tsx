"use client";

import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { HeroLoupe } from "./HeroLoupe";
import { HeroRedlines, type RedlineRole } from "./HeroRedlines";

export type HeroSlide = {
  id: number;
  src: string;
  alt: string;
  focus: string;
  title: string;
  date: string;
  roles: RedlineRole[];
};

const ROTATE_MS = 10 * 1000; // next painting every 10 seconds

type Props = { slides: HeroSlide[]; startIndex: number; children: ReactNode };

// Rotates the hero painting every 10 seconds. Hovering the painting, or
// keyboard focus inside the hero, pauses it; when that ends (or the hero is
// scrolled out of view) a fresh 10-second countdown starts. People who ask
// their system for less motion get a still hero.
// Known gap: with no visible Pause button, touch and screen-reader users
// can't stop the rotation (WCAG 2.2.2). Chosen on purpose for a cleaner hero.
export function HeroRotator({ slides, startIndex, children }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(startIndex);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  // Reduced motion = a still hero.
  const userPaused = !!useReducedMotion();

  const slide = slides[index];
  const next = (index + 1) % slides.length;

  // Preload the next painting only once the page has finished loading, so it
  // doesn't compete with the first painting and the fonts for bandwidth.
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const done = () => setLoaded(true);
    if (document.readyState === "complete") {
      const id = requestAnimationFrame(done);
      return () => cancelAnimationFrame(id);
    }
    window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);

  // The countdown. Re-runs (= restarts from 10 s) whenever the painting
  // changes or a pause ends, because those values are its dependencies.
  useEffect(() => {
    if (hovering || focused || userPaused) return;
    const timer = setTimeout(() => {
      setPrevIndex(index);
      setIndex((index + 1) % slides.length);
    }, ROTATE_MS);
    return () => clearTimeout(timer);
  }, [index, hovering, focused, userPaused, slides.length]);

  // Scrolling past the hero doesn't fire "pointer left", so watch visibility:
  // once less than a fifth of the hero is on screen, the hover pause ends.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.2) setHovering(false);
      },
      { threshold: [0, 0.2] },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Featured painting"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-background"
    >
      {/* Mounted: the current painting, the previous one (while it fades out),
          and the next one (loading invisibly, ready for its fade-in).
          The other paintings aren't loaded until their turn. */}
      {slides.map((s, i) =>
        i === index || (i === next && loaded) || i === prevIndex ? (
          <Image
            key={s.id}
            src={s.src}
            alt={i === index ? s.alt : ""}
            aria-hidden={i !== index}
            fill
            priority={i === startIndex}
            sizes="100vw"
            className={`-z-20 object-cover transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
            style={{ objectPosition: s.focus }}
          />
        ) : null,
      )}
      {/* A soft fade from the bottom-left corner, where the text sits, so it
          stays readable over light and dark paintings alike. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night/90 via-night/35 to-night/10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night/60 via-transparent to-transparent" />

      {/* Spec-style callouts: where the theme's colours sit in the painting. */}
      <HeroRedlines src={slide.src} objectPosition={slide.focus} roles={slide.roles} />
      <HeroLoupe src={slide.src} objectPosition={slide.focus} />

      {/* Bottom row. Left: headline, subtext, calls to action. Right: credit.
          items-end + a right block as tall as the button (h-9) puts the
          credit on the same centre line as the button. */}
      <div data-no-loupe className="relative z-10 mt-auto flex w-full flex-wrap items-end justify-between gap-x-10 gap-y-4 sm:flex-nowrap px-4 pb-16 sm:px-16">
        <div data-hero-text className="w-full max-w-xl sm:w-[min(36rem,60%)] sm:shrink-0">
          {children}
          <div className="mt-7">
            <Link href={`/theme/${slide.id}`} className={buttonVariants({ variant: "secondary" })}>
              Generate from this painting
            </Link>
          </div>
        </div>

        <div data-hero-text className="ml-auto flex h-9 min-w-0 items-center gap-3 text-xs leading-tight text-background/80">
          {/* Credit in two lines: painting title, then year and source.
              Hidden on phones but still read out by screen readers. */}
          <p className="sr-only min-w-0 max-w-md text-right sm:not-sr-only">
            <span className="block truncate">{slide.title}</span>
            <span className="block">
              {[slide.date, "Art Institute of Chicago"].filter(Boolean).join(" · ")}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
