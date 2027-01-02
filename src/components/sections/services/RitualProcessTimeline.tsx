"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, ChevronUp } from "lucide-react";

export interface TimelineStep {
  number: string;
  title: string;
  detail: string;
}

interface RitualProcessTimelineProps {
  heading: string;
  steps: readonly TimelineStep[];
  stepCountLabel: string;
  prevLabel: string;
  nextLabel: string;
}

/**
 * Interactive 4-step vertical Vedic process timeline with expandable detail card,
 * right-side up/down stepper controls, and elongated active progress pill.
 */
export function RitualProcessTimeline({
  heading,
  steps,
  stepCountLabel,
  prevLabel,
  nextLabel,
}: RitualProcessTimelineProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const total = steps.length;

  const formattedCurrent =
    activeIndex === null ? "00" : String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  function toggleStep(index: number) {
    setActiveIndex((prev) => (prev === index ? null : index));
  }

  function goPrev() {
    setActiveIndex((prev) =>
      prev === null ? total - 1 : Math.max(0, prev - 1)
    );
  }

  function goNext() {
    setActiveIndex((prev) =>
      prev === null ? 0 : Math.min(total - 1, prev + 1)
    );
  }

  return (
    <div className="mt-6">
      {/* Timeline Header + Live Step Counter Pill */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-heading text-[18px] font-bold leading-[1.42] text-brand sm:text-[20px]">
          {heading} ({stepCountLabel})
        </h4>

        <span
          aria-live="polite"
          className="inline-flex items-center gap-1.5 rounded-full border border-gold-bronze/45 bg-surface-alt/70 px-3.5 py-1 font-ui text-[12.5px] font-bold tabular-nums text-gold-ink"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-brand"
          />
          <span>
            {formattedCurrent} / {formattedTotal}
          </span>
        </span>
      </div>

      {/* Main Split: Left Vertical Timeline Accordion + Right Stepper Rail */}
      <div className="mt-5 flex items-stretch gap-3 sm:gap-5">
        {/* Left Vertical Timeline List */}
        <ol className="relative min-w-0 flex-1">
          {steps.map((step, index) => {
            const isActive = index === activeIndex;
            const isLast = index === total - 1;

            return (
              <li
                key={step.number}
                className="relative flex gap-3 sm:gap-4"
              >
                {/* Node + Vertical Connector Track */}
                <div className="relative flex w-7 shrink-0 flex-col items-center">
                  {/* Connector line going down to next node */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 top-7 w-[1.5px] bg-gold-bronze/35"
                    />
                  )}

                  <button
                    type="button"
                    aria-label={`${step.number} ${step.title}`}
                    aria-expanded={isActive}
                    onClick={() => toggleStep(index)}
                    className={`relative z-10 mt-2.5 flex items-center justify-center rounded-full transition-[background-color,border-color,box-shadow] duration-200 ${
                      isActive
                        ? "h-7 w-7 border-2 border-brand bg-canvas ring-4 ring-gold/30"
                        : "h-6 w-6 border border-gold-bronze/45 bg-surface hover:border-brand/60"
                    }`}
                  >
                    <span
                      className={`rounded-full transition-colors ${
                        isActive
                          ? "h-3 w-3 bg-brand"
                          : "h-2 w-2 bg-gold-bronze/45"
                      }`}
                    />
                  </button>
                </div>

                {/* Expandable Row + Active White Detail Bubble */}
                <div
                  className={`min-w-0 flex-1 ${
                    !isLast ? "border-b border-gold-bronze/25 pb-3.5" : "pb-1"
                  } ${index > 0 ? "pt-1" : ""}`}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => toggleStep(index)}
                    className="group flex w-full items-center justify-between gap-2.5 py-2 text-left"
                  >
                    <span className="flex min-w-0 items-baseline gap-2.5">
                      <span className="shrink-0 font-ui text-[12.5px] font-bold tabular-nums text-gold-ink sm:text-[13px]">
                        {step.number}
                      </span>
                      <span
                        className={`font-heading text-[15.5px] font-bold leading-[1.42] transition-colors sm:text-[17px] ${
                          isActive
                            ? "text-brand"
                            : "text-ink/80 group-hover:text-brand"
                        }`}
                      >
                        {step.title}
                      </span>
                    </span>

                    {isActive ? (
                      <ChevronUp
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-gold-ink"
                      />
                    ) : (
                      <ChevronDown
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-muted group-hover:text-brand"
                      />
                    )}
                  </button>

                  {isActive && (
                    <div className="relative mb-2 mt-1.5 overflow-hidden rounded-xl border border-gold-bronze/30 bg-surface py-3.5 pl-5 pr-4 text-[14.5px] leading-[1.7] text-ink/90 shadow-xs sm:py-4 sm:pl-6 sm:pr-5 sm:text-[15px]">
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[3px] bg-brand"
                      />
                      {step.detail}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {/* Right Vertical Up / Progress Dots / Down Stepper Rail */}
        <div className="flex shrink-0 flex-col items-center justify-between py-1">
          <button
            type="button"
            onClick={goPrev}
            disabled={activeIndex === 0}
            aria-label={prevLabel}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-bronze/45 bg-surface text-brand shadow-xs transition-colors hover:border-brand/60 hover:bg-surface-alt disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowUp aria-hidden="true" className="h-4 w-4" />
          </button>

          <div
            aria-hidden="true"
            className="my-3 flex flex-col items-center gap-2"
          >
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  tabIndex={-1}
                  onClick={() => toggleStep(index)}
                  className={`rounded-full transition-[height,background-color] duration-300 ${
                    isActive
                      ? "h-6 w-1.5 bg-brand"
                      : "h-1.5 w-1.5 bg-gold-bronze/45 hover:bg-gold-bronze"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={activeIndex === total - 1}
            aria-label={nextLabel}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-bronze/45 bg-surface text-brand shadow-xs transition-colors hover:border-brand/60 hover:bg-surface-alt disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowDown aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
