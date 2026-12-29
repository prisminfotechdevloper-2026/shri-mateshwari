import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Flower2, Landmark } from "lucide-react";
import { HERO_KATHA_PATH } from "@/lib/constants";
import MandalaWatermark from "@/components/ui/MandalaWatermark";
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
      <div className="relative min-h-[600px] sm:min-h-[660px] lg:min-h-[680px] flex flex-col justify-between pt-24 sm:pt-26 lg:pt-28">
        {/* Background: Real Disha Tiwari Shastri in Warm Temple Katha Mandap */}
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
          className="object-cover object-[76%_8%] sm:object-[74%_10%] lg:object-[80%_top] opacity-95"
        />

        {/* Strong Mobile Readability Scrim + Desktop Arch Split */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#260407]/96 via-[#2B0609]/88 to-[#2B0609]/70 lg:via-[#2B0609]/66 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1F0407]/75 via-transparent to-[#240407]/94"
        />

        {/* Sweeping Metallic Gold Arch Curve (Desktop Signature Detail) */}
        <svg
          viewBox="0 0 1440 860"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden lg:block pointer-events-none select-none absolute inset-0 w-full h-full z-10"
        >
          <defs>
            <linearGradient id="kathaGoldArch" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F8E3A3" stopOpacity="0.9" />
              <stop offset="48%" stopColor="#D4AF37" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#8B6F47" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path
            d="M 885,-20 C 720,175 660,415 705,860"
            fill="none"
            stroke="url(#kathaGoldArch)"
            strokeWidth="2.6"
          />
          <path
            d="M 902,-20 C 742,180 682,420 726,860"
            fill="none"
            stroke="url(#kathaGoldArch)"
            strokeWidth="1"
            strokeOpacity="0.48"
          />
        </svg>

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

        {/* Left Editorial Content */}
        <div className="relative z-20 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-7 my-auto py-5 sm:py-6">
          <div className="max-w-[600px] space-y-5 sm:space-y-6">
            {/* Gold Bordered Eyebrow Pill */}
            <div className="animate-hero-1 inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/45 bg-[#2B0609]/70 backdrop-blur-sm px-4 sm:px-5 py-1.5">
              <span className="text-[#D4AF37] text-[10px]">◆</span>
              <p className="font-eyebrow text-[10.5px] sm:text-[11px] font-semibold text-[#FAF6ED]/92">
                {lang === "hi"
                  ? "कथावाचिका • दिशा तिवारी शास्त्री"
                  : "KATHA VACHIKA • DISHA TIWARI SHASTRI"}
              </p>
              <span className="text-[#D4AF37] text-[10px]">◆</span>
            </div>

            {/* Grand Two-Line Display Headline with Gold Flourish */}
            <div className="animate-hero-2 space-y-1.5">
              <h1
                className={`font-heading font-semibold text-[#FAF6ED] ${
                  lang === "hi"
                    ? "text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.2] tracking-normal"
                    : "text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.08] tracking-[-0.015em]"
                }`}
              >
                {lang === "hi" ? (
                  <>
                    <span className="block">श्रीमद्भागवत</span>
                    <span className="block text-[46px] sm:text-[62px] lg:text-[72px] leading-[1.22] text-gold-gradient">
                      कथा महोत्सव
                    </span>
                  </>
                ) : (
                  <>
                    <span className="block">Shrimad Bhagwat</span>
                    <span className="block text-[54px] sm:text-[72px] lg:text-[84px] leading-[1.06] text-gold-gradient">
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
                className="w-48 sm:w-64 h-4 sm:h-5 -mt-1"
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
            <p className="animate-hero-3 text-[16px] sm:text-[18px] leading-[1.68] text-[#FAF6ED]/88 max-w-[520px]">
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
            <div className="animate-hero-4 flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#F5DC9A] via-[#E9C878] to-[#D4AF37] hover:brightness-105 text-[#1A1A1A] text-[15px] font-semibold px-7 py-3.5 shadow-[0_10px_28px_rgba(212,175,55,0.32)] transition-[transform,filter,border-color,background-color,box-shadow] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>{lang === "hi" ? "तिथि पूछें" : "Enquire for Dates"}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <Link
                href="#katha-programs"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#D4AF37]/50 bg-[#1F0407]/55 backdrop-blur-sm hover:border-[#E9C878] hover:bg-[#D4AF37]/15 text-[#FAF6ED] text-[15px] font-medium px-7 py-3.5 transition-[transform,filter,border-color,background-color,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
              >
                <BookOpen className="w-4 h-4 text-[#E9C878] shrink-0" />
                <span>{lang === "hi" ? "और जानें" : "Know More"}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Floating Glass Pillars Bar */}
        <div className="relative z-20 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-7 pb-4 sm:pb-6 animate-hero-5">
          <div className="relative rounded-3xl lg:rounded-full border border-[#D4AF37]/30 bg-[#1F0407]/72 backdrop-blur-md px-5 sm:px-8 py-4 sm:py-5 shadow-[0_14px_38px_rgba(0,0,0,0.38)] grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 md:divide-x md:divide-[#D4AF37]/25">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.en}
                  className="flex items-center justify-start md:justify-center gap-3.5 md:px-6"
                >
                  <span className="w-11 h-11 rounded-full border border-[#D4AF37]/55 bg-[#2B0609]/80 text-[#E9C878] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[14.5px] sm:text-[15px] font-medium text-[#FAF6ED]/92 leading-snug">
                    {lang === "hi" ? item.hi : item.en}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Organic Sacred Ivory Wave Transition */}
      <div
        className="relative z-20 w-full h-10 sm:h-14 lg:h-16 overflow-hidden -mt-1"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full block"
        >
          <path
            d="M0,26 C220,96 420,92 720,46 C990,4 1220,86 1440,34 L1440,96 L0,96 Z"
            fill="#FAF6ED"
          />
          <path
            d="M0,26 C220,96 420,92 720,46 C990,4 1220,86 1440,34"
            fill="none"
            stroke="#D4AF37"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </section>
  );
}
