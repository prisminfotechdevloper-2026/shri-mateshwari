import Link from "next/link";
import { ArrowRight, Flame, Globe, Leaf } from "lucide-react";
import { CONTACT_NUMBERS } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";
import { SERVICES_CONTENT } from "@/lib/services-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { RitualPillExplorer } from "@/components/sections/services/RitualPillExplorer";
import { CornerLotusWatermark, LotusEmblem } from "@/components/ui/VedicIcons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface ServicesSectionProps {
  lang: Lang;
  /** Renders semantic <h1> on /havan-puja and <h2> when embedded on /. */
  asPage?: boolean;
}

/**
 * Modular Vedic Services Section using interactive pill-card selectors:
 * - Warm Ivory block: Havan, Puja & Astrology tabbed pill grid + live details below
 * - Deep Forest block (#mahavidya): All 10 Mahavidyas pill grid + live details below
 * - Warm Sand strip: 5 progressive ritual tiers + closing note + CTAs
 */
export function ServicesSection({
  lang,
  asPage = false,
}: ServicesSectionProps) {
  const copy = SERVICES_CONTENT[lang];
  const HeadingTag = asPage ? "h1" : "h2";

  const generalWaHref = buildWhatsAppUrl(
    CONTACT_NUMBERS.whatsappDigits,
    copy.generalWhatsappMsg
  );

  return (
    <section
      id="havan-puja"
      aria-labelledby="services-heading"
      className="w-full scroll-mt-20 overflow-hidden bg-canvas"
    >
      {/* Part A: Interactive Das Mahavidya 10-Form Pill Explorer (Deep Forest Band — directly after MahavidyaStrip) */}
      <div
        id="mahavidya"
        className="relative scroll-mt-20 overflow-hidden bg-gradient-forest py-12 text-on-dark sm:py-14 lg:py-16"
      >
        <CornerLotusWatermark className="pointer-events-none absolute -bottom-4 -left-8 hidden h-36 w-56 text-gold/10 sm:block" />
        <CornerLotusWatermark className="pointer-events-none absolute -bottom-4 -right-8 hidden h-36 w-56 text-gold/10 sm:block" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-3.5 sm:px-8 lg:px-12">
          <div className="max-w-[780px] text-left">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <LotusEmblem className="h-5 w-7 shrink-0 text-gold" />
              <span className={`shrink-0 text-[13px] font-bold leading-[1.4] text-gold-light sm:text-[14px] ${lang === "en" ? "tracking-wide" : ""}`}>
                {copy.mahavidya.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-16 bg-gold-light/40 sm:w-28"
              />
            </div>

            <HeadingTag
              id="services-heading"
              className={`mt-2 font-heading text-[28px] font-bold leading-[1.38] text-on-dark sm:text-[36px] lg:text-[40px] ${lang === "en" ? "tracking-tight" : ""}`}
            >
              {copy.mahavidya.heading}
            </HeadingTag>

            <p className="mt-2.5 max-w-[680px] text-[15px] leading-[1.7] text-on-dark/85 sm:text-[16px]">
              {copy.mahavidya.subtitle}
            </p>
          </div>

          <div className="mt-8 sm:mt-9">
            <RitualPillExplorer
              lang={lang}
              items={copy.mahavidya.items}
              defaultSelectedId="maa-baglamukhi"
              detailLabels={copy.detailLabels}
              variant="forest"
              featuredBadge={copy.mahavidya.featuredBadge}
            />
          </div>
        </div>
      </div>

      {/* Part B: Interactive Havan, Puja & Astrology Pill Explorer */}
      <div className="mx-auto max-w-[1280px] px-3.5 pb-12 pt-10 sm:px-8 sm:pb-14 sm:pt-12 lg:px-12 lg:pb-16 lg:pt-14">
        <div className="max-w-[780px]">
          <div className="flex items-center gap-2.5">
            <Flame
              aria-hidden="true"
              className="h-6 w-6 shrink-0 text-gold-ink sm:h-7 sm:w-7"
            />
            <h2
              className={`font-heading text-[28px] font-bold text-brand sm:text-[38px] lg:text-[42px] ${
                lang === "hi"
                  ? "leading-[1.36]"
                  : "leading-[1.2] tracking-tight"
              }`}
            >
              {copy.heading}
            </h2>
          </div>

          <p className="mt-2.5 text-[15px] leading-[1.7] text-muted sm:text-[16.5px]">
            {copy.detailLabels.selectHint}
          </p>

          {/* Compact Availability Pill Badge */}
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-1.5 text-[13px] font-semibold text-gold-light shadow-xs sm:text-[13.5px]">
            <Globe aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
            <span>{copy.badgeText}</span>
          </div>
        </div>

        <div className="mt-7 sm:mt-8">
          <RitualPillExplorer
            lang={lang}
            tabs={copy.tabGroups}
            defaultSelectedId="baglamukhi-havan"
            detailLabels={copy.detailLabels}
            featuredBadge={copy.mahavidya.featuredBadge}
          />
        </div>
      </div>

      {/* Part C: 05. Categories of Havan & Anushthan + Closing Note */}
      <div className="border-b border-line bg-surface-alt/45 py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="text-left">
            <div className="flex items-center gap-2.5">
              <span className="font-ui text-[12px] font-bold tracking-[0.18em] text-gold-ink">
                {copy.categories.number}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-14 bg-gold-bronze/55 sm:w-20"
              />
            </div>
            <h3 className="mt-1.5 font-heading text-[25px] font-bold leading-[1.38] text-brand sm:text-[32px]">
              {copy.categories.heading}
            </h3>
          </div>

          <ol className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5 lg:gap-4">
            {copy.categories.items.map((tier, idx) => {
              const isCulminating = idx === copy.categories.items.length - 1;

              return (
                <li
                  key={tier.number}
                  className={`relative flex flex-col items-center justify-center overflow-hidden border px-3.5 py-5 text-center shadow-soft transition-colors sm:px-4 sm:py-6 ${
                    isCulminating
                      ? "col-span-2 min-h-[168px] border-gold bg-gradient-forest text-on-dark lg:col-span-1 lg:min-h-[215px]"
                      : "min-h-[180px] border-gold-bronze/45 bg-surface text-brand-deep hover:border-brand/60 lg:min-h-[215px]"
                  }`}
                >
                  {/* Crisp Top Gold Accent Bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${
                      isCulminating ? "bg-gold" : "bg-gradient-gold"
                    }`}
                  />

                  {/* Subtle Oversized Corner Watermark Numeral */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-3 top-2 select-none font-ui text-[42px] font-bold leading-none tracking-tighter sm:text-[48px] ${
                      isCulminating
                        ? "text-gold/15"
                        : "text-gold-bronze/15"
                    }`}
                  >
                    {tier.number}
                  </span>

                  <span
                    className={`relative z-10 font-heading text-[15px] font-bold leading-[1.42] sm:text-[16.5px] ${
                      isCulminating ? "text-on-dark" : "text-brand-deep"
                    }`}
                  >
                    {tier.label}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`relative z-10 my-2 h-px w-8 ${
                      isCulminating ? "bg-gold/55" : "bg-gold-bronze/55"
                    }`}
                  />

                  {/* Tier Dakshina / Price */}
                  <span
                    className={`relative z-10 font-ui text-[18px] font-bold tabular-nums tracking-tight sm:text-[20px] ${
                      isCulminating ? "text-gold-light" : "text-brand"
                    }`}
                  >
                    {tier.price}
                  </span>

                  {/* Concise Included Herbs / Samagri Hint */}
                  <span
                    className={`relative z-10 mt-1.5 text-[11.5px] leading-[1.45] sm:text-[12px] ${
                      isCulminating ? "text-on-dark/80" : "text-muted"
                    }`}
                  >
                    {tier.herbsNote}
                  </span>
                </li>
              );
            })}
          </ol>

          {/* Sacred Havan Herbs & Offerings Editorial Grid */}
          <div className="mt-9 border-y border-gold-bronze/35 py-7 sm:mt-10 sm:py-8">
            <div className="max-w-[740px] text-left">
              <div className="flex items-center gap-2.5">
                <Leaf
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-gold-ink"
                />
                <h4 className="font-heading text-[21px] font-bold leading-[1.4] text-brand sm:text-[24px]">
                  {copy.categories.herbsHeading}
                </h4>
              </div>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted sm:text-[15.5px]">
                {copy.categories.herbsSubtitle}
              </p>
            </div>

            <ul
              aria-label={copy.categories.herbsHeading}
              className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6"
            >
              {copy.categories.herbs.map((herb) => (
                <li
                  key={herb}
                  className="flex items-start gap-2 border-b border-gold-bronze/20 pb-2 text-[13.5px] font-medium leading-[1.48] text-ink sm:text-[14.5px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-bronze"
                  />
                  <span>{herb}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-center text-[12.5px] font-medium text-gold-ink">
              {copy.categories.herbsFootnote}
            </p>
          </div>

          <p className="mx-auto mt-7 max-w-[700px] text-center text-[15px] leading-[1.75] text-muted sm:text-[16px]">
            {copy.categories.closingNote}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact#booking"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-brand px-7 py-3 text-[15px] font-semibold text-on-primary shadow-sm transition-colors hover:bg-brand-hover"
            >
              <span>{copy.primaryCta}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>

            <a
              href={generalWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-brand/45 bg-surface px-6 py-3 text-[15px] font-semibold text-brand transition-colors hover:border-brand/75 hover:bg-surface-alt"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-positive" />
              <span>{copy.whatsappLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
