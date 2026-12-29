import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { siteContent } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import SafeImage from "@/components/ui/SafeImage";
import ScrollReveal from "@/components/ui/ScrollReveal";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import type { Lang } from "@/lib/i18n";

const KATHA_FORMATS = {
  hi: [
    "श्रीमद्भागवत कथा",
    "शिव महापुराण",
    "श्रीराम कथा",
    "नानी बाई रो मायरो",
  ],
  en: [
    "Shrimad Bhagwat Katha",
    "Shiv Mahapuran",
    "Shriram Katha",
    "Nani Bai Ro Mayro",
  ],
};

export default function KathaSpotlight({ lang }: { lang: Lang }) {
  const t = siteContent[lang];
  const isHi = lang === "hi";
  const whatsappUrl = buildWhatsAppUrl(
    t.whatsappNumber,
    isHi
      ? "नमस्ते, मुझे दिशा तिवारी शास्त्री जी के साथ श्रीमद्भागवत कथा आयोजन की तिथि और जानकारी चाहिए।"
      : "Namaste, I would like dates and details for Shrimad Bhagwat Katha with Disha Tiwari Shastri."
  );

  return (
    <section className="w-full bg-[#FFFFFF] border-y border-[#8B6F47]/15 py-8 sm:py-10 lg:py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Copy Column */}
        <ScrollReveal className="lg:col-span-7 space-y-5 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#8B6F47]/35 bg-[#FAF6ED] px-4 py-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
            <p className="font-eyebrow text-[10.5px] font-semibold text-[#5A0E17]">
              {isHi ? "कथा मंच • दिशा तिवारी शास्त्री" : "KATHA RECITALS • DISHA TIWARI SHASTRI"}
            </p>
          </div>

          <h2 className="font-heading text-[30px] sm:text-[40px] lg:text-[44px] font-semibold leading-[1.18] tracking-normal text-[#5A0E17]">
            {isHi
              ? "संगीतमय श्रीमद्भागवत कथा एवं धर्म आयोजन"
              : "Musical Bhagwat Katha & Sacred Recitals"}
          </h2>

          <p className="text-[15.5px] sm:text-[16px] leading-[1.7] text-[#44403C] max-w-xl">
            {isHi
              ? "आचार्य वशिष्ठ संजयनिवास तिवारी के मार्गदर्शन और कथावाचिका दिशा तिवारी शास्त्री के मधुर संगीतमय वाचन में पारिवारिक व सामूहिक कथा महोत्सव — कलश यात्रा, व्यास पूजन, भजन संध्या और संध्या आरती सहित।"
              : "Devotional musical recitals guided by Acharya Vashishtha Sanjayniwas Tiwari and narrated by Disha Tiwari Shastri — including Kalash Yatra, Vyas Poojan, bhajans, and daily Aarti."}
          </p>

          <div className="flex flex-wrap gap-2">
            {KATHA_FORMATS[lang].map((format) => (
              <span
                key={format}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#8B6F47]/25 bg-[#FAF6ED] px-3.5 py-1.5 text-[13px] font-medium text-[#5A0E17]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                {format}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/katha"
              className="group inline-flex items-center gap-2 rounded-full bg-[#5A0E17] hover:bg-[#3A080C] text-[#FAF6ED] text-[14.5px] font-semibold px-6 py-3 transition-[transform,background-color] hover:-translate-y-0.5"
            >
              <span>{isHi ? "कथा की पूरी जानकारी देखें" : "Explore Katha Details"}</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[14px] font-semibold px-5 py-3 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{isHi ? "तिथि पूछें" : "Ask for Dates"}</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Portrait Column */}
        <ScrollReveal delayMs={100} className="lg:col-span-5 order-1 lg:order-2">
          <div className="relative max-w-sm mx-auto lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[28px] border border-[#D4AF37]/45 translate-x-2 translate-y-2 pointer-events-none"
            />
            <div className="relative rounded-[22px] overflow-hidden border border-[#8B6F47]/30 bg-[#1A0406] aspect-[4/5] shadow-[0_20px_48px_rgba(43,6,9,0.16)]">
              <SafeImage
                src="/images/services/disha-tiwari.jpg"
                fallbackSrc="/images/services/katha.jpg"
                alt={isHi ? "दिशा तिवारी शास्त्री" : "Disha Tiwari Shastri"}
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A0406]/90 via-[#1A0406]/45 to-transparent px-5 pt-12 pb-4">
                <p className="font-heading text-[18px] font-semibold text-[#FAF6ED]">
                  {isHi ? "दिशा तिवारी शास्त्री" : "Disha Tiwari Shastri"}
                </p>
                <p className="text-[12.5px] text-[#E9C878]">
                  {isHi ? "कथावाचिका • भजन एवं प्रवचन" : "Katha Vachika • Bhajans & Recitals"}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
