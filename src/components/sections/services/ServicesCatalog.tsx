"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  Clock,
  Flame,
  HelpCircle,
  PackageCheck,
} from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteContent } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import Accordion from "@/components/ui/Accordion";
import HavanPackagesSection from "@/components/sections/services/HavanPackagesSection";
import {
  AdvisorySection,
  DoshaSection,
  VastuSection,
} from "@/components/sections/services/ServicesSubSections";
import type { Lang } from "@/lib/i18n";

type ServiceTab = "all" | "havan" | "advisory" | "dosha" | "vastu";

const CATALOG_COPY = {
  hi: {
    whatsappMsg: "नमस्ते पंडित जी, मुझे हवन एवं पूजा पैकेज की जानकारी और शुभ तिथि पूछनी है।",
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
    ctaEyebrow: "सीधी बुकिंग व परामर्श",
    ctaTitle: "अपनी पूजा या हवन की शुभ तिथि तय करें",
    ctaBody: "सीधे कॉल करें, WhatsApp संदेश भेजें या बुकिंग फ़ॉर्म भरें — आचार्य जी स्वयं मार्गदर्शन करेंगे।",
    ctaWhatsapp: "WhatsApp बुकिंग",
    ctaForm: "बुकिंग फ़ॉर्म भरें",
    tabs: [
      { id: "all" as ServiceTab, label: "सभी जानकारी" },
      { id: "havan" as ServiceTab, label: "हवन पैकेज" },
      { id: "advisory" as ServiceTab, label: "पूजा व कुंडली" },
      { id: "dosha" as ServiceTab, label: "दोष निवारण व मंत्र" },
      { id: "vastu" as ServiceTab, label: "वास्तु शास्त्र" },
    ],
    highlights: [
      { icon: Flame, label: "दक्षिणा शुरुआत", value: "₹2450 से" },
      { icon: Clock, label: "अवधि", value: "45 मि. – 3 घंटे" },
      { icon: PackageCheck, label: "सामग्री", value: "शुद्ध पूजन सामग्री सहित" },
      { icon: CalendarClock, label: "उपलब्धता", value: "प्रत्यक्ष / ऑनलाइन संकल्प" },
    ],
    faqs: [
      {
        id: "faq-samagri",
        title: "क्या हवन सामग्री हमें खुद लानी होती है?",
        detail: "सभी चार हवन पैकेज में पैकेज अनुसार आवश्यक पूजन व हवन सामग्री शामिल है। यदि कोई विशेष सामग्री या निजी चढ़ावा हो, तो बुकिंग के समय आपको स्पष्ट बता दिया जाता है।",
      },
      {
        id: "faq-online",
        title: "अगर हम बाहर शहर में रहते हैं, तो क्या ऑनलाइन संकल्प हो सकता है?",
        detail: "हाँ, जो श्रद्धालु प्रत्यक्ष नलखेड़ा या पिड़ावा नहीं आ सकते, वे नाम व गोत्र भेजकर ऑनलाइन संकल्प द्वारा अनुष्ठान में शामिल हो सकते हैं।",
      },
      {
        id: "faq-booking",
        title: "हवन या पूजा कितने दिन पहले बुक करनी चाहिए?",
        detail: "सामान्य हवन के लिए 2–3 दिन पहले और विशेष / महाविशेष / लाल मिर्च अनुष्ठान के लिए कम से कम 5–7 दिन पहले संपर्क करना सुविधाजनक रहता है, ताकि सामग्री व समय सुरक्षित रह सके।",
      },
      {
        id: "faq-dakshina",
        title: "क्या बुकिंग के समय दक्षिणा व समय स्पष्ट रहता है?",
        detail: "हाँ, सभी प्रमुख पैकेज की दक्षिणा और अनुमानित अवधि ऊपर स्पष्ट दी गई है। अंतिम तिथि, समय और व्यवस्था आपके WhatsApp/कॉल कन्फर्मेशन के बाद ही तय मानी जाती है।",
      },
    ],
  },
  en: {
    whatsappMsg: "Namaste Pandit Ji, I would like details on Havan & Puja packages and available dates.",
    faqTitle: "Frequently Asked Questions",
    ctaEyebrow: "READY TO BOOK",
    ctaTitle: "Confirm Your Preferred Puja or Havan Date",
    ctaBody: "Call directly, message on WhatsApp, or submit the booking form for personal guidance.",
    ctaWhatsapp: "Book on WhatsApp",
    ctaForm: "Open Booking Form",
    tabs: [
      { id: "all" as ServiceTab, label: "All" },
      { id: "havan" as ServiceTab, label: "Havan Packages" },
      { id: "advisory" as ServiceTab, label: "Puja & Kundli" },
      { id: "dosha" as ServiceTab, label: "Dosha & Mantras" },
      { id: "vastu" as ServiceTab, label: "Vastu" },
    ],
    highlights: [
      { icon: Flame, label: "Starting Dakshina", value: "From ₹2450" },
      { icon: Clock, label: "Duration", value: "45 min – 3 hrs" },
      { icon: PackageCheck, label: "Samagri", value: "Pure ritual items included" },
      { icon: CalendarClock, label: "Mode", value: "In-person / Online sankalpa" },
    ],
    faqs: [
      {
        id: "faq-samagri",
        title: "Do we need to bring our own havan samagri?",
        detail: "All four havan packages include the standard or special samagri for that tier. Any personal offerings or optional items are shared clearly when confirming your date.",
      },
      {
        id: "faq-online",
        title: "Can families living outside the city participate via online sankalpa?",
        detail: "Yes. Devotees unable to travel to Nalkheda or Pidawa can share their name and Gotra to join the ritual via online sankalpa.",
      },
      {
        id: "faq-booking",
        title: "How early should we request a havan or puja date?",
        detail: "Reaching out 2–3 days ahead for standard havans and 5–7 days ahead for Vishesh, Mahavishesh, or Lal Mirchi rituals helps arrange samagri and preferred timings smoothly.",
      },
      {
        id: "faq-dakshina",
        title: "Are dakshina and duration confirmed upfront?",
        detail: "Yes, indicative dakshina and duration are listed clearly for every package. Final date, slot, and arrangements are confirmed only after direct discussion.",
      },
    ],
  },
};

export default function ServicesCatalog({ lang }: { lang: Lang }) {
  const t = siteContent[lang];
  const copy = CATALOG_COPY[lang];
  const [activeTab, setActiveTab] = useState<ServiceTab>("all");
  const generalWhatsappUrl = buildWhatsAppUrl(t.whatsappNumber, copy.whatsappMsg);

  return (
    <>
      <div className="sticky top-[78px] sm:top-[86px] z-30 w-full bg-[#FAF6ED]/95 backdrop-blur-md border-b border-[#8B6F47]/20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 py-3 flex items-center gap-2 overflow-x-auto">
          {copy.tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17] ${
                  active
                    ? "bg-[#5A0E17] text-[#FAF6ED]"
                    : "text-[#44403C] border border-[#8B6F47]/25 bg-[#FFFFFF] hover:border-[#5A0E17]/50 hover:text-[#5A0E17]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 py-7 sm:py-9 space-y-10 sm:space-y-12 w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {copy.highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-[18px] bg-[#FFFFFF] border border-[#8B6F47]/20 p-4 sm:p-5 flex items-start gap-3"
              >
                <span className="w-10 h-10 rounded-full bg-[#FAF6ED] border border-[#D4AF37]/40 text-[#5A0E17] flex items-center justify-center shrink-0">
                  <Icon className="w-4.5 h-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] text-[#756B60] leading-tight">{item.label}</p>
                  <p className="font-heading text-[16px] sm:text-[18px] font-semibold text-[#5A0E17] leading-snug mt-0.5">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {(activeTab === "all" || activeTab === "havan") && (
          <HavanPackagesSection
            lang={lang}
            whatsappNumber={t.whatsappNumber}
            primaryPhone={t.phones[0]}
            generalWhatsappUrl={generalWhatsappUrl}
          />
        )}
        {(activeTab === "all" || activeTab === "advisory") && (
          <AdvisorySection lang={lang} whatsappNumber={t.whatsappNumber} />
        )}
        {(activeTab === "all" || activeTab === "dosha") && (
          <DoshaSection lang={lang} whatsappNumber={t.whatsappNumber} />
        )}
        {(activeTab === "all" || activeTab === "vastu") && (
          <VastuSection lang={lang} />
        )}

        <section id="faq" className="scroll-mt-36 space-y-5">
          <div className="flex items-center gap-2.5 text-[#5A0E17]">
            <HelpCircle className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="font-heading text-[26px] sm:text-[32px] font-semibold">
              {copy.faqTitle}
            </h2>
          </div>
          <Accordion items={copy.faqs} defaultOpenId="faq-samagri" />
        </section>

        <section className="rounded-[24px] bg-gradient-to-br from-[#2B0609] via-[#5A0E17] to-[#240407] text-[#FAF6ED] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-eyebrow text-[11px] font-semibold text-[#D4AF37]">{copy.ctaEyebrow}</p>
            <h2 className="font-heading text-[26px] sm:text-[34px] font-semibold leading-tight">{copy.ctaTitle}</h2>
            <p className="text-[15px] text-[#FAF6ED]/82 leading-relaxed">{copy.ctaBody}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={generalWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[14.5px] font-semibold px-6 py-3 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{copy.ctaWhatsapp}</span>
            </a>
            <Link
              href="/#booking"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/50 hover:border-[#E9C878] text-[#FAF6ED] text-[14.5px] font-medium px-6 py-3 transition-colors"
            >
              <span>{copy.ctaForm}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
