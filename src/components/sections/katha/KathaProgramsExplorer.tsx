"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, BookOpen, Calendar, Check } from "lucide-react";
import { CONTACT_NUMBERS } from "@/lib/constants";
import type { KathaPageContent } from "@/lib/katha-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface KathaProgramsExplorerProps {
  programs: KathaPageContent["programs"];
}

/**
 * Interactive Katha catalog matching the approved 2-column pill selector pattern,
 * smoothly moving users to the selected Katha's full detail panel below.
 */
export function KathaProgramsExplorer({
  programs,
}: KathaProgramsExplorerProps) {
  const [selectedId, setSelectedId] = useState(programs.items[0]?.id ?? "");
  const gridRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const activeItem =
    programs.items.find((item) => item.id === selectedId) ?? programs.items[0];

  function prefersReducedMotion() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function handleSelect(id: string) {
    setSelectedId(id);
    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    window.requestAnimationFrame(() => {
      if (detailRef.current) {
        detailRef.current.scrollIntoView({ behavior, block: "start" });
        detailRef.current.focus({ preventScroll: true });
      }
    });
  }

  function scrollBack() {
    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    gridRef.current?.scrollIntoView({ behavior, block: "start" });
  }

  if (!activeItem) return null;

  const whatsappHref = buildWhatsAppUrl(
    CONTACT_NUMBERS.whatsappDigits,
    activeItem.whatsappMsg
  );

  return (
    <div>
      {/* 2-Column Mobile / 3-Column Wide Desktop Pill Grid */}
      <div
        ref={gridRef}
        className="grid scroll-mt-24 grid-cols-2 gap-2.5 sm:gap-3.5 xl:grid-cols-3"
      >
        {programs.items.map((item) => {
          const isSelected = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelect(item.id)}
              className={`group flex w-full items-center gap-2 rounded-full border px-2 py-2 text-left transition-[background-color,border-color,color,box-shadow] duration-200 sm:gap-3.5 sm:px-3.5 sm:py-3 ${
                isSelected
                  ? "border-brand bg-gradient-forest text-on-dark shadow-soft"
                  : "border-gold-bronze/45 bg-surface text-ink hover:border-brand/55 hover:bg-surface-alt/55"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors sm:h-11 sm:w-11 ${
                  isSelected
                    ? "border border-gold/75 bg-brand-deep/70 text-gold-light"
                    : "bg-brand text-on-primary"
                }`}
              >
                <BookOpen aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>

              <span className="min-w-0 flex-1">
                <span
                  className={`block truncate font-heading text-[12.5px] font-bold leading-snug min-[400px]:text-[13px] sm:whitespace-normal sm:line-clamp-2 sm:text-[15px] ${
                    isSelected ? "text-on-dark" : "text-ink"
                  }`}
                >
                  {item.title}
                </span>
                <span
                  className={`mt-0.5 block truncate text-[10px] font-medium min-[400px]:text-[10.5px] sm:text-[12.5px] ${
                    isSelected ? "text-gold-light" : "text-gold-ink"
                  }`}
                >
                  {item.duration}
                </span>
              </span>

              <span
                aria-hidden="true"
                className={`hidden h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors min-[390px]:flex sm:h-9 sm:w-9 ${
                  isSelected
                    ? "border-gold/75 text-gold-light"
                    : "border-gold-bronze/55 text-brand group-hover:border-brand"
                }`}
              >
                {isSelected ? (
                  <ArrowDown className="h-3 w-3 sm:h-4 sm:w-4" />
                ) : (
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Selected Katha Detail Folio */}
      <div
        ref={detailRef}
        tabIndex={-1}
        aria-live="polite"
        className="mt-7 scroll-mt-24 rounded-2xl border border-gold-bronze/45 bg-surface p-5 shadow-soft outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-7 lg:p-9"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-[740px]">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold tracking-wide text-gold-ink">
              <Calendar aria-hidden="true" className="h-4 w-4 text-gold-bronze" />
              <span>{activeItem.duration}</span>
            </span>

            <h3 className="mt-1.5 font-heading text-[26px] font-bold leading-snug text-brand sm:text-[32px]">
              {activeItem.title}
            </h3>

            <p className="mt-2.5 text-[15px] leading-[1.8] text-ink/90 sm:text-[16.5px]">
              {activeItem.description}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollBack}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-gold-bronze/45 bg-canvas px-3.5 text-[12.5px] font-semibold text-brand transition-colors hover:border-brand hover:bg-surface-alt"
          >
            <ArrowDown aria-hidden="true" className="h-3.5 w-3.5 rotate-180" />
            <span>{programs.allOptionsLabel}</span>
          </button>
        </div>

        <div className="mt-6 border-t border-gold-bronze/30 pt-5">
          <h4 className="font-heading text-[16.5px] font-bold text-brand">
            {programs.highlightsTitle}
          </h4>

          <ul className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {activeItem.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 rounded-xl border border-line bg-surface-alt/40 px-4 py-3 text-[14px] font-medium leading-snug text-ink"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-positive"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3.5">
          <Link
            href="/contact#booking"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-[15px] font-semibold text-on-primary shadow-sm transition-colors hover:bg-brand-hover"
          >
            <span>{programs.bookCta}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-brand/45 bg-surface px-5 py-3 text-[15px] font-semibold text-brand transition-colors hover:border-brand/75 hover:bg-surface-alt"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-positive" />
            <span>{programs.whatsappCta}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
