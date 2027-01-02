import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONTACT_NUMBERS, DISHA_PORTRAIT_IMAGE } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";
import { DISHA_KATHA_CONTENT } from "@/lib/katha-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { LotusEmblem } from "@/components/ui/VedicIcons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface DishaOverviewSectionProps {
  lang: Lang;
  /** Renders expanded devotional bio and detailed Katha descriptions on /about. */
  detailed?: boolean;
}

/**
 * Open, borderless editorial section introducing Disha Tiwari Shastri and her Katha/Paath offerings.
 * - Mobile: Left-aligned header -> Compact portrait -> Left-aligned summary, Katha links & CTAs
 * - Desktop: Alternating compact left arched portrait beside header + summary column
 */
export function DishaOverviewSection({
  lang,
  detailed = false,
}: DishaOverviewSectionProps) {
  const copy = DISHA_KATHA_CONTENT[lang];
  const whatsappHref = buildWhatsAppUrl(
    CONTACT_NUMBERS.whatsappDigits,
    copy.whatsappMsg
  );

  return (
    <section
      id="katha"
      aria-labelledby="disha-heading"
      className="bg-canvas pb-10 pt-2 sm:pb-12 sm:pt-3 lg:pb-12 lg:pt-4"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Delicate Open Gold Divider Separating Pandit Ji & Disha Intros */}
        <div className="mb-7 flex items-center gap-4 sm:mb-9">
          <span aria-hidden="true" className="h-px flex-1 bg-gold-bronze/35" />
          <LotusEmblem className="h-5 w-7 shrink-0 text-gold-bronze/80" />
          <span aria-hidden="true" className="h-px flex-1 bg-gold-bronze/35" />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-[260px_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-10 md:gap-y-3 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-x-14">
          {/* 1. Header Block (Left-aligned on all screens) */}
          <div className="text-left md:col-start-2 md:row-start-1 md:self-end">
            <div className="flex items-center gap-2.5">
              <span className={`text-[13.5px] font-bold leading-[1.4] text-gold-ink sm:text-[14.5px] ${lang === "en" ? "tracking-wide" : ""}`}>
                {copy.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-14 bg-gold-bronze/55 sm:w-20"
              />
            </div>

            <h2
              id="disha-heading"
              className={`mt-1.5 font-heading text-[26px] font-bold leading-[1.38] text-brand sm:text-[32px] lg:text-[34px] ${lang === "en" ? "tracking-tight" : ""}`}
            >
              {copy.name}
            </h2>

            <p className="mt-1 text-[14.5px] font-medium text-muted sm:text-[15.5px]">
              {copy.roleLine}
            </p>

            <div
              aria-hidden="true"
              className="mt-3 h-[1.5px] w-24 bg-gold-bronze/55 md:w-28"
            />
          </div>

          {/* 2. Sharp Rectangular Gold-Framed Portrait (Centered, no caption bar) */}
          <div className="my-1 w-full md:col-start-1 md:row-span-2 md:row-start-1 md:my-0 md:w-[260px] md:self-center lg:w-[280px]">
            <div className="overflow-hidden border-2 border-gold-bronze bg-surface-alt shadow-soft">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden sm:aspect-[4/3.6] md:aspect-[4/4.8]">
                <Image
                  src={DISHA_PORTRAIT_IMAGE}
                  alt={copy.portraitAlt}
                  fill
                  quality={85}
                  sizes="(max-width: 767px) 100vw, 280px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* 3. Summary, Katha Links & Action Buttons (Left-aligned) */}
          <div className="text-left md:col-start-2 md:row-start-2 md:self-start">
            <p className="max-w-[700px] text-[15px] leading-[1.75] text-ink/90 sm:text-[16px]">
              {detailed ? copy.detailedBio : copy.overview}
            </p>

            {/* Clean Editorial Katha Links with Gold Diamond Separators */}
            <ul
              aria-label={copy.kathaListTitle}
              className="mt-4 flex flex-wrap items-center justify-start gap-x-3 gap-y-2"
            >
              {copy.kathas.map((item, index) => (
                <li key={item.id} className="inline-flex items-center gap-3">
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-bronze/75"
                    />
                  )}
                  <Link
                    href="/katha"
                    className="font-heading text-[14.5px] font-semibold text-brand-deep underline decoration-gold-bronze/45 underline-offset-4 transition-colors hover:text-gold-ink hover:decoration-gold-bronze sm:text-[15.5px]"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Primary Details Link + WhatsApp */}
            <div className="mt-6 flex flex-wrap items-center justify-start gap-3.5">
              <Link
                href="/katha"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-2.5 text-[14.5px] font-semibold text-on-primary shadow-sm transition-colors hover:bg-brand-hover sm:text-[15px]"
              >
                <span>{copy.detailsCta}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand/40 bg-surface px-5 py-2.5 text-[14.5px] font-semibold text-brand transition-colors hover:border-brand/70 hover:bg-surface-alt sm:text-[15px]"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-positive" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Expanded Katha Details Ledger (Shown only on /about page) */}
        {detailed && (
          <div className="mt-10 border-t border-gold-bronze/30 pt-7">
            <h3 className="font-heading text-[20px] font-bold text-brand sm:text-[23px]">
              {copy.detailedListHeading}
            </h3>

            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {copy.kathas.map((katha) => (
                <li
                  key={katha.id}
                  className="border-b border-gold-bronze/25 pb-3.5"
                >
                  <Link
                    href="/katha"
                    className="font-heading text-[16.5px] font-bold text-brand transition-colors hover:text-gold-ink"
                  >
                    {katha.title}
                  </Link>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                    {katha.shortDesc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
