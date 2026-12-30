import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Compass, Flame, Flower2 } from "lucide-react";
import { HERO_PANDIT_PATH } from "@/lib/constants";
import MandalaWatermark from "@/components/ui/MandalaWatermark";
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
      icon: Flame,
      hi: "समर्पित आध्यात्मिक सेवाएँ",
      en: "Dedicated Spiritual Services",
    },
  ];

  return (
    <section className="relative w-full bg-gradient-to-b from-[#FAF6ED] via-[#FFFDF8] to-[#FAF6ED] text-[#1A1A1A] overflow-hidden border-b border-[#8B6F47]/15">
      {/* Subtle Decorative Mandala */}
      <MandalaWatermark
        className="pointer-events-none select-none absolute -left-24 -top-10 w-[280px] sm:w-[360px] h-[280px] sm:h-[360px] opacity-[0.06] animate-mandala-slow"
        stroke="#8B6F47"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-7 pt-24 sm:pt-28 pb-8 sm:pb-10 space-y-6 sm:space-y-8">
        {/* Main Light Split Hero: Left Text + Right Natural Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left: Clean Editorial Typography */}
          <div className="lg:col-span-6 order-2 lg:order-1 space-y-4 sm:space-y-5">
            <div className="animate-hero-1 inline-flex items-center gap-2 rounded-full border border-[#8B6F47]/35 bg-[#FFFFFF] px-4 py-1.5 shadow-xs">
              <span className="text-[#D4AF37] text-[9px]">◆</span>
              <p className="font-eyebrow text-[10.5px] sm:text-[11px] font-semibold text-[#5A0E17]">
                {isHi
                  ? "वैदिक पूजा • हवन • अनुष्ठान"
                  : "VEDIC PUJA • HAVAN • ANUSHTHAN"}
              </p>
              <span className="text-[#D4AF37] text-[9px]">◆</span>
            </div>

            <h1
              className={`animate-hero-2 font-heading font-semibold text-[#5A0E17] ${
                isHi
                  ? "text-[32px] sm:text-[44px] lg:text-[50px] leading-[1.24] tracking-normal"
                  : "text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.12] tracking-[-0.015em]"
              }`}
            >
              {isHi ? (
                <>
                  <span className="block">शांति, सकारात्मकता एवं</span>
                  <span className="block text-[#B45309]">
                    दिव्य आशीर्वाद
                  </span>
                  <span className="block">का स्वागत करें</span>
                </>
              ) : (
                <>
                  <span className="block">Bring Peace, Positivity &amp;</span>
                  <span className="block text-[#B45309]">
                    Divine Blessings
                  </span>
                  <span className="block">Into Your Life</span>
                </>
              )}
            </h1>

            <div
              aria-hidden="true"
              className="animate-hero-3 flex items-center gap-2.5 pt-0.5"
            >
              <span className="h-px w-20 sm:w-28 bg-gradient-to-r from-[#D4AF37] to-[#8B6F47]/25" />
              <span className="text-[#D4AF37] text-[11px]">◇</span>
              <span className="h-px w-10 bg-gradient-to-r from-[#8B6F47]/25 to-transparent" />
            </div>

            <p className="animate-hero-3 text-[15px] sm:text-[17px] leading-[1.7] text-[#44403C] max-w-[530px]">
              {isHi ? (
                <>
                  <strong className="text-[#5A0E17] font-semibold">
                    पंडित संजयनिवास तिवारी जी
                  </strong>{" "}
                  द्वारा श्रद्धा, शुद्ध विधि और व्यक्तिगत मार्गदर्शन के साथ पारंपरिक{" "}
                  <strong className="text-[#5A0E17] font-semibold">
                    वैदिक पूजा, हवन एवं अनुष्ठान
                  </strong>{" "}
                  संपन्न कराएं।
                </>
              ) : (
                <>
                  Experience traditional{" "}
                  <strong className="text-[#5A0E17] font-semibold">
                    Vedic Puja, Havan
                  </strong>{" "}
                  and{" "}
                  <strong className="text-[#5A0E17] font-semibold">
                    Anushthan
                  </strong>{" "}
                  performed with devotion, proper rituals and personalized
                  spiritual guidance by{" "}
                  <strong className="text-[#5A0E17] font-semibold">
                    Pandit Sanjayniwas Tiwari Ji
                  </strong>
                  .
                </>
              )}
            </p>

            <div className="animate-hero-4 flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="#booking"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[14.5px] sm:text-[15px] font-semibold px-6 sm:px-7 py-3 sm:py-3.5 shadow-[0_8px_22px_rgba(212,175,55,0.28)] transition-[transform,background-color,box-shadow] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17]"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>{isHi ? "अपनी पूजा बुक करें" : "Book Your Puja"}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/havan-puja"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8B6F47]/45 bg-[#FFFFFF] hover:border-[#5A0E17] hover:bg-[#5A0E17] hover:text-[#FAF6ED] text-[#5A0E17] text-[14.5px] sm:text-[15px] font-semibold px-6 sm:px-7 py-3 sm:py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17]"
              >
                <Flame className="w-4 h-4 shrink-0" />
                <span>{isHi ? "हवन व पूजा देखें" : "Explore Havan & Puja"}</span>
              </Link>
            </div>
          </div>

          {/* Right: Clean Unfiltered Natural Havan Photo */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative rounded-[22px] sm:rounded-[26px] overflow-hidden border-2 border-[#D4AF37]/55 bg-[#FFFFFF] shadow-[0_20px_50px_rgba(90,14,23,0.12)] aspect-[4/3]">
              <Image
                src={HERO_PANDIT_PATH}
                alt={
                  isHi
                    ? "पंडित संजयनिवास तिवारी वैदिक हवन अनुष्ठान करते हुए"
                    : "Pandit Sanjayniwas Tiwari performing a traditional Vedic havan"
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Light Trust Bar */}
        <div className="animate-hero-5 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.en}
                className="rounded-2xl border border-[#8B6F47]/20 bg-[#FFFFFF] px-4 sm:px-5 py-3.5 flex items-center gap-3 shadow-[0_4px_14px_rgba(90,14,23,0.04)]"
              >
                <span className="w-10 h-10 rounded-full border border-[#D4AF37]/55 bg-[#FAF6ED] text-[#5A0E17] flex items-center justify-center shrink-0">
                  <Icon className="w-4.5 h-4.5" />
                </span>
                <span className="text-[14px] sm:text-[15px] font-medium text-[#44403C] leading-snug">
                  {isHi ? item.hi : item.en}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
