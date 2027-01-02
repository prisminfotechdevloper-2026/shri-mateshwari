import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PREVIOUS_WORK_CONTENT } from "@/lib/gallery-data";
import type { Lang } from "@/lib/i18n";
import { PreviousWorkSlider } from "@/components/sections/gallery/PreviousWorkSlider";
import { LotusEmblem } from "@/components/ui/VedicIcons";

interface PreviousWorkSectionProps {
  lang: Lang;
}

/**
 * Editorial Gallery section displaying previous Havan & Katha photos and videos
 * in a clean auto/manual/mouse/touch horizontal slider.
 */
export function PreviousWorkSection({ lang }: PreviousWorkSectionProps) {
  const content = PREVIOUS_WORK_CONTENT[lang];

  return (
    <section
      id="gallery"
      aria-labelledby="previous-work-heading"
      className="scroll-mt-20 border-b border-line bg-canvas py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        {/* Clean Left-Aligned Editorial Header + View All Gallery Link */}
        <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[740px] text-left">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <LotusEmblem className="h-5 w-7 shrink-0 text-gold-bronze" />
              <span className={`shrink-0 text-[13px] font-bold leading-[1.4] text-gold-ink sm:text-[14px] ${lang === "en" ? "tracking-wide" : ""}`}>
                {content.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-16 bg-gold-bronze/55 sm:w-28"
              />
            </div>

            <h2
              id="previous-work-heading"
              className={`mt-2 font-heading text-[28px] font-bold leading-[1.38] text-brand sm:text-[36px] lg:text-[40px] ${lang === "en" ? "tracking-tight" : ""}`}
            >
              {content.heading}
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex min-h-10 w-fit items-center gap-1.5 rounded-xl border border-gold-bronze/70 bg-surface px-4 py-2 text-[13.5px] font-semibold text-brand transition-colors hover:border-brand hover:bg-brand hover:text-on-dark"
          >
            <span>{content.viewAllLabel}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>
        </div>

        <PreviousWorkSlider content={content} />
      </div>
    </section>
  );
}
