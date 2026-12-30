import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Compass, Flower2, Play } from "lucide-react";
import { HERO_PANDIT_PATH, LOGO_GOLD_PATH } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";

export default function HeroSection({ lang }: { lang: Lang }) {
  const isHi = lang === "hi";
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
      icon: BookOpen,
      hi: "श्रीमद्भागवत कथा सेवाएँ",
      en: "Bhagwat Katha Recitals",
    },
  ];

  return (
    <section className="relative w-full bg-[#FDF6EA] text-[#1A1A1A] overflow-hidden">
      {/* Main Full-Bleed Light Hero Canvas */}
      <div className="relative min-h-[600px] sm:min-h-[660px] lg:min-h-[700px] xl:min-h-[730px] flex flex-col justify-between pt-24 sm:pt-28 pb-5 sm:pb-7">
        {/* Seamless Full-Bleed Widescreen Havan Photo (Zero Desktop White Wash) */}
        <Image
          src={HERO_PANDIT_PATH}
          alt={
            isHi
              ? "पंडित संजयनिवास तिवारी वैदिक हवन अनुष्ठान करते हुए"
              : "Pandit Sanjayniwas Tiwari performing a traditional Vedic havan"
          }
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_12%] sm:object-[74%_14%] lg:object-right"
        />

        {/* Subtle Mobile Readability Veil Only (Hidden on Desktop where photo is already cleanly composited) */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-0 bg-gradient-to-r from-[#FDF6EA]/88 via-[#FDF6EA]/68 to-[#FDF6EA]/30"
        />
        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-0 bg-gradient-to-b from-[#FDF6EA]/50 via-transparent to-[#FDF6EA]/78"
        />

        {/* Bottom-Left Maroon + Gold Corner Accent w/ Gold Trishul (Matching Mockup) */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none select-none absolute left-0 bottom-0 w-44 sm:w-52 h-24 sm:h-28 z-10"
        >
          <svg viewBox="0 0 260 120" fill="none" className="w-full h-full">
            <path d="M0,16 C85,22 145,62 205,120 L0,120 Z" fill="#5A0E17" />
            <path
              d="M0,10 C92,16 155,58 218,120"
              stroke="#D4AF37"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>
          <Image
            src={LOGO_GOLD_PATH}
            alt=""
            width={40}
            height={40}
            className="absolute left-5 bottom-3 h-10 w-auto object-contain opacity-95"
          />
        </div>

        {/* Left Clean Uncluttered Editorial Copy */}
        <div className="relative z-20 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-7 my-auto py-4 sm:py-6">
          <div className="max-w-[520px] space-y-4 sm:space-y-5 lg:text-center">
            {/* Centered Om Hairline Crest */}
            <div className="animate-hero-1 inline-flex items-center gap-3 lg:mx-auto">
              <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F3D992] to-[#D4AF37] text-[#5A0E17] font-heading text-[15px] font-bold flex items-center justify-center shadow-xs">
                ॐ
              </span>
              <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>

            {/* Clean 3-Line Headline */}
            <h1
              className={`animate-hero-2 font-heading font-semibold text-[#2B0D03] ${
                isHi
                  ? "text-[31px] sm:text-[42px] lg:text-[44px] leading-[1.24] tracking-normal"
                  : "text-[34px] sm:text-[46px] lg:text-[50px] leading-[1.12] tracking-[-0.015em]"
              }`}
            >
              {isHi ? (
                <>
                  <span className="block">शांति, सकारात्मकता एवं</span>
                  <span className="block text-[40px] sm:text-[54px] lg:text-[62px] leading-[1.22] text-[#5A0E17] font-bold">
                    दिव्य आशीर्वाद
                  </span>
                  <span className="block">का स्वागत करें</span>
                </>
              ) : (
                <>
                  <span className="block">Bring Peace, Positivity &amp;</span>
                  <span className="block text-[42px] sm:text-[56px] lg:text-[62px] leading-[1.12] text-[#5A0E17] font-bold">
                    Divine Blessings
                  </span>
                  <span className="block">Into Your Life</span>
                </>
              )}
            </h1>

            {/* Delicate Gold Brush Flourish */}
            <svg
              viewBox="0 0 280 18"
              fill="none"
              aria-hidden="true"
              className="animate-hero-3 w-44 sm:w-60 h-3.5 -mt-1 lg:mx-auto"
            >
              <path
                d="M 2 11 C 78 2, 168 17, 276 6"
                stroke="#D4AF37"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>

            {/* Concise, Zero-Clutter Summary: Havan, Puja & Katha */}
            <p className="animate-hero-3 text-[15px] sm:text-[16.5px] leading-[1.68] text-[#44403C] max-w-[460px] lg:mx-auto">
              {isHi ? (
                <>
                  <strong className="text-[#5A0E17] font-semibold">
                    वैदिक हवन, पूजा, अनुष्ठान एवं श्रीमद्भागवत कथा
                  </strong>{" "}
                  — पंडित संजयनिवास तिवारी जी द्वारा शुद्ध विधि और श्रद्धा के साथ।
                </>
              ) : (
                <>
                  <strong className="text-[#5A0E17] font-semibold">
                    Vedic Havan, Puja, Anushthan &amp; Bhagwat Katha
                  </strong>{" "}
                  — performed with devotion and authentic rituals by Pandit
                  Sanjayniwas Tiwari Ji.
                </>
              )}
            </p>

            {/* Dual Pill CTAs: Book + Explore */}
            <div className="animate-hero-4 flex flex-wrap items-center lg:justify-center gap-3 pt-1">
              <Link
                href="#booking"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#5A0E17] hover:bg-[#3E080F] text-[#FAF6ED] text-[14.5px] sm:text-[15px] font-semibold px-6 sm:px-7 py-3 sm:py-3.5 shadow-[0_10px_24px_rgba(90,14,23,0.22)] transition-[transform,background-color,box-shadow] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17]"
              >
                <Calendar className="w-4 h-4 text-[#E9C878] shrink-0" />
                <span>{isHi ? "अपनी पूजा बुक करें" : "Book Your Puja"}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/havan-puja"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8B6F47]/45 bg-[#FFFDF9]/92 hover:border-[#5A0E17] hover:bg-[#FFFFFF] text-[#5A0E17] text-[14.5px] sm:text-[15px] font-semibold px-6 sm:px-7 py-3 sm:py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17]"
              >
                <span className="w-5 h-5 rounded-full bg-[#5A0E17] text-[#FAF6ED] flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                </span>
                <span>{isHi ? "हवन व पूजा देखें" : "Explore Havan & Puja"}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Floating Warm Cream 3-Pillar Pill Bar */}
        <div className="relative z-20 max-w-[1100px] mx-auto w-full px-4 sm:px-6 lg:px-7 pt-3 animate-hero-5">
          <div className="rounded-2xl lg:rounded-full border border-[#D4AF37]/40 bg-[#FFFDF9]/95 backdrop-blur-md px-4 sm:px-8 py-3.5 sm:py-4 shadow-[0_12px_32px_rgba(90,14,23,0.10)] grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-0 md:divide-x md:divide-[#8B6F47]/20">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.en}
                  className="flex items-center justify-start md:justify-center gap-3 md:px-5"
                >
                  <span className="w-9 h-9 rounded-full border border-[#D4AF37]/55 bg-[#FAF6ED] text-[#5A0E17] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-[14px] sm:text-[14.5px] font-semibold text-[#2B0D03] leading-snug">
                    {isHi ? item.hi : item.en}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
