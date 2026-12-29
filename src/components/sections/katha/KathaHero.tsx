import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Flower2, Landmark } from "lucide-react";
import { HERO_KATHA_PATH } from "@/lib/constants";
import MandalaWatermark from "@/components/ui/MandalaWatermark";
import {
  HeroGoldArch,
  HeroIvoryWave,
  HeroPillarsBar,
} from "@/components/ui/HeroDecorations";
import type { Lang } from "@/lib/i18n";

interface KathaHeroProps {
  lang: Lang;
  whatsappUrl: string;
}

const EMBERS = [
  { left: "48%", bottom: "20%", size: 4, dur: "7.2s", delay: "0s" },
  { left: "53%", bottom: "14%", size: 3, dur: "8.4s", delay: "1.6s" },
  { left: "42%", bottom: "26%", size: 3.5, dur: "7.8s", delay: "2.4s" },
  { left: "58%", bottom: "22%", size: 3, dur: "6.9s", delay: "3.7s" },
  { left: "36%", bottom: "18%", size: 2.5, dur: "9.1s", delay: "0.9s" },
];

export default function KathaHero({ lang, whatsappUrl }: KathaHeroProps) {
  const pillars = [
    {
      icon: BookOpen,
      hi: "आध्यात्मिक ज्ञान",
      en: "Spiritual Knowledge",
    },
    {
      icon: Flower2,
      hi: "दिव्य आशीर्वाद",
      en: "Divine Blessings",
    },
    {
      icon: Landmark,
      hi: "सनातन परंपरा",
      en: "Sacred Tradition",
    },
  ];

  return (
    <section className="relative w-full bg-[#240407] text-[#FAF6ED] overflow-hidden">
      {/* Subtle Top-Left Rotating Mandala Filigree */}
      <MandalaWatermark
        className="pointer-events-none select-none absolute -left-24 -top-10 w-[280px] sm:w-[360px] h-[280px] sm:h-[360px] opacity-[0.09] animate-mandala-slow z-10"
        stroke="#D4AF37"
      />

      {/* Main Hero Canvas */}
      <div className="relative lg:min-h-[680px] flex flex-col justify-between pt-22 sm:pt-24 lg:pt-28">
        {/* Desktop Background: Disha Tiwari Shastri in Warm Temple Katha Mandap */}
        <Image
          src={HERO_KATHA_PATH}
          alt={
            lang === "hi"
              ? "कथावाचिका दिशा तिवारी शास्त्री — श्रीमद्भागवत कथा व्यासपीठ"
              : "Katha Vachika Disha Tiwari Shastri at Shrimad Bhagwat Katha mandap"
          }
          fill
          priority
          sizes="100vw"
          className="hidden lg:block object-cover object-[80%_top] opacity-95"
        />

        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#260407]/96 via-[#2B0609]/66 to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-gradient-to-b from-[#1F0407]/75 via-transparent to-[#240407]/94"
        />

        {/* Sweeping Metallic Gold Arch Curve (Desktop Signature Detail) */}
        <HeroGoldArch gradientId="kathaGoldArch" />

        {/* Subtle Floating Golden Embers */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {EMBERS.map((e, i) => (
            <span
              key={i}
              style={{
                left: e.left,
                bottom: e.bottom,
                width: `${e.size}px`,
                height: `${e.size}px`,
                ["--ember-dur" as string]: e.dur,
                ["--ember-delay" as string]: e.delay,
              }}
              className="absolute rounded-full bg-[#F5DC9A] blur-[0.5px] shadow-[0_0_8px_#D4AF37] animate-ember"
            />
          ))}
        </div>

        {/* Mobile/Tablet Framed Portrait Card (100% Unobstructed Disha Tiwari Shastri) */}
        <div className="lg:hidden relative z-20 max-w-[1280px] mx-auto w-full px-4 sm:px-6 pt-2 pb-4">
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] max-h-[320px] rounded-[22px] overflow-hidden border border-[#D4AF37]/45 shadow-[0_18px_42px_rgba(0,0,0,0.45)] bg-[#1A0406]">
            <Image
              src={HERO_KATHA_PATH}
              alt={
                lang === "hi"
                  ? "कथावाचिका दिशा तिवारी शास्त्री — श्रीमद्भागवत कथा व्यासपीठ"
                  : "Katha Vachika Disha Tiwari Shastri at Shrimad Bhagwat Katha mandap"
              }
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1px"
              className="object-cover object-[84%_10%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1F0407]/80 via-transparent to-transparent"
            />
            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A0406]/80 backdrop-blur-sm border border-[#D4AF37]/45 px-3 py-1 text-[11px] font-medium text-[#E9C878]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                {lang === "hi" ? "दिशा तिवारी शास्त्री • व्यासपीठ" : "Disha Tiwari Shastri • Katha Vachika"}
              </span>
            </div>
          </div>
        </div>

        {/* Left Editorial Content */}
        <div className="relative z-20 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-7 my-auto py-2 sm:py-5 lg:py-6">
          <div className="max-w-[600px] space-y-4 sm:space-y-5">
            {/* Gold Bordered Eyebrow Pill */}
            <div className="animate-hero-1 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#2B0609]/70 backdrop-blur-sm px-4 py-1.5">
              <span className="text-[#D4AF37] text-[9px]">◆</span>
              <p className="font-eyebrow text-[10.5px] sm:text-[11px] font-semibold text-[#FAF6ED]/92">
                {lang === "hi"
                  ? "कथावाचिका • दिशा तिवारी शास्त्री"
                  : "KATHA VACHIKA • DISHA TIWARI SHASTRI"}
              </p>
              <span className="text-[#D4AF37] text-[9px]">◆</span>
            </div>

            {/* Grand Two-Line Display Headline with Gold Flourish */}
            <div className="animate-hero-2 space-y-1.5">
              <h1
                className={`font-heading font-semibold text-[#FAF6ED] ${
                  lang === "hi"
                    ? "text-[32px] sm:text-[46px] lg:text-[52px] leading-[1.2] tracking-normal"
                    : "text-[36px] sm:text-[50px] lg:text-[58px] leading-[1.08] tracking-[-0.015em]"
                }`}
              >
                {lang === "hi" ? (
                  <>
                    <span className="block">श्रीमद्भागवत</span>
                    <span className="block text-[40px] sm:text-[62px] lg:text-[72px] leading-[1.22] text-gold-gradient">
                      कथा महोत्सव
                    </span>
                  </>
                ) : (
                  <>
                    <span className="block">Shrimad Bhagwat</span>
                    <span className="block text-[50px] sm:text-[72px] lg:text-[84px] leading-[1.06] text-gold-gradient">
                      Katha
                    </span>
                  </>
                )}
              </h1>

              {/* Delicate Gold Brush Flourish */}
              <svg
                viewBox="0 0 320 22"
                fill="none"
                aria-hidden="true"
                className="w-44 sm:w-64 h-4 sm:h-5 -mt-1"
              >
                <defs>
                  <linearGradient id="kathaFlourish" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E9C878" stopOpacity="0.95" />
                    <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#8B6F47" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 2 14 C 78 2, 168 22, 316 8"
                  stroke="url(#kathaFlourish)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M 18 18 C 96 9, 178 23, 272 13"
                  stroke="url(#kathaFlourish)"
                  strokeWidth="1"
                  strokeOpacity="0.55"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Subtitle with Soft Gold Accent */}
            <p className="animate-hero-3 text-[15px] sm:text-[17.5px] leading-[1.68] text-[#FAF6ED]/88 max-w-[520px]">
              {lang === "hi" ? (
                <>
                  दिशा तिवारी शास्त्री के संगीतमय वाचन में{" "}
                  <strong className="text-[#E9C878] font-semibold">
                    श्रीमद्भागवत कथा
                  </strong>
                  , शिव महापुराण, श्रीराम कथा एवं नानी बाई रो मायरो — कलश यात्रा, व्यास पूजन एवं संध्या आरती सहित।
                </>
              ) : (
                <>
                  Musical recitals of{" "}
                  <strong className="text-[#E9C878] font-semibold">
                    Shrimad Bhagwat Katha
                  </strong>
                  , Shiv Mahapuran, Shriram Katha, and Nani Bai Ro Mayro with
                  Kalash Yatra, Vyas Poojan, and evening Aarti.
                </>
              )}
            </p>

            {/* Dual Pill CTAs */}
            <div className="animate-hero-4 flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F5DC9A] via-[#E9C878] to-[#D4AF37] hover:brightness-105 text-[#1A1A1A] text-[14.5px] sm:text-[15px] font-semibold px-6 sm:px-7 py-3 sm:py-3.5 shadow-[0_10px_28px_rgba(212,175,55,0.32)] transition-[transform,filter,border-color,background-color,box-shadow] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>{lang === "hi" ? "तिथि पूछें" : "Enquire for Dates"}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <Link
                href="#katha-programs"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#1F0407]/55 backdrop-blur-sm hover:border-[#E9C878] hover:bg-[#D4AF37]/15 text-[#FAF6ED] text-[14.5px] sm:text-[15px] font-medium px-6 sm:px-7 py-3 sm:py-3.5 transition-[transform,filter,border-color,background-color,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
              >
                <BookOpen className="w-4 h-4 text-[#E9C878] shrink-0" />
                <span>{lang === "hi" ? "और जानें" : "Know More"}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Floating Glass Pillars Bar */}
        <HeroPillarsBar items={pillars} lang={lang} />
      </div>

      {/* Organic Sacred Ivory Wave Transition */}
      <HeroIvoryWave />
    </section>
  );
}
