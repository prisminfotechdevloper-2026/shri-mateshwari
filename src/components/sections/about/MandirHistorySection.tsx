import type { Lang } from "@/lib/i18n";
import { MANDIR_HISTORY_CONTENT } from "@/lib/mandir-data";
import { MandirHistorySlider } from "@/components/sections/about/MandirHistorySlider";
import { CornerLotusWatermark, LotusEmblem } from "@/components/ui/VedicIcons";

interface MandirHistorySectionProps {
  lang: Lang;
}

/**
 * Section 3 of the /about page: Single-stage sliding history & heritage showcase
 * of Maa Baglamukhi Siddhpeeth, Nalkheda.
 */
export function MandirHistorySection({ lang }: MandirHistorySectionProps) {
  const content = MANDIR_HISTORY_CONTENT[lang];

  return (
    <section
      id="mandir-history"
      aria-labelledby="mandir-heading"
      className="relative scroll-mt-20 overflow-hidden bg-surface-alt/50 py-8 sm:py-10 lg:py-12"
    >
      <CornerLotusWatermark className="pointer-events-none absolute -bottom-4 -left-8 hidden h-36 w-56 text-gold-bronze/10 sm:block" />
      <CornerLotusWatermark className="pointer-events-none absolute -bottom-4 -right-8 hidden h-36 w-56 text-gold-bronze/10 sm:block" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="mb-6 max-w-[780px] text-left sm:mb-7">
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
            id="mandir-heading"
            className={`mt-2 font-heading text-[28px] font-bold leading-[1.38] text-brand sm:text-[38px] lg:text-[42px] ${lang === "en" ? "tracking-tight" : ""}`}
          >
            {content.heading}
          </h2>

          <p className="mt-2.5 max-w-[700px] text-[15px] leading-[1.75] text-muted sm:text-[16px]">
            {content.subtitle}
          </p>
        </div>

        <MandirHistorySlider content={content} />
      </div>
    </section>
  );
}
