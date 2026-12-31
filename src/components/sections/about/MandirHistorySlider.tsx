"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, Pause, Play } from "lucide-react";
import type { MandirHistoryContent } from "@/lib/mandir-data";
import { LotusEmblem } from "@/components/ui/VedicIcons";

interface MandirHistorySliderProps {
  content: MandirHistoryContent;
}

/**
 * Single-stage synchronized heritage slideshow:
 * Image, eyebrow, title, and historical story transition together one slide at a time.
 * Supports auto-advance, hover pause, play/pause toggle, arrows, dots, touch swipe, and keyboard arrows.
 */
export function MandirHistorySlider({ content }: MandirHistorySliderProps) {
  const { slides, prevLabel, nextLabel, pauseLabel, playLabel } = content;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [loadAll, setLoadAll] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = slides.length;
  const currentSlide = slides[activeIndex] ?? slides[0];
  const isPaused = isUserPaused || isHovered;

  // Defer slides 1..N until after initial paint so Slide 0 owns initial bandwidth
  useEffect(() => {
    if (total <= 1) return;
    const id = window.setTimeout(() => setLoadAll(true), 900);
    return () => window.clearTimeout(id);
  }, [total]);

  useEffect(() => {
    if (total <= 1 || isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setLoadAll(true);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [total, isPaused]);

  function goTo(index: number) {
    setLoadAll(true);
    setActiveIndex((index + total) % total);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeIndex + 1);
    }
  }

  function handleTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  }

  const formattedCurrent = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <div
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={content.heading}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="mx-auto max-w-[1180px] overflow-hidden rounded-2xl border border-gold/40 bg-brand-deep shadow-soft outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
    >
      {/* Left-Right Editorial Split: Image Stage + Synchronized Story Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Compact Fixed-Height Image Stage */}
        <div className="relative h-[250px] w-full overflow-hidden bg-[#0B1914] sm:h-[320px] lg:col-span-6 lg:h-[420px]">
          {slides.map((slide, index) => {
            if (index > 0 && !loadAll && activeIndex !== index) return null;
            const isActive = index === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  quality={85}
                  sizes="(max-width: 1023px) 100vw, 590px"
                  className={
                    slide.fit === "cover"
                      ? "object-cover object-center"
                      : "object-contain object-center"
                  }
                />
              </div>
            );
          })}

          {/* Subtle Vignette for Badge & Arrow Legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-deep/70 to-transparent"
          />

          {/* Slide Number Counter Badge */}
          <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-brand-deep/85 px-3 py-1 font-ui text-[11.5px] font-bold tabular-nums text-gold-light backdrop-blur-xs">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-gold"
            />
            <span>
              {formattedCurrent} / {formattedTotal}
            </span>
          </span>

          {/* On-Stage Prev / Next Arrows */}
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label={prevLabel}
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold/45 bg-brand-deep/80 text-on-dark backdrop-blur-xs transition-colors hover:border-gold hover:bg-brand sm:h-10 sm:w-10"
          >
            <ChevronLeft aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label={nextLabel}
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold/45 bg-brand-deep/80 text-on-dark backdrop-blur-xs transition-colors hover:border-gold hover:bg-brand sm:h-10 sm:w-10"
          >
            <ChevronRight aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>

        {/* Right: Synchronized History Title, Detail & Controls */}
        <div
          aria-live="polite"
          className="flex flex-col justify-between border-t border-gold/30 bg-gradient-forest px-5 py-5 sm:px-7 sm:py-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:px-9 lg:py-8"
        >
          <div
            key={currentSlide.id}
            className="transition-opacity duration-500"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-bold tracking-wider text-gold-light uppercase sm:text-[12.5px]">
                <LotusEmblem className="h-4 w-5 shrink-0 text-gold" />
                <span>{currentSlide.eyebrow}</span>
              </span>
            </div>

            <h3 className="mt-2 font-heading text-[22px] font-bold leading-snug text-on-dark sm:text-[26px] lg:text-[28px]">
              {currentSlide.title}
            </h3>

            <span className="mt-1.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-gold-light/90">
              <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
              <span>{currentSlide.highlightNote}</span>
            </span>

            <div
              aria-hidden="true"
              className="my-3 h-px w-14 bg-gold/55"
            />

            <p className="text-[14.5px] leading-[1.75] text-on-dark/90 sm:text-[15.5px]">
              {currentSlide.detail}
            </p>
          </div>

          {/* Bottom Progress Dots + Play/Pause Control */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gold/20 pt-4">
            <div
              role="group"
              aria-label="Temple slides"
              className="flex flex-wrap items-center gap-1.5 sm:gap-2"
            >
              {slides.map((slide, index) => {
                const isCurrent = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-pressed={isCurrent}
                    aria-label={`${slide.number} ${slide.title}`}
                    onClick={() => goTo(index)}
                    className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                      isCurrent
                        ? "w-7 bg-gold"
                        : "w-2 bg-on-dark/30 hover:bg-gold-light/70"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsUserPaused((prev) => !prev)}
              aria-label={isUserPaused ? playLabel : pauseLabel}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-gold/40 bg-brand-deep/70 px-3 text-[12px] font-semibold text-gold-light transition-colors hover:border-gold hover:bg-brand"
            >
              {isUserPaused ? (
                <>
                  <Play aria-hidden="true" className="h-3 w-3" />
                  <span>{playLabel}</span>
                </>
              ) : (
                <>
                  <Pause aria-hidden="true" className="h-3 w-3" />
                  <span>{pauseLabel}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
