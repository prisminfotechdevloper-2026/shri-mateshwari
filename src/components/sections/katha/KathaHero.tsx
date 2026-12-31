"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { CONTACT_NUMBERS } from "@/lib/constants";
import type { KathaPageContent } from "@/lib/katha-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { LotusEmblem } from "@/components/ui/VedicIcons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface KathaHeroProps {
  hero: KathaPageContent["hero"];
}

/**
 * Full-bleed Deep Forest Katha hero automatically crossfading between
 * Disha Tiwari Shastri and Acharya Vashishth Sanjayniwas Tiwari Ji.
 * Mirrors the landing page HeroSection layout on mobile: crisp left-aligned
 * copy with strong readable contrast while keeping the right portrait unobstructed.
 */
export function KathaHero({ hero }: KathaHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [loadSecondary, setLoadSecondary] = useState(false);

  const slides = hero.slides;
  const total = slides.length;
  const activeSlide = slides[activeIndex] ?? slides[0];

  // Defer secondary slides until after initial paint so Slide 0 owns 100% of LCP bandwidth
  useEffect(() => {
    if (total <= 1) return;
    const id = window.setTimeout(() => setLoadSecondary(true), 800);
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
      setLoadSecondary(true);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [total, isPaused]);

  const whatsappHref = buildWhatsAppUrl(
    CONTACT_NUMBERS.whatsappDigits,
    hero.whatsappMsg
  );

  return (
    <section
      aria-labelledby="katha-hero-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-[430px] min-[400px]:min-h-[460px] sm:min-h-[500px] items-start overflow-hidden border-b border-gold/30 bg-brand-deep text-on-dark lg:min-h-[520px] lg:items-center xl:min-h-[560px]"
    >
      {/* Desktop Seamless Forest-Feathered Full-Bleed Slides */}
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
                alt={slide.alt}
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
        {/* Subtle left safety fade so text contrast stays AAA across all laptop widths */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#102B23] via-[#102B23]/80 via-42% to-transparent" />
      </div>

      {/* Mobile / Tablet: Right-anchored full-height portrait with clean left Deep Forest scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none lg:hidden"
      >
        {slides.map((slide, index) => {
          if (index > 0 && !loadSecondary && activeIndex !== index) return null;
          const isActive = index === activeIndex;
          const mobileObjClass =
            slide.id === "pandit"
              ? "object-[64%_top] sm:object-[58%_top]"
              : "object-top";
          return (
            <div
              key={slide.id}
              className={`absolute inset-y-0 right-0 w-[68%] sm:w-[62%] transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.mobileSrc}
                alt={slide.alt}
                fill
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                quality={85}
                sizes="(max-width: 1024px) 70vw, 100vw"
                className={`object-cover ${mobileObjClass}`}
              />
            </div>
          );
        })}
        {/* Seamless left-to-right Forest scrim keeping left text crystal-clear & right portrait sharp */}
        <div className="absolute inset-0 bg-[linear-gradient(92deg,#102B23_0%,#102B23_33%,rgba(16,43,35,0.88)_44%,rgba(16,43,35,0.28)_60%,rgba(16,43,35,0)_76%)] sm:bg-[linear-gradient(92deg,#102B23_0%,#102B23_38%,rgba(16,43,35,0.84)_48%,rgba(16,43,35,0.18)_66%,rgba(16,43,35,0)_80%)]" />
        {/* Soft bottom strip solely for slide controls readability */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0C211A]/75 to-transparent" />
      </div>

      {/* Editorial Copy Overlay (Left column matching Landing Page Hero on mobile) */}
      <div className="relative z-20 mx-auto w-full max-w-[1280px] px-4 pt-8 pb-16 min-[400px]:px-5 min-[400px]:pt-9 sm:px-8 sm:pt-12 sm:pb-20 lg:px-12 lg:py-16">
        <div className="max-w-[208px] min-[390px]:max-w-[228px] min-[420px]:max-w-[248px] text-left sm:max-w-[360px] lg:max-w-[650px]">
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <LotusEmblem className="h-4 w-5 shrink-0 text-gold sm:h-5 sm:w-7" />
            <span className="text-[11px] min-[390px]:text-[11.5px] font-bold tracking-wider text-gold-light uppercase sm:text-[13.5px]">
              {hero.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px w-20 bg-gold-light/40 lg:block"
            />
          </div>

          <h1
            id="katha-hero-heading"
            className="mt-2.5 font-heading text-[24px] min-[390px]:text-[26px] min-[420px]:text-[28px] font-bold leading-[1.15] tracking-tight text-on-dark drop-shadow-[0_1px_6px_rgba(8,23,18,0.8)] sm:text-[38px] lg:mt-3 lg:text-[48px] lg:drop-shadow-xs xl:text-[52px]"
          >
            {hero.heading}
          </h1>

          <p className="mt-2.5 font-heading text-[13px] min-[390px]:text-[13.5px] font-semibold leading-snug text-gold-light drop-shadow-[0_1px_4px_rgba(8,23,18,0.75)] sm:text-[16.5px] lg:mt-3 lg:text-[19px] lg:drop-shadow-none">
            {hero.presenterLine}
          </p>

          {/* Hide long paragraph on narrow mobile to keep Hero crisp & unobstructed like Landing Hero */}
          <p className="mt-3 hidden max-w-[590px] text-[14.5px] leading-[1.72] text-on-dark/92 sm:block sm:text-[15.5px] lg:text-[16px]">
            {hero.subtitle}
          </p>

          {/* Action Buttons: Stacked compactly on mobile just like Landing Hero */}
          <div className="mt-5 flex flex-col items-start gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <Link
              href="/contact#booking"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-gold px-4 py-2 text-[13px] font-bold text-brand-deep shadow-sm transition-opacity hover:opacity-95 whitespace-nowrap sm:min-h-12 sm:gap-2 sm:px-6 sm:py-3 sm:text-[15px]"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-gold/65 bg-brand-deep/85 px-4 py-2 text-[13px] font-semibold text-on-dark backdrop-blur-xs transition-colors hover:border-gold hover:bg-brand whitespace-nowrap sm:min-h-12 sm:gap-2 sm:px-5 sm:py-3 sm:text-[15px]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold-light sm:h-[18px] sm:w-[18px]" />
              <span>{hero.whatsappCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Controls: Slide Dots + Presenter Label + Play/Pause */}
      <div className="absolute inset-x-0 bottom-3.5 z-30 mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 sm:bottom-4 sm:px-8 lg:px-12">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            role="group"
            aria-label="Katha hero slides"
            className="flex shrink-0 items-center gap-2"
          >
            {slides.map((slide, index) => {
              const isCurrent = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-pressed={isCurrent}
                  aria-label={slide.label}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                    isCurrent
                      ? "w-7 bg-gold"
                      : "w-2 bg-on-dark/40 hover:bg-gold-light/75"
                  }`}
                />
              );
            })}
          </div>
          <span className="truncate text-[11.5px] font-medium text-gold-light/95 sm:text-[12px]">
            {activeSlide.label}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? hero.playLabel : hero.pauseLabel}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-gold/45 bg-brand-deep/85 px-3 text-[11px] font-semibold text-gold-light backdrop-blur-xs transition-colors hover:border-gold hover:bg-brand sm:text-[11.5px]"
        >
          {isPaused ? (
            <>
              <Play aria-hidden="true" className="h-3 w-3" />
              <span>{hero.playLabel}</span>
            </>
          ) : (
            <>
              <Pause aria-hidden="true" className="h-3 w-3" />
              <span>{hero.pauseLabel}</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
