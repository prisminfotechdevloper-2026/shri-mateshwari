"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { HeroSlide } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";

interface HeroBackgroundSliderProps {
  slides: HeroSlide[];
  lang: Lang;
  intervalMs?: number;
}

/**
 * Lightweight auto-advancing dual-image crossfade backdrop for the Hero section.
 * Keeps copy in Server Components while animating smoothly and honoring reduced motion.
 */
export function HeroBackgroundSlider({
  slides,
  lang,
  intervalMs = 5000,
}: HeroBackgroundSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadSecondary, setLoadSecondary] = useState(false);

  // Defer secondary slides until after initial paint so Slide 0 owns 100% of LCP bandwidth
  useEffect(() => {
    if (slides.length <= 1) return;
    const id = window.setTimeout(() => setLoadSecondary(true), 800);
    return () => window.clearTimeout(id);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setLoadSecondary(true);
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs]);

  return (
    <>
      {/* Desktop Seamless Right-Aligned Daylight Havan Slides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden select-none lg:block"
      >
        {slides.map((slide, index) => {
          if (index > 0 && !loadSecondary && activeIndex !== index) return null;
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.desktopSrc}
                alt={lang === "hi" ? slide.altHi : slide.altEn}
                fill
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                quality={85}
                sizes="100vw"
                className="object-cover object-right-top"
              />
            </div>
          );
        })}
        <div className="hero-overlay-desktop absolute inset-0" />
      </div>

      {/* Mobile / Tablet Pure Full-Bleed Slides (Zero color overlays or baked bands) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none lg:hidden"
      >
        {slides.map((slide, index) => {
          if (index > 0 && !loadSecondary && activeIndex !== index) return null;
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.mobileSrc}
                alt={lang === "hi" ? slide.altHi : slide.altEn}
                fill
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                quality={85}
                sizes="100vw"
                className={`object-cover ${slide.mobileObjectClass}`}
              />
            </div>
          );
        })}
        {/* Ultra-light left-only ivory tint behind copy so photos stay vibrant and fully visible */}
        <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(252,249,241,0.50)_0%,rgba(252,249,241,0.24)_36%,rgba(252,249,241,0)_58%)]" />
      </div>

      {/* Subtle Slide Indicator Dots */}
      {slides.length > 1 && (
        <div
          role="group"
          aria-label={lang === "hi" ? "हीरो चित्र चयन" : "Hero image slides"}
          className="absolute bottom-3.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 lg:bottom-5 lg:left-auto lg:right-12 lg:translate-x-0"
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                aria-pressed={isActive}
                aria-label={
                  lang === "hi"
                    ? `चित्र ${index + 1}`
                    : `Show slide ${index + 1}`
                }
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                  isActive
                    ? "w-6 bg-brand shadow-xs"
                    : "w-2 bg-brand/30 hover:bg-brand/55"
                }`}
              />
            );
          })}
        </div>
      )}
    </>
  );
}
