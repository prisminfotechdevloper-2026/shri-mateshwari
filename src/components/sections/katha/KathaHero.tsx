"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONTACT_NUMBERS } from "@/lib/constants";
import type { KathaPageContent } from "@/lib/katha-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { LotusEmblem } from "@/components/ui/VedicIcons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface KathaHeroProps {
  hero: KathaPageContent["hero"];
}

/**
 * Full-width edge-to-edge Katha Hero continuously crossfading between raw portraits of
 * Disha Tiwari Shastri and Acharya Vashishth Sanjayniwas Tiwari Ji.
 * - Zero solid white/green side strip: photos fill 100% width & height on all screens
 * - Crisp high-contrast light text over an ultra-subtle directional shadow scrim
 * - Continuous automatic slide change every 5 seconds (no pause/play button)
 */
export function KathaHero({ hero }: KathaHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadSecondary, setLoadSecondary] = useState(false);

  const slides = hero.slides;
  const total = slides.length;
  const activeSlide = slides[activeIndex] ?? slides[0];

  // Defer secondary slides until after initial paint so Slide 0 owns LCP bandwidth
  useEffect(() => {
    if (total <= 1) return;
    const id = window.setTimeout(() => setLoadSecondary(true), 800);
    return () => window.clearTimeout(id);
  }, [total]);

  // Continuous automatic slide progression
  useEffect(() => {
    if (total <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setLoadSecondary(true);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [total]);

  const whatsappHref = buildWhatsAppUrl(
    CONTACT_NUMBERS.whatsappDigits,
    hero.whatsappMsg
  );

  return (
    <section
      aria-labelledby="katha-hero-heading"
      className="relative flex min-h-[450px] min-[400px]:min-h-[490px] sm:min-h-[520px] items-end overflow-hidden border-b border-gold-bronze/30 bg-brand-deep lg:min-h-[530px] lg:items-center xl:min-h-[570px]"
    >
      {/* Full-Width Edge-to-Edge Auto-Sliding Photos (Mobile & Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        {slides.map((slide, index) => {
          if (index > 0 && !loadSecondary && activeIndex !== index) return null;
          const isActive = index === activeIndex;
          const isPandit = slide.id === "pandit";

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Mobile / Tablet: 100% full-width raw unedited portrait */}
              <Image
                src={slide.mobileSrc}
                alt={slide.alt}
                fill
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                quality={85}
                sizes="(max-width: 1024px) 100vw, 1px"
                className={`object-cover lg:hidden ${
                  isPandit ? "object-[58%_top]" : "object-top"
                }`}
              />

              {/* Desktop: Full-width photo (soft ambient fill behind portrait Disha slide) */}
              {!isPandit && (
                <Image
                  src={slide.mobileSrc}
                  alt=""
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  quality={50}
                  sizes="(min-width: 1024px) 100vw, 1px"
                  className="hidden scale-105 object-cover object-center blur-lg brightness-75 lg:block"
                />
              )}
              <Image
                src={slide.mobileSrc}
                alt={slide.alt}
                fill
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                quality={85}
                sizes={
                  isPandit
                    ? "(min-width: 1024px) 100vw, 1px"
                    : "(min-width: 1024px) 55vw, 1px"
                }
                className={`hidden lg:block ${
                  isPandit
                    ? "object-cover object-[center_18%]"
                    : "object-contain object-right-bottom pr-8 xl:pr-14"
                }`}
              />
            </div>
          );
        })}

        {/* Subtle transparent readability gradient — zero white strip, zero green box */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.12)_38%,rgba(0,0,0,0.62)_72%,rgba(0,0,0,0.78)_100%)] lg:bg-[linear-gradient(90deg,rgba(0,0,0,0.66)_0%,rgba(0,0,0,0.46)_38%,rgba(0,0,0,0.14)_62%,rgba(0,0,0,0)_80%)]" />
      </div>

      {/* Editorial Copy Overlay — Crisp & Readable Directly Over Full-Width Photo */}
      <div className="relative z-20 mx-auto w-full max-w-[1280px] px-4 pb-12 pt-44 min-[400px]:px-5 min-[400px]:pt-48 sm:px-8 sm:pb-14 sm:pt-52 lg:px-12 lg:py-16">
        <div className="max-w-[540px] text-left lg:max-w-[590px]">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <LotusEmblem className="h-4 w-6 shrink-0 text-gold-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)] sm:h-5 sm:w-7" />
            <span className="text-[11.5px] font-bold tracking-wider text-gold-light uppercase [text-shadow:0_1px_6px_rgba(0,0,0,0.85)] sm:text-[13.5px]">
              {hero.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px w-20 bg-gold-light/55 sm:block"
            />
          </div>

          <h1
            id="katha-hero-heading"
            className="mt-2 font-heading text-[28px] min-[400px]:text-[31px] font-bold leading-[1.14] tracking-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.85)] sm:text-[40px] lg:mt-2.5 lg:text-[48px] xl:text-[52px]"
          >
            {hero.heading}
          </h1>

          <p className="mt-2 font-heading text-[14.5px] min-[400px]:text-[15.5px] font-semibold leading-snug text-gold-light [text-shadow:0_1px_8px_rgba(0,0,0,0.85)] sm:text-[17.5px] lg:mt-2.5 lg:text-[19px]">
            {hero.presenterLine}
          </p>

          {/* Concise subtitle visible on tablet/desktop */}
          <p className="mt-2.5 hidden max-w-[540px] text-[15px] leading-[1.68] text-white/92 [text-shadow:0_1px_8px_rgba(0,0,0,0.8)] sm:block lg:text-[16px]">
            {hero.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
            <Link
              href="/contact#booking"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-gold px-5 py-2.5 text-[14px] font-bold text-brand-deep shadow-md transition-opacity hover:opacity-95 whitespace-nowrap sm:min-h-12 sm:px-6 sm:py-3 sm:text-[15px]"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/60 bg-black/35 px-4 py-2.5 text-[14px] font-semibold text-white backdrop-blur-xs transition-colors hover:bg-black/55 whitespace-nowrap sm:min-h-12 sm:px-5 sm:py-3 sm:text-[15px]"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-gold-light" />
              <span>{hero.whatsappCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Slide Dots & Active Presenter Label (No Pause/Play button) */}
      <div className="absolute inset-x-0 bottom-3.5 z-30 mx-auto flex max-w-[1280px] items-center gap-2.5 px-4 sm:bottom-4 sm:px-8 lg:px-12">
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
                onClick={() => {
                  setLoadSecondary(true);
                  setActiveIndex(index);
                }}
                className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                  isCurrent
                    ? "w-7 bg-gold-light shadow-xs"
                    : "w-2 bg-white/45 hover:bg-white/75"
                }`}
              />
            );
          })}
        </div>
        <span className="truncate text-[11.5px] font-medium text-white/95 [text-shadow:0_1px_4px_rgba(0,0,0,0.85)] sm:text-[12px]">
          {activeSlide.label}
        </span>
      </div>
    </section>
  );
}
