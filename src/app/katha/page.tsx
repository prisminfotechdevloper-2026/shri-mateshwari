import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { getLang } from "@/lib/i18n";
import { siteContent } from "@/data/content";
import { hostChecklist, sevenDayFlow } from "@/data/katha";
import { kathaGalleryPreview } from "@/data/gallery";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import SectionHeading from "@/components/ui/SectionHeading";
import LightboxGrid from "@/components/ui/LightboxGrid";
import BookingForm from "@/components/ui/BookingForm";
import KathaHero from "@/components/sections/katha/KathaHero";
import KathaProgramExplorer from "@/components/sections/katha/KathaProgramExplorer";
import Footer from "@/components/layout/Footer";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "श्रीमद्भागवत कथा — दिशा तिवारी शास्त्री",
        description:
          "दिशा तिवारी शास्त्री के संगीतमय वाचन में श्रीमद्भागवत कथा, शिव महापुराण, श्रीराम कथा एवं नानी बाई रो मायरो।",
      }
    : {
        title: "Shrimad Bhagwat Katha — Disha Tiwari Shastri",
        description:
          "Musical recitals of Shrimad Bhagwat Katha, Shiv Mahapuran, Shriram Katha, and Nani Bai Ro Mayro.",
      };
}

export default async function KathaPage() {
  const lang = await getLang();
  const t = siteContent[lang];

  const whatsappUrl = buildWhatsAppUrl(
    t.whatsappNumber,
    lang === "hi"
      ? "नमस्ते पंडित जी, मुझे दिशा तिवारी शास्त्री जी के साथ श्रीमद्भागवत कथा आयोजन की जानकारी चाहिए।"
      : "Namaste Pandit Ji, I would like details for Shrimad Bhagwat Katha with Disha Tiwari Shastri."
  );

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAF6ED]">
      {/* 1. Cinematic Curved-Arch Katha Hero */}
      <KathaHero lang={lang} whatsappUrl={whatsappUrl} />

      {/* 2. Katha Formats */}
      <section
        id="katha-programs"
        className="w-full bg-[#FAF6ED] py-8 sm:py-10 lg:py-12 scroll-mt-24"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 space-y-6 sm:space-y-7">
          <SectionHeading
            eyebrow={lang === "hi" ? "आयोजन के प्रकार" : "KATHA FORMATS"}
            title={lang === "hi" ? "संगीतमय कथा आयोजन" : "Sacred Recital Programs"}
          />
          <KathaProgramExplorer lang={lang} />
        </div>
      </section>

      {/* 3. 7-Day Flow + Host Checklist */}
      <section className="w-full bg-[#FFFFFF] border-y border-[#8B6F47]/15 py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          <div className="lg:col-span-7 space-y-8">
            <SectionHeading
              eyebrow={lang === "hi" ? "सप्त दिवसीय क्रम" : "SEVEN-DAY FLOW"}
              title={
                lang === "hi" ? "कथा का संक्षिप्त कार्यक्रम" : "7-Day Schedule"
              }
            />
            <div className="divide-y divide-[#8B6F47]/20 border-y border-[#8B6F47]/20">
              {sevenDayFlow.map((item) => (
                <div
                  key={item.day}
                  className="py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6"
                >
                  <span className="font-eyebrow text-[11px] font-semibold text-[#8B6F47] w-24 shrink-0">
                    {item.day}
                  </span>
                  <p className="text-[15.5px] font-medium text-[#5A0E17]">
                    {lang === "hi" ? item.hi : item.en}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[22px] bg-[#5A0E17] text-[#FAF6ED] p-7 sm:p-9 space-y-5">
            <p className="font-eyebrow text-[11px] font-semibold text-[#D4AF37]">
              {lang === "hi" ? "आयोजक मार्गदर्शन" : "HOST CHECKLIST"}
            </p>
            <h3 className="font-heading text-[24px] font-semibold leading-snug">
              {lang === "hi"
                ? "आयोजक परिवार हेतु तैयारी"
                : "Preparation for Host Families"}
            </h3>
            <ul className="space-y-3.5">
              {hostChecklist[lang].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[14.5px] text-[#FAF6ED]/85 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Photo Strip + Enquiry */}
      <section className="w-full bg-[#FAF6ED] py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 space-y-8 sm:space-y-10">
          <div className="space-y-10">
            <SectionHeading
              eyebrow={lang === "hi" ? "कथा झलकियाँ" : "HIGHLIGHTS"}
              title={lang === "hi" ? "आयोजन के दृश्य" : "Moments from Katha"}
            />
            <LightboxGrid
              items={kathaGalleryPreview}
              lang={lang}
              columns="4"
              showNotes={false}
            />
          </div>

          <div className="max-w-2xl mx-auto rounded-[22px] bg-[#FFFFFF] border border-[#8B6F47]/25 p-6 sm:p-9 space-y-6">
            <div className="space-y-1 text-center">
              <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
                {lang === "hi" ? "तिथि अनुरोध" : "BOOKING ENQUIRY"}
              </p>
              <h2 className="font-heading text-[26px] sm:text-[32px] font-semibold text-[#5A0E17]">
                {lang === "hi"
                  ? "कथा आयोजन हेतु संपर्क करें"
                  : "Request Katha Dates"}
              </h2>
            </div>
            <BookingForm
              lang={lang}
              sourceLabel={lang === "hi" ? "कथा पेज" : "katha page"}
              defaultService={lang === "hi" ? "श्रीमद्भागवत कथा" : "Shrimad Bhagwat Katha"}
            />
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}
