import Link from "next/link";
import { ArrowRight, Flame, Phone } from "lucide-react";
import { BRAND_DISPLAY, LOGO_PATH } from "@/lib/constants";
import { siteContent } from "@/data/content";
import { buildTelHref } from "@/lib/whatsapp";
import SafeImage from "@/components/ui/SafeImage";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MandalaWatermark from "@/components/ui/MandalaWatermark";
import type { Lang } from "@/lib/i18n";

export default function AboutSection({ lang }: { lang: Lang }) {
  const brand = BRAND_DISPLAY[lang];
  const t = siteContent[lang];

  return (
    <section
      id="about-pandit"
      className="relative w-full overflow-hidden bg-[#FAF6ED] text-[#44403C] py-8 sm:py-10 lg:py-12"
    >
      <MandalaWatermark
        className="pointer-events-none select-none absolute -left-28 -bottom-24 w-[340px] h-[340px] opacity-[0.06] animate-mandala-slow"
        stroke="#8B6F47"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Authentic Pandit Ji Portrait with Subtle Gold Frame */}
        <ScrollReveal className="lg:col-span-5">
          <div className="relative max-w-md mx-auto lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[28px] border border-[#D4AF37]/50 translate-x-2 translate-y-2 pointer-events-none"
            />
            <div className="relative rounded-[22px] overflow-hidden border border-[#8B6F47]/30 bg-[#1A0406] aspect-[4/5] shadow-[0_22px_50px_rgba(43,6,9,0.16)]">
              <SafeImage
                src="/images/services/acharya.jpg"
                fallbackSrc={LOGO_PATH}
                alt={brand.name}
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A0406]/90 via-[#1A0406]/45 to-transparent px-5 pt-12 pb-4">
                <p className="font-heading text-[18px] font-semibold text-[#FAF6ED] leading-tight">
                  {brand.name}
                </p>
                <p className="text-[12.5px] text-[#E9C878] mt-0.5">
                  {lang === "hi"
                    ? "नगरपुरोहित • पिड़ावा एवं माँ बगलामुखी धाम"
                    : "Pidawa & Maa Baglamukhi Dham, Nalkheda"}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Editorial Copy */}
        <ScrollReveal delayMs={100} className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#8B6F47]/35 bg-[#FFFFFF] px-4 py-1.5">
            <span className="text-[#D4AF37] text-[10px]">◆</span>
            <p className="font-eyebrow text-[10.5px] font-semibold text-[#5A0E17]">
              {lang === "hi" ? "आचार्य परिचय" : "ABOUT THE PANDIT"}
            </p>
            <span className="text-[#D4AF37] text-[10px]">◆</span>
          </div>

          <h2 className="font-heading text-[32px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.18] tracking-normal text-[#5A0E17]">
            {lang === "hi"
              ? "आचार्य वशिष्ठ संजयनिवास तिवारी"
              : "Pandit Sanjayniwas Tiwari"}
          </h2>

          <p className="font-heading text-[18px] sm:text-[21px] text-[#8B6F47] leading-snug">
            {lang === "hi"
              ? "25+ वर्षों की वैदिक परंपरा, शुद्ध विधि एवं व्यक्तिगत मार्गदर्शन"
              : "25+ years of Vedic tradition, authentic विधि & personal guidance"}
          </p>

          <div className="flex items-center gap-3 py-0.5" aria-hidden="true">
            <span className="h-px w-16 bg-gradient-to-r from-[#D4AF37] to-transparent" />
            <span className="text-[#D4AF37] text-[11px]">◇</span>
          </div>

          <p className="text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#44403C] max-w-xl">
            {lang === "hi"
              ? "पिता पंडित स्व. श्री रामनिवास तिवारी की परंपरा को आगे बढ़ाते हुए आचार्य जी पिड़ावा (झालावाड़) एवं माँ बगलामुखी सिद्ध क्षेत्र नलखेड़ा में श्रद्धा, मंत्रोच्चार व पूर्ण वैदिक विधि से पूजा, हवन, अनुष्ठान एवं कुंडली परामर्श प्रदान करते हैं।"
              : "Continuing the generational lineage of Late Pandit Shri Ramniwas Tiwari, Acharya Ji conducts traditional puja, havan, anushthan, and Kundli consultations across Pidawa (Jhalawar) and Maa Baglamukhi Dham, Nalkheda."}
          </p>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 border-t border-[#8B6F47]/25 max-w-lg">
            <div>
              <p className="font-heading text-[28px] sm:text-[32px] font-semibold text-[#5A0E17] leading-none">
                25+
              </p>
              <p className="text-[12.5px] text-[#756B60] mt-1.5">
                {lang === "hi" ? "वर्षों का अनुभव" : "Years of Practice"}
              </p>
            </div>
            <div>
              <p className="font-heading text-[28px] sm:text-[32px] font-semibold text-[#5A0E17] leading-none">
                4
              </p>
              <p className="text-[12.5px] text-[#756B60] mt-1.5">
                {lang === "hi" ? "हवन पैकेज" : "Havan Formats"}
              </p>
            </div>
            <div>
              <p className="font-heading text-[24px] sm:text-[28px] font-semibold text-[#5A0E17] leading-none">
                {lang === "hi" ? "ऑनलाइन" : "Online"}
              </p>
              <p className="text-[12.5px] text-[#756B60] mt-1.5">
                {lang === "hi" ? "व प्रत्यक्ष संकल्प" : "& In-Person"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="#havan-packages"
              className="group inline-flex items-center gap-2 rounded-full bg-[#5A0E17] hover:bg-[#3A080C] text-[#FAF6ED] text-[14.5px] font-semibold px-6 py-3 shadow-[0_10px_24px_rgba(90,14,23,0.18)] transition-[transform,background-color,box-shadow] hover:-translate-y-0.5"
            >
              <Flame className="w-4 h-4 text-[#D4AF37]" />
              <span>{lang === "hi" ? "हवन व पूजा पैकेज देखें" : "Explore Havan & Puja"}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#8B6F47]/40 hover:border-[#5A0E17] text-[#5A0E17] text-[14px] font-semibold px-5 py-3 transition-colors"
            >
              <span>{lang === "hi" ? "पूरा परिचय" : "Read Full Bio"}</span>
            </Link>

            <a
              href={buildTelHref(t.phones[0])}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#8B6F47] hover:text-[#5A0E17] px-2 py-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{t.phones[0]}</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
