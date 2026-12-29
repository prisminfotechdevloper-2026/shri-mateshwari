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
import {
  HeroGoldArch,
  HeroIvoryWave,
  HeroPillarsBar,
} from "@/components/ui/HeroDecorations";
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
        {/* Full-Bleed Background Photo on All Screens */}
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
          className="object-cover object-[78%_14%] sm:object-[72%_18%] lg:object-right"
        />

        {/* Light, Clean Readability Scrims (Portrait Clearly Visible) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#240407]/82 via-[#240407]/44 to-transparent lg:from-[#260407]/90 lg:via-[#2B0609]/56 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1F0407]/55 via-transparent to-[#240407]/88"
        />

        {/* Sweeping Metallic Gold Arch Curve (Desktop Signature Detail) */}
        <HeroGoldArch gradientId="heroGoldArch" />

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

        {/* Left-Aligned Editorial Copy */}
        <div className="relative z-20 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-7 my-auto py-5 sm:py-6">
          <div className="max-w-[600px] space-y-4 sm:space-y-5">
            {/* Ornate Diamond Pill Eyebrow */}
            <div className="animate-hero-1 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#2B0609]/65 backdrop-blur-sm px-4 py-1.5">
              <span className="text-[#D4AF37] text-[9px]">◆</span>
              <p className="font-eyebrow text-[10.5px] sm:text-[11px] font-semibold text-[#FAF6ED]/95">
                {lang === "hi"
                  ? "वैदिक पूजा • हवन • अनुष्ठान"
                  : "VEDIC PUJA • HAVAN • ANUSHTHAN"}
              </p>
              <span className="text-[#D4AF37] text-[9px]">◆</span>
            </div>

            {/* Balanced 3-Line Display Headline w/ Unclipped Metallic Gold */}
            <h1
              className={`animate-hero-2 font-heading font-semibold text-[#FAF6ED] drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] ${
                lang === "hi"
                  ? "text-[34px] sm:text-[48px] lg:text-[56px] leading-[1.24] tracking-normal"
                  : "text-[38px] sm:text-[52px] lg:text-[62px] leading-[1.1] tracking-[-0.015em]"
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
            <p className="animate-hero-3 text-[15px] sm:text-[17.5px] leading-[1.68] text-[#FAF6ED]/92 max-w-[490px] drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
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
            <div className="animate-hero-4 flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="#booking"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F5DC9A] via-[#E9C878] to-[#D4AF37] hover:brightness-105 text-[#1A1A1A] text-[14.5px] sm:text-[15px] font-semibold px-6 sm:px-7 py-3 sm:py-3.5 shadow-[0_10px_28px_rgba(212,175,55,0.32)] transition-[transform,filter,border-color,background-color,box-shadow] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>{lang === "hi" ? "अपनी पूजा बुक करें" : "Book Your Puja"}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/havan-puja"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/55 bg-[#1F0407]/55 backdrop-blur-sm hover:border-[#E9C878] hover:bg-[#D4AF37]/15 text-[#FAF6ED] text-[14.5px] sm:text-[15px] font-medium px-6 sm:px-7 py-3 sm:py-3.5 transition-[transform,filter,border-color,background-color,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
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
        <HeroPillarsBar items={trustItems} lang={lang} />
      </div>

      {/* Organic Sacred Ivory Wave Transition */}
      <HeroIvoryWave />
    </section>
  );
}
