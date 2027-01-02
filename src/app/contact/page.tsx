import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, ExternalLink, MapPin, Phone, Route } from "lucide-react";
import { CONTACT_NUMBERS, SANSTHA_INFO } from "@/lib/constants";
import {
  CONTACT_CONTENT,
  GOOGLE_MAPS_NALKHEDA_URL,
  GOOGLE_MAPS_PIRAWA_URL,
} from "@/lib/contact-data";
import { getLang } from "@/lib/i18n";
import { UnifiedContactForm } from "@/components/sections/contact/UnifiedContactForm";
import { TravelRoutesSection } from "@/components/sections/contact/TravelRoutesSection";
import { LotusEmblem } from "@/components/ui/VedicIcons";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "संपर्क एवं पूजा बुकिंग — माँ बगलामुखी सिद्धपीठ, नलखेड़ा व पिड़ावा",
        alternates: { canonical: "/contact" },
        description:
          "आचार्य वशिष्ठ संजयनिवास तिवारी जी से पूजा, हवन, कथा एवं ज्योतिष परामर्श हेतु संपर्क करें — श्रेणी-आधारित बुकिंग फ़ॉर्म, सीधे नंबर और नलखेड़ा पहुँचने का मार्ग व दूरी।",
      }
    : {
        title: "Contact & Booking — Maa Baglamukhi Siddhpeeth, Nalkheda & Pirawa",
        alternates: { canonical: "/contact" },
        description:
          "Reach Acharya Vashishth Sanjayniwas Tiwari Ji for Puja, Havan, Katha & Jyotish booking — unified categorized form, direct phone numbers, and complete Nalkheda travel guide.",
      };
}

/**
 * Full Contact & Booking Page (Server Component):
 * Real Mandir Photo Hero -> Unified Categorized Form + Contact Info Sidebar -> Travel Routes & km Details.
 */
export default async function ContactPage() {
  const lang = await getLang();
  const copy = CONTACT_CONTENT[lang];
  const sanstha = SANSTHA_INFO[lang];

  return (
    <main id="main-content" className="flex-1 bg-canvas">
      {/* 1. Mandir Photo Hero with Rich Deep Forest Color Overlay */}
      <section className="relative overflow-hidden border-b border-gold/30 bg-brand-deep text-on-dark">
        <Image
          src="/images/gallery/baglamukhi-mandir.jpg"
          alt={copy.hero.imageAlt}
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Deep Forest Tinted Gradient Overlay: AAA readability left, radiant temple right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C211A]/94 via-[#102B23]/82 to-[#183D32]/52"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C211A]/65 via-transparent to-[#0C211A]/25"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="max-w-[740px] text-left">
            <div className="flex items-center gap-2.5">
              <LotusEmblem className="h-5 w-7 shrink-0 text-gold" />
              <span className={`text-[13px] font-bold leading-[1.4] text-gold-light ${lang === "en" ? "tracking-wider uppercase" : ""}`}>
                {copy.hero.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-16 bg-gold-light/45 sm:w-28"
              />
            </div>

            <h1
              className={`mt-2.5 font-heading text-[32px] font-bold text-on-dark [text-shadow:0_1px_4px_rgba(0,0,0,0.45)] sm:text-[42px] lg:text-[48px] ${
                lang === "hi"
                  ? "leading-[1.36]"
                  : "leading-[1.18] tracking-tight"
              }`}
            >
              {copy.hero.heading}
            </h1>

            <p className="mt-3 max-w-[660px] text-[15.5px] leading-[1.75] text-on-dark/92 sm:text-[17px]">
              {copy.hero.subtitle}
            </p>

            {/* Quick Section Jump Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#booking"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-gold px-5 py-2.5 text-[14.5px] font-bold text-brand-deep shadow-sm transition-opacity hover:opacity-95"
              >
                <Calendar aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span>{copy.hero.ctaForm}</span>
              </a>

              <a
                href="#routes"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-gold/55 bg-brand-deep/75 px-5 py-2.5 text-[14.5px] font-semibold text-on-dark backdrop-blur-xs transition-colors hover:border-gold hover:bg-brand"
              >
                <Route aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-light" />
                <span>{copy.hero.ctaRoutes}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Unified Categorized Form + Contact Info Sidebar */}
      <section className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left: Single Smart Categorized Form */}
          <div className="lg:col-span-8">
            <UnifiedContactForm lang={lang} copy={copy.form} />
          </div>

          {/* Right: Direct Contact Information Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Phones */}
            <article className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-gold-light">
                <Phone aria-hidden="true" className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-heading text-[19px] font-bold text-brand">
                {copy.infoCards.phoneTitle}
              </h2>
              <div className="mt-3 space-y-3">
                <div>
                  <a
                    href={`tel:${CONTACT_NUMBERS.primaryTel}`}
                    className="block font-ui text-[18px] font-bold tabular-nums text-ink hover:text-brand"
                  >
                    {CONTACT_NUMBERS.primaryDisplay}
                  </a>
                  <span className="text-[12.5px] text-muted">
                    {copy.infoCards.phonePrimaryNote}
                  </span>
                </div>
                <div className="border-t border-line pt-2.5">
                  <a
                    href={`tel:${CONTACT_NUMBERS.secondaryTel}`}
                    className="block font-ui text-[18px] font-bold tabular-nums text-ink hover:text-brand"
                  >
                    {CONTACT_NUMBERS.secondaryDisplay}
                  </a>
                  <span className="text-[12.5px] text-muted">
                    {copy.infoCards.phoneSecondaryNote}
                  </span>
                </div>
              </div>
            </article>

            {/* Pirawa Center */}
            <article className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-gold-light">
                <MapPin aria-hidden="true" className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-heading text-[19px] font-bold text-brand">
                {copy.infoCards.pirawaTitle}
              </h2>
              <p className="mt-2 font-heading text-[15px] font-semibold text-ink">
                {sanstha.name}
              </p>
              <p className="mt-1 text-[14px] leading-relaxed text-muted">
                {sanstha.address}
              </p>
              <a
                href={GOOGLE_MAPS_PIRAWA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand hover:text-gold-ink"
              >
                <span>{copy.infoCards.mapLabel}</span>
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </article>

            {/* Nalkheda Siddhpeeth */}
            <article className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-gold-light">
                <LotusEmblem className="h-6 w-7" />
              </div>
              <h2 className="mt-4 font-heading text-[19px] font-bold text-brand">
                {copy.infoCards.siddhpeethTitle}
              </h2>
              <p className="mt-2 text-[14.5px] font-semibold leading-relaxed text-ink">
                {copy.infoCards.siddhpeethAddress}
              </p>
              <p className="mt-1 text-[13.5px] text-muted">
                {copy.infoCards.siddhpeethNote}
              </p>
              <a
                href={GOOGLE_MAPS_NALKHEDA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand hover:text-gold-ink"
              >
                <span>{copy.infoCards.mapLabel}</span>
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </article>
          </aside>
        </div>
      </section>

      {/* 3. Travel Routes & Approximate Distances to Nalkheda */}
      <TravelRoutesSection
        routes={copy.routes}
        mapLabel={copy.infoCards.mapLabel}
      />
    </main>
  );
}
