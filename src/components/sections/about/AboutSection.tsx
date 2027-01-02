import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { ABOUT_CONTENT, type AboutHighlight } from "@/lib/about-data";
import {
  ABOUT_PORTRAIT_IMAGE,
  CONTACT_NUMBERS,
  SANSTHA_INFO,
} from "@/lib/constants";
import type { Lang } from "@/lib/i18n";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  HavanFlameEmblem,
  KundliEmblem,
  LotusEmblem,
} from "@/components/ui/VedicIcons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface AboutSectionProps {
  lang: Lang;
  /** Renders semantic <h1> on the dedicated /about route and <h2> when embedded on /. */
  asPage?: boolean;
  /** Shows expanded lineage, institution & service scope details on /about. */
  detailed?: boolean;
}

function HighlightIcon({ id }: { id: AboutHighlight["id"] }) {
  const iconClass = "h-10 w-10 shrink-0 text-gold-bronze";
  switch (id) {
    case "kundli":
      return <KundliEmblem className={iconClass} />;
    case "havan":
      return <HavanFlameEmblem className={iconClass} />;
    case "mahavidya":
      return <LotusEmblem className={iconClass} />;
  }
}

/**
 * Editorial About section matching the approved Sacred Forest & Antique Gold bio layout:
 * detailed introduction, lineage, 3 core Vedic highlights, arched portrait nameplate,
 * and the Das Mahavidya sage band below.
 */
export function AboutSection({
  lang,
  asPage = false,
  detailed = false,
}: AboutSectionProps) {
  const copy = ABOUT_CONTENT[lang];
  const HeadingTag = asPage ? "h1" : "h2";
  const whatsappHref = buildWhatsAppUrl(
    CONTACT_NUMBERS.whatsappDigits,
    copy.whatsappMsg
  );

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-canvas"
    >
      {/* Main Editorial Bio Grid */}
      <div className="mx-auto max-w-[1280px] px-5 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-7 lg:px-12 lg:pb-8 lg:pt-8">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-0">
          {/* 1. Header & Bio Copy */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 xl:col-span-8">
            {/* Eyebrow Rule with Centered Lotus Emblem */}
            <div className="flex items-center gap-3.5">
              <span className={`shrink-0 font-heading text-[18px] sm:text-[20px] font-bold leading-[1.4] text-gold-ink ${lang === "en" ? "tracking-wide" : ""}`}>
                {copy.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gold-bronze/50"
              />
              <LotusEmblem className="h-7 w-9 shrink-0 text-gold-bronze" />
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gold-bronze/50"
              />
            </div>

            {/* Name, Role & Lineage */}
            <HeadingTag
              id="about-heading"
              className={`mt-4 font-heading text-[30px] sm:text-[38px] lg:text-[42px] xl:text-[44px] font-bold text-brand ${
                lang === "hi"
                  ? "leading-[1.36]"
                  : "leading-[1.2] tracking-tight"
              }`}
            >
              {copy.name}
            </HeadingTag>

            <p className="mt-2 font-heading text-[20px] sm:text-[23px] font-bold leading-[1.42] text-ink">
              {copy.role}
            </p>

            <p className="mt-1.5 text-[15.5px] sm:text-[17px] font-medium text-muted">
              {copy.lineage}
            </p>

            {/* Full Bronze-Gold Section Rule */}
            <div
              aria-hidden="true"
              className="mt-4 h-[1.5px] w-full bg-gold-bronze/55"
            />

            {/* Bio Copy */}
            <div className="mt-5 space-y-3.5 text-[15.5px] sm:text-[16.5px] leading-[1.78] text-ink/90">
              <p className="font-semibold text-ink">{copy.greeting}</p>
              {copy.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* 2. Arched Gold-Framed Portrait (Shown before highlights on mobile, right column on desktop) */}
          <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:pt-2 xl:col-span-4 xl:col-start-9">
            <figure className="mx-auto w-full max-w-[390px] lg:ml-auto lg:mr-0 lg:max-w-[400px]">
              <div className="overflow-hidden rounded-t-[175px] rounded-b-[26px] border-[3px] border-gold-bronze bg-brand-deep shadow-soft">
                <div className="relative aspect-[4/4.85] w-full overflow-hidden bg-surface-alt">
                  <Image
                    src={ABOUT_PORTRAIT_IMAGE}
                    alt={copy.portraitAlt}
                    fill
                    priority={asPage}
                    quality={85}
                    sizes="(max-width: 1023px) 390px, 400px"
                    className="object-cover object-top"
                  />
                </div>

                {/* Integrated Dark Forest Nameplate */}
                <figcaption className="border-t-2 border-gold-bronze/70 bg-brand-deep px-5 py-4 text-center">
                  <span className="block font-heading text-[18px] sm:text-[19px] font-bold leading-[1.4] text-on-dark">
                    {copy.name}
                  </span>
                  <span className="mt-1 inline-flex items-center justify-center gap-1.5 text-[13.5px] font-medium text-gold-light">
                    <MapPin
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-gold"
                    />
                    <span>{copy.portraitLocation}</span>
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* 3. 3-Column Highlights Row & Action Buttons */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 xl:col-span-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-gold-bronze/35 lg:mt-8">
              {copy.highlights.map((item, idx) => (
                <div
                  key={item.id}
                  className={`flex items-start gap-3.5 ${
                    idx === 0
                      ? "sm:pr-5"
                      : idx === 1
                        ? "sm:px-5"
                        : "sm:pl-5"
                  }`}
                >
                  <HighlightIcon id={item.id} />
                  <div className="min-w-0">
                    <h3 className="font-heading text-[16.5px] font-bold leading-[1.42] text-brand">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.6] text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Contact Numbers & Verified Pirawa Address */}
            <div className="mt-7 space-y-2 border-y border-gold-bronze/35 py-3.5 text-[14.5px] font-medium text-ink sm:text-[15.5px]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <Phone
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-gold-ink"
                />
                <span className="text-muted">{copy.mobileLabel}:</span>
                <a
                  href={`tel:${CONTACT_NUMBERS.primaryTel}`}
                  className="font-semibold tabular-nums text-brand transition-colors hover:text-gold-ink"
                >
                  {CONTACT_NUMBERS.primaryDisplay}
                </a>
                <span aria-hidden="true" className="text-gold-bronze/70">
                  |
                </span>
                <a
                  href={`tel:${CONTACT_NUMBERS.secondaryTel}`}
                  className="font-semibold tabular-nums text-brand transition-colors hover:text-gold-ink"
                >
                  {CONTACT_NUMBERS.secondaryDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2 text-[13.5px] text-muted sm:text-[14px]">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink"
                />
                <span>{SANSTHA_INFO[lang].address}</span>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact#booking"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-brand px-7 py-3 text-[15.5px] font-semibold text-on-primary shadow-sm transition-colors hover:bg-brand-hover"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-brand/45 bg-surface px-6 py-3 text-[15.5px] font-semibold text-brand transition-colors hover:border-brand/75 hover:bg-surface-alt"
              >
                <WhatsAppIcon className="h-[19px] w-[19px] shrink-0 text-positive" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Expanded Editorial Details Band (Shown only on /about page) */}
        {detailed && (
          <div className="mt-10 border-t border-gold-bronze/35 pt-8 sm:mt-12">
            <h3 className="font-heading text-[21px] font-bold text-brand sm:text-[24px]">
              {copy.detailedFactsTitle}
            </h3>

            <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {copy.detailedFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-l-2 border-gold-bronze bg-surface-alt/45 px-4 py-3.5"
                >
                  <dt className={`text-[12px] font-bold leading-[1.4] text-gold-ink ${lang === "en" ? "tracking-wide uppercase" : ""}`}>
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-heading text-[15.5px] font-bold leading-[1.42] text-brand-deep">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 max-w-[920px] text-[15px] leading-[1.78] text-ink/90 sm:text-[16px]">
              {copy.detailedNote}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
