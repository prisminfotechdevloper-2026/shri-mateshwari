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
        {/* Clean Minimal Editorial Header */}
        <div className="mx-auto mb-7 max-w-[720px] text-center sm:mb-9">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gold-bronze/55 sm:w-16"
            />
            <LotusEmblem className="h-5 w-7 shrink-0 text-gold-bronze" />
            <span className="text-[13px] font-bold tracking-wide text-gold-ink sm:text-[14px]">
              {content.eyebrow}
            </span>
            <LotusEmblem className="h-5 w-7 shrink-0 text-gold-bronze" />
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gold-bronze/55 sm:w-16"
            />
          </div>

          <h2
            id="previous-work-heading"
            className="mt-2.5 font-heading text-[28px] font-bold leading-snug tracking-tight text-brand sm:text-[36px] lg:text-[40px]"
          >
            {content.heading}
          </h2>
        </div>

        <PreviousWorkSlider content={content} />
      </div>
    </section>
  );
}
