import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND_DISPLAY, LOGO_PATH } from "@/lib/constants";
import SafeImage from "@/components/ui/SafeImage";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MandalaWatermark from "@/components/ui/MandalaWatermark";
import type { Lang } from "@/lib/i18n";

export default function AboutSection({ lang }: { lang: Lang }) {
  const brand = BRAND_DISPLAY[lang];

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#2B0609] via-[#3A080C] to-[#1A0406] text-[#FAF6ED] py-8 sm:py-10 lg:py-12">
      <MandalaWatermark
        className="pointer-events-none select-none absolute -left-24 -bottom-24 w-[360px] h-[360px] opacity-[0.07] animate-mandala-slow"
        stroke="#D4AF37"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Authentic Portrait with Subtle Gold Frame */}
        <ScrollReveal className="lg:col-span-5">
          <div className="relative max-w-md mx-auto lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[28px] border border-[#D4AF37]/30 translate-x-2 translate-y-2 pointer-events-none"
            />
            <div className="relative rounded-[22px] overflow-hidden border border-[#D4AF37]/50 bg-[#1A0406] aspect-[4/5] shadow-[0_24px_55px_rgba(0,0,0,0.45)]">
              <SafeImage
                src="/images/services/acharya.jpg"
                fallbackSrc={LOGO_PATH}
                alt={brand.name}
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Editorial Copy */}
        <ScrollReveal delayMs={120} className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#1A0406]/50 px-4 py-1.5">
            <span className="text-[#D4AF37] text-[10px]">◆</span>
            <p className="font-eyebrow text-[10.5px] font-semibold text-[#E9C878]">
              {lang === "hi" ? "आचार्य परिचय" : "ABOUT THE PANDIT"}
            </p>
            <span className="text-[#D4AF37] text-[10px]">◆</span>
          </div>

          <h2 className="font-heading text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.12] tracking-[-0.01em] text-[#FAF6ED]">
            {lang === "hi" ? (
              "पंडित संजय तिवारी के बारे में"
            ) : (
              <>
                About <span className="text-gold-gradient">Pandit Sanjay Tiwari</span>
              </>
            )}
          </h2>

          <p className="font-heading text-[19px] sm:text-[22px] text-[#E9C878]/90 leading-snug">
            {lang === "hi"
              ? "वैदिक परंपरा और निष्ठापूर्ण आध्यात्मिक मार्गदर्शन का संगम"
              : "A blend of Vedic tradition and sincere spiritual guidance"}
          </p>

          <div className="flex items-center gap-3 py-1" aria-hidden="true">
            <span className="h-px w-16 bg-gradient-to-r from-[#D4AF37] to-transparent" />
            <span className="text-[#D4AF37] text-[11px]">◇</span>
          </div>

          <p className="text-[16px] leading-[1.75] text-[#FAF6ED]/80 max-w-xl">
            {lang === "hi"
              ? "पंडित संजय तिवारी श्रद्धा, वैदिक विधि और व्यक्तिगत ध्यान के साथ पारंपरिक पूजा, हवन और अनुष्ठान सेवाएँ प्रदान करते हैं। अपनी आवश्यकता के अनुरूप अनुष्ठान पर चर्चा के लिए सेवाएँ देखें और संपर्क करें।"
              : "Pandit Sanjay Tiwari offers traditional puja, havan and anushthan services with a focus on श्रद्धा, विधि and personal attention. Explore the services and connect to discuss the ritual that suits your requirements."}
          </p>

          <div className="grid grid-cols-3 gap-5 pt-4 border-t border-[#D4AF37]/25 max-w-lg">
            <div>
              <p className="font-heading text-[28px] sm:text-[32px] font-semibold text-gold-gradient leading-none">
                25+
              </p>
              <p className="text-[12.5px] text-[#FAF6ED]/70 mt-1.5">
                {lang === "hi" ? "वर्षों का अनुभव" : "Years of Practice"}
              </p>
            </div>
            <div>
              <p className="font-heading text-[28px] sm:text-[32px] font-semibold text-gold-gradient leading-none">
                4
              </p>
              <p className="text-[12.5px] text-[#FAF6ED]/70 mt-1.5">
                {lang === "hi" ? "हवन अनुष्ठान" : "Havan Formats"}
              </p>
            </div>
            <div>
              <p className="font-heading text-[26px] sm:text-[30px] font-semibold text-gold-gradient leading-none">
                {lang === "hi" ? "पिड़ावा" : "Pidawa"}
              </p>
              <p className="text-[12.5px] text-[#FAF6ED]/70 mt-1.5">
                {lang === "hi" ? "झालावाड़, राजस्थान" : "Jhalawar, RJ"}
              </p>
            </div>
          </div>

          <div className="pt-3">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F3D992] via-[#E9C878] to-[#D4AF37] hover:brightness-105 text-[#1A1A1A] text-[14.5px] font-semibold px-7 py-3.5 shadow-[0_8px_24px_rgba(212,175,55,0.28)] transition-[transform,filter,background-color,box-shadow]"
            >
              <span>{lang === "hi" ? "विस्तार से जानें" : "Know More"}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
