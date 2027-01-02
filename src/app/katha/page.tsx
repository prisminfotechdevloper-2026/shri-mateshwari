import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getLang } from "@/lib/i18n";
import { KATHA_PAGE_CONTENT } from "@/lib/katha-data";
import { KathaHero } from "@/components/sections/katha/KathaHero";
import { KathaProgramsExplorer } from "@/components/sections/katha/KathaProgramsExplorer";
import { LotusEmblem } from "@/components/ui/VedicIcons";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "संगीतमय कथा एवं पाठ सेवाएं — दिशा तिवारी शास्त्री",
        alternates: { canonical: "/katha" },
        description:
          "आचार्य वशिष्ठ संजयनिवास तिवारी जी के मार्गदर्शन में दिशा तिवारी शास्त्री द्वारा श्रीमद्भागवत कथा, पितृ भागवत, शिव महापुराण, श्रीराम कथा, नानी बाई रो मायरो, सत्यनारायण कथा व सुंदरकांड पाठ।",
      }
    : {
        title: "Musical Katha & Paath Services — Disha Tiwari Shastri",
        alternates: { canonical: "/katha" },
        description:
          "Shrimad Bhagwat Katha, Pitru Bhagwat, Shiv Mahapuran, Shri Ram Katha, Nani Bai Ro Mayro, Satyanarayan Katha & Sundarkand Paath by Disha Tiwari Shastri.",
      };
}

/**
 * Full Katha Page (Server Component):
 * 1. Full-Bleed Auto-Sliding Hero (Disha + Pandit Ji)
 * 2. Interactive Katha Programs Explorer (All 7 Offerings)
 * 3. Seven-Day Shrimad Bhagwat Katha Flow
 * 4. Core Teachings & Organizer Preparation Checklist
 * 5. Related Services Navigation
 */
export default async function KathaPage() {
  const lang = await getLang();
  const copy = KATHA_PAGE_CONTENT[lang];

  return (
    <main id="main-content" className="flex-1 bg-canvas">
      {/* 1. Full-Bleed Auto-Sliding Hero */}
      <KathaHero hero={copy.hero} />

      {/* 2. Interactive Katha Programs Explorer */}
      <section
        id="katha-programs"
        aria-labelledby="katha-programs-heading"
        className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14"
      >
        <div className="mb-7 max-w-[780px] text-left sm:mb-8">
          <div className="flex items-center gap-2.5">
            <LotusEmblem className="h-5 w-7 shrink-0 text-gold-bronze" />
            <span className={`text-[13px] font-bold leading-[1.4] text-gold-ink sm:text-[14px] ${lang === "en" ? "tracking-wide" : ""}`}>
              {copy.programs.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-16 bg-gold-bronze/55 sm:w-28"
            />
          </div>

          <h2
            id="katha-programs-heading"
            className={`mt-2 font-heading text-[28px] font-bold leading-[1.38] text-brand sm:text-[36px] lg:text-[40px] ${lang === "en" ? "tracking-tight" : ""}`}
          >
            {copy.programs.heading}
          </h2>

          <p className="mt-2 text-[15px] leading-[1.7] text-muted sm:text-[16px]">
            {copy.programs.subtitle}
          </p>
        </div>

        <KathaProgramsExplorer programs={copy.programs} />
      </section>

      {/* 3. Seven-Day Shrimad Bhagwat Katha Flow */}
      <section
        aria-labelledby="seven-day-heading"
        className="border-y border-line bg-surface-alt/50 py-10 sm:py-12 lg:py-14"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
          <div className="mb-7 max-w-[760px] text-left sm:mb-8">
            <div className="flex items-center gap-2.5">
              <LotusEmblem className="h-5 w-7 shrink-0 text-gold-bronze" />
              <span className={`text-[13px] font-bold leading-[1.4] text-gold-ink sm:text-[14px] ${lang === "en" ? "tracking-wide" : ""}`}>
                {copy.sevenDay.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-16 bg-gold-bronze/55 sm:w-28"
              />
            </div>

            <h2
              id="seven-day-heading"
              className={`mt-2 font-heading text-[26px] font-bold leading-[1.38] text-brand sm:text-[34px] lg:text-[38px] ${lang === "en" ? "tracking-tight" : ""}`}
            >
              {copy.sevenDay.heading}
            </h2>

            <p className="mt-2 text-[15px] leading-[1.7] text-muted sm:text-[16px]">
              {copy.sevenDay.subtitle}
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {copy.sevenDay.steps.map((step, idx) => (
              <li
                key={step.day}
                className={`relative flex flex-col border p-5 shadow-soft ${
                  idx === copy.sevenDay.steps.length - 1
                    ? "border-gold bg-gradient-forest text-on-dark md:col-span-2 lg:col-span-1"
                    : "border-gold-bronze/40 bg-surface text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 ${
                    idx === copy.sevenDay.steps.length - 1
                      ? "bg-gold"
                      : "bg-gradient-gold"
                  }`}
                />
                <span
                  className={`font-ui text-[12px] font-bold leading-[1.4] ${
                    lang === "en" ? "tracking-wider uppercase" : ""
                  } ${
                    idx === copy.sevenDay.steps.length - 1
                      ? "text-gold-light"
                      : "text-gold-ink"
                  }`}
                >
                  {step.day} • {step.time}
                </span>
                <p
                  className={`mt-2.5 font-heading text-[16.5px] font-bold leading-[1.42] ${
                    idx === copy.sevenDay.steps.length - 1
                      ? "text-on-dark"
                      : "text-brand-deep"
                  }`}
                >
                  {step.title}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Core Teachings & Organizer Preparation Checklist */}
      <section className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Core Teachings */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <span className={`text-[13px] font-bold leading-[1.4] text-gold-ink ${lang === "en" ? "tracking-wide" : ""}`}>
                {copy.teachingsAndHost.teachingsEyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-16 bg-gold-bronze/55"
              />
            </div>
            <h2 className="mt-1.5 font-heading text-[25px] font-bold leading-[1.38] text-brand sm:text-[30px]">
              {copy.teachingsAndHost.teachingsHeading}
            </h2>

            <ul className="mt-5 space-y-4">
              {copy.teachingsAndHost.teachings.map((item) => (
                <li
                  key={item.title}
                  className="border-l-2 border-gold-bronze bg-surface px-5 py-4 shadow-xs"
                >
                  <h3 className="font-heading text-[18px] font-bold text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Organizer Checklist */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <span className={`text-[13px] font-bold leading-[1.4] text-gold-ink ${lang === "en" ? "tracking-wide" : ""}`}>
                {copy.teachingsAndHost.checklistEyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-16 bg-gold-bronze/55"
              />
            </div>
            <h2 className="mt-1.5 font-heading text-[25px] font-bold leading-[1.38] text-brand sm:text-[30px]">
              {copy.teachingsAndHost.checklistHeading}
            </h2>

            <div className="mt-5 rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-6">
              <ul className="space-y-3.5">
                {copy.teachingsAndHost.checklist.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-ink/90"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-positive"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Related Real Routes Strip */}
      <section className="border-t border-line bg-surface-alt/40 py-10 sm:py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
          <h2 className="font-heading text-[22px] font-bold text-brand sm:text-[26px]">
            {copy.related.heading}
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {copy.related.items.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-soft transition-colors hover:border-gold-bronze/70"
              >
                <div>
                  <h3 className="font-heading text-[18px] font-bold text-brand group-hover:text-gold-ink">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                    {rel.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand">
                  <span>{copy.related.linkLabel}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
