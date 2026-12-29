import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Compass,
  Flame,
  Flower2,
  Play,
} from "lucide-react";
import { HERO_PANDIT_PATH } from "@/lib/constants";
import MandalaWatermark from "@/components/ui/MandalaWatermark";
import type { Lang } from "@/lib/i18n";

const EMBERS = [
  { left: "54%", bottom: "18%", size: 4, dur: "6.8s", delay: "0s" },
  { left: "58%", bottom: "14%", size: 3, dur: "8.2s", delay: "1.4s" },
  { left: "61%", bottom: "22%", size: 5, dur: "7.5s", delay: "2.8s" },
  { left: "56%", bottom: "26%", size: 3, dur: "6.2s", delay: "4.1s" },
  { left: "64%", bottom: "19%", size: 4, dur: "9.0s", delay: "0.7s" },
  { left: "52%", bottom: "24%", size: 2.5, dur: "7.9s", delay: "3.3s" },
];

export default function HeroSection({ lang }: { lang: Lang }) {
  const trustItems = [
    {
      icon: Flower2,
      hi: "पारंपरिक वैदिक अनुष्ठान",
      en: "Traditional Vedic Rituals",
    },
    {
      icon: Compass,
      hi: "व्यक्तिगत पूजा मार्गदर्शन",
      en: "Personalized Puja Guidance",
    },
    {
      icon: Flame,
      hi: "समर्पित आध्यात्मिक सेवाएँ",
      en: "Dedicated Spiritual Services",
    },
  ];

  return (
    <section className="relative w-full bg-[#240407] text-[#FAF6ED] overflow-hidden">
      {/* Subtle Top-Left Rotating Mandala Filigree */}
      <MandalaWatermark
        className="pointer-events-none select-none absolute -left-24 -top-10 w-[300px] sm:w-[380px] h-[300px] sm:h-[380px] opacity-[0.09] animate-mandala-slow z-10"
        stroke="#D4AF37"
      />

      {/* Main Hero Canvas */}
      <div className="relative min-h-[620px] sm:min-h-[680px] lg:min-h-[700px] flex flex-col justify-between pt-24 sm:pt-26 lg:pt-28">
        {/* Background: Real Pandit Sanjay Tiwari Temple Havan Photo (LCP priority) */}
        <Image
          src={HERO_PANDIT_PATH}
          alt={
            lang === "hi"
              ? "पंडित संजय तिवारी वैदिक हवन अनुष्ठान करते हुए"
              : "Pandit Sanjay Tiwari performing a traditional Vedic havan"
          }
          fill
          priority
          sizes="100vw"
          className="object-cover object-[74%_25%] sm:object-[68%_22%] lg:object-right opacity-95"
        />

        {/* Strong Mobile Readability Scrim + Desktop Arch Split */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#260407]/96 via-[#2B0609]/88 to-[#2B0609]/70 lg:via-[#2B0609]/68 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1F0407]/75 via-transparent to-[#240407]/95"
        />

        {/* Sweeping Metallic Gold Arch Curve (Desktop Signature Detail) */}
        <svg
          viewBox="0 0 1440 860"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden lg:block pointer-events-none select-none absolute inset-0 w-full h-full z-10"
        >
          <defs>
            <linearGradient id="heroGoldArch" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F8E3A3" stopOpacity="0.85" />
              <stop offset="48%" stopColor="#D4AF37" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#8B6F47" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M 885,-20 C 720,175 660,415 705,860"
            fill="none"
            stroke="url(#heroGoldArch)"
            strokeWidth="2.5"
          />
          <path
            d="M 902,-20 C 742,180 682,420 726,860"
            fill="none"
            stroke="url(#heroGoldArch)"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
        </svg>

        {/* Subtle Floating Golden Embers near Havan Zone */}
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

        {/* Left-Aligned Luxury Editorial Copy */}
        <div className="relative z-20 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-7 my-auto py-5 sm:py-6">
          <div className="max-w-[620px] space-y-4 sm:space-y-5">
            {/* Ornate Diamond Pill Eyebrow */}
            <div className="animate-hero-1 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#2B0609]/70 backdrop-blur-sm px-4 py-1.5">
              <span className="text-[#D4AF37] text-[9px]">◆</span>
              <p className="font-eyebrow text-[10.5px] sm:text-[11px] font-semibold text-[#FAF6ED]/92">
                {lang === "hi"
                  ? "वैदिक पूजा • हवन • अनुष्ठान"
                  : "VEDIC PUJA • HAVAN • ANUSHTHAN"}
              </p>
              <span className="text-[#D4AF37] text-[9px]">◆</span>
            </div>

            {/* Balanced 3-Line Display Headline w/ Unclipped Metallic Gold */}
            <h1
              className={`animate-hero-2 font-heading font-semibold text-[#FAF6ED] ${
                lang === "hi"
                  ? "text-[36px] sm:text-[50px] lg:text-[56px] leading-[1.24] tracking-normal"
                  : "text-[40px] sm:text-[54px] lg:text-[62px] leading-[1.1] tracking-[-0.015em]"
              }`}
            >
              {lang === "hi" ? (
                <>
                  <span className="block">शांति, सकारात्मकता एवं</span>
                  <span className="block text-gold-gradient">
                    दिव्य आशीर्वाद
                  </span>
                  <span className="block">का स्वागत करें</span>
                </>
              ) : (
                <>
                  <span className="block">Bring Peace, Positivity &amp;</span>
                  <span className="block text-gold-gradient">
                    Divine Blessings
                  </span>
                  <span className="block">Into Your Life</span>
                </>
              )}
            </h1>

            {/* Compact Gold Diamond Divider */}
            <div
              aria-hidden="true"
              className="animate-hero-3 flex items-center gap-2.5 pt-0.5"
            >
              <span className="h-px w-20 sm:w-28 bg-gradient-to-r from-[#D4AF37]/85 to-[#D4AF37]/25" />
              <span className="text-[#D4AF37] text-[11px] animate-gold-pulse">
                ◇
              </span>
              <span className="h-px w-10 bg-gradient-to-r from-[#D4AF37]/25 to-transparent" />
            </div>

            {/* Crisp Readable Subtitle */}
            <p className="animate-hero-3 text-[15.5px] sm:text-[17.5px] leading-[1.68] text-[#FAF6ED]/88 max-w-[500px]">
              {lang === "hi" ? (
                <>
                  <strong className="text-[#E9C878] font-semibold">
                    पंडित संजय तिवारी जी
                  </strong>{" "}
                  द्वारा श्रद्धा, शुद्ध विधि और व्यक्तिगत मार्गदर्शन के साथ पारंपरिक{" "}
                  <strong className="text-[#E9C878] font-semibold">
                    वैदिक पूजा, हवन एवं अनुष्ठान
                  </strong>{" "}
                  संपन्न कराएं।
                </>
              ) : (
                <>
                  Experience traditional{" "}
                  <strong className="text-[#E9C878] font-semibold">
                    Vedic Puja, Havan
                  </strong>{" "}
                  and{" "}
                  <strong className="text-[#E9C878] font-semibold">
                    Anushthan
                  </strong>{" "}
                  performed with devotion, proper rituals and personalized
                  spiritual guidance by{" "}
                  <strong className="text-[#E9C878] font-semibold">
                    Pandit Sanjay Tiwari Ji
                  </strong>
                  .
                </>
              )}
            </p>

            {/* Dual Pill CTAs */}
            <div className="animate-hero-4 flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#booking"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#F5DC9A] via-[#E9C878] to-[#D4AF37] hover:brightness-105 text-[#1A1A1A] text-[15px] font-semibold px-7 py-3.5 shadow-[0_10px_28px_rgba(212,175,55,0.32)] transition-[transform,filter,border-color,background-color,box-shadow] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>{lang === "hi" ? "अपनी पूजा बुक करें" : "Book Your Puja"}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/havan-puja"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#D4AF37]/50 bg-[#1F0407]/55 backdrop-blur-sm hover:border-[#E9C878] hover:bg-[#D4AF37]/15 text-[#FAF6ED] text-[15px] font-medium px-7 py-3.5 transition-[transform,filter,border-color,background-color,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
              >
                <span className="w-6 h-6 rounded-full border border-[#E9C878]/70 flex items-center justify-center text-[#E9C878]">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                </span>
                <span>{lang === "hi" ? "हवन व पूजा देखें" : "Explore Havan & Puja"}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Floating Glass Trust Pill Bar */}
        <div className="relative z-20 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-7 pb-4 sm:pb-6 animate-hero-5">
          <div className="relative rounded-3xl lg:rounded-full border border-[#D4AF37]/30 bg-[#1F0407]/72 backdrop-blur-md px-5 sm:px-8 py-4 sm:py-5 shadow-[0_14px_38px_rgba(0,0,0,0.38)] grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 md:divide-x md:divide-[#D4AF37]/25">
            {trustItems.map((item) => {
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
      <div className="relative z-20 w-full h-10 sm:h-14 lg:h-16 overflow-hidden -mt-1" aria-hidden="true">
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
