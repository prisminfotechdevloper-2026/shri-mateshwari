import Image from "next/image";
import { CheckCircle2, Clock, PackageCheck, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { havanTiers, type HavanTier } from "@/data/posterCatalog";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Lang } from "@/lib/i18n";

const PROCESS_STEPS = [
  {
    num: "01",
    hiTitle: "परामर्श एवं संकल्प",
    enTitle: "Discuss & Sankalpa",
    hiDesc: "WhatsApp या कॉल पर अपनी आवश्यकता बताकर उपयुक्त हवन/पूजा चुनें।",
    enDesc: "Call or message to discuss your purpose and select the right ritual.",
  },
  {
    num: "02",
    hiTitle: "शुभ तिथि व समय",
    enTitle: "Date & Muhurat",
    hiDesc: "पंचांग अनुसार उपयुक्त दिन और समय आपसी सहमति से तय किया जाता है।",
    enDesc: "An auspicious date and time slot is confirmed together.",
  },
  {
    num: "03",
    hiTitle: "शुद्ध सामग्री व्यवस्था",
    enTitle: "Samagri Preparation",
    hiDesc: "पैकेज के अनुसार आवश्यक शुद्ध हवन सामग्री व औषधियाँ तैयार रखी जाती हैं।",
    enDesc: "Fresh, pure havan samagri and herbs are arranged as per your package.",
  },
  {
    num: "04",
    hiTitle: "वैदिक विधि व आरती",
    enTitle: "Vedic Vidhi & Aarti",
    hiDesc: "नाम व गोत्र संकल्प के साथ मंत्रोच्चार, आहुति, पूर्णाहुति और आरती।",
    enDesc: "Full chanting, offerings, purnahuti, and aarti with your sankalpa.",
  },
];

const PREP_CHECKLIST = {
  hi: [
    "श्रद्धालु का पूरा नाम एवं गोत्र (यदि ज्ञात हो)",
    "पसंदीदा तिथि व अनुमानित समय (प्रातः या संध्या)",
    "प्रत्यक्ष उपस्थित होंगे या ऑनलाइन संकल्प से जुड़ेंगे",
    "पूजा/हवन का संक्षिप्त उद्देश्य या विशेष प्रश्न",
  ],
  en: [
    "Full name and Gotra (if known)",
    "Preferred date and time window (morning or evening)",
    "Whether attending in-person or joining via online sankalpa",
    "Brief purpose of the puja/havan or any questions",
  ],
};

interface HavanPackagesSectionProps {
  lang: Lang;
  whatsappNumber: string;
  primaryPhone: string;
  generalWhatsappUrl: string;
}

export default function HavanPackagesSection({
  lang,
  whatsappNumber,
  primaryPhone,
  generalWhatsappUrl,
}: HavanPackagesSectionProps) {
  const isHi = lang === "hi";
  const havanWhatsappUrl = (tier: HavanTier) =>
    buildWhatsAppUrl(
      whatsappNumber,
      isHi
        ? `नमस्ते पंडित जी, मुझे "${tier.nameHi}" (${tier.dakshinaHi}, ${tier.durationHi}) की जानकारी व बुकिंग चाहिए।`
        : `Namaste Pandit Ji, I would like details and booking for "${tier.nameEn}" (${tier.dakshinaEn}, ${tier.durationEn}).`
    );

  return (
    <section id="havan-tiers" className="scroll-mt-36 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-8 space-y-2">
          <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
            {isHi ? "माँ बगलामुखी अनुष्ठान" : "HAVAN PACKAGES"}
          </p>
          <h2 className="font-heading text-[30px] sm:text-[40px] font-semibold text-[#5A0E17] leading-tight">
            {isHi
              ? "हवन एवं अनुष्ठान पैकेज (पूरी जानकारी)"
              : "Detailed Havan & Anushthan Packages"}
          </h2>
          <p className="text-[15.5px] leading-[1.65] text-[#44403C] max-w-2xl">
            {isHi
              ? "हर पैकेज की दक्षिणा, समय, शामिल सामग्री और विधि नीचे स्पष्ट रूप से दी गई है — अपनी आवश्यकता के अनुसार चुनकर सीधे WhatsApp या कॉल से तिथि तय करें।"
              : "Every package below clearly lists dakshina, duration, included samagri, and Vedic vidhi so you can choose comfortably and confirm dates directly."}
          </p>
        </div>
        <div className="lg:col-span-4">
          <div className="relative rounded-[18px] overflow-hidden border border-[#8B6F47]/25 bg-[#1A1A1A] aspect-[16/10]">
            <Image
              src="/images/gallery/baglamukhi-havan-samagri.jpg"
              alt={
                isHi
                  ? "वैदिक हवन कुंड एवं 51 औषधि सामग्री"
                  : "Prepared havan kund and ritual samagri"
              }
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {havanTiers.map((tier, idx) => (
          <article
            key={tier.id}
            id={tier.id}
            className="scroll-mt-36 rounded-[22px] bg-[#FFFFFF] border border-[#8B6F47]/25 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-[border-color,box-shadow] hover:border-[#D4AF37] hover:shadow-[0_14px_34px_rgba(90,14,23,0.08)]"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#8B6F47]/15">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#5A0E17]/8 text-[#5A0E17] px-3 py-1 text-[12px] font-semibold">
                    0{idx + 1} • {isHi ? tier.tagHi : tier.tagEn}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#756B60]">
                    <Clock className="w-3.5 h-3.5 text-[#8B6F47]" />
                    {isHi ? tier.durationHi : tier.durationEn}
                  </span>
                </div>
                <span className="font-heading text-[26px] font-semibold text-[#5A0E17]">
                  {isHi ? tier.dakshinaHi : tier.dakshinaEn}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-heading text-[22px] sm:text-[24px] font-semibold text-[#5A0E17] leading-snug">
                  {isHi ? tier.nameHi : tier.nameEn}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#44403C]">
                  {isHi ? tier.summaryHi : tier.summaryEn}
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAF6ED] border border-[#8B6F47]/20 px-4 py-3 flex items-start gap-2.5">
                <PackageCheck className="w-4 h-4 text-[#5A0E17] shrink-0 mt-0.5" />
                <div className="text-[13.5px] leading-snug">
                  <span className="font-semibold text-[#5A0E17]">
                    {isHi ? "शामिल सामग्री: " : "Included Samagri: "}
                  </span>
                  <span className="text-[#44403C]">
                    {isHi ? tier.samagriHi : tier.samagriEn}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[12.5px] font-semibold text-[#8B6F47] uppercase tracking-wide">
                  {isHi ? "प्रमुख वैदिक विधि" : "Key Ritual Steps"}
                </p>
                <ul className="space-y-2">
                  {(isHi ? tier.vidhiHi : tier.vidhiEn).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] text-[#44403C]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#8B6F47] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#8B6F47]/15 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[13px] font-medium text-[#756B60]">
                {isHi ? "उपयुक्त: " : "Best for: "}
                <span className="text-[#44403C]">
                  {isHi ? tier.idealForHi : tier.idealForEn}
                </span>
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={buildTelHref(primaryPhone)}
                  aria-label={isHi ? "कॉल करें" : "Call now"}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#8B6F47]/35 text-[#5A0E17] hover:bg-[#5A0E17] hover:text-[#FAF6ED] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href={havanWhatsappUrl(tier)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[13.5px] font-semibold px-5 py-2.5 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{isHi ? "बुक करें" : "Book Now"}</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Process + Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        <div className="lg:col-span-7 rounded-[22px] bg-[#FFFFFF] border border-[#8B6F47]/20 p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
              {isHi ? "सरल प्रक्रिया" : "HOW IT WORKS"}
            </p>
            <h3 className="font-heading text-[24px] sm:text-[26px] font-semibold text-[#5A0E17]">
              {isHi
                ? "हवन व पूजा कैसे बुक करें (4 आसान चरण)"
                : "How to Book in 4 Simple Steps"}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl bg-[#FAF6ED] border border-[#8B6F47]/15 p-4 space-y-1.5"
              >
                <span className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
                  {step.num}
                </span>
                <h4 className="font-heading text-[17px] font-semibold text-[#5A0E17]">
                  {isHi ? step.hiTitle : step.enTitle}
                </h4>
                <p className="text-[13.5px] leading-relaxed text-[#44403C]">
                  {isHi ? step.hiDesc : step.enDesc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[22px] bg-[#5A0E17] text-[#FAF6ED] p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <p className="font-eyebrow text-[11px] font-semibold text-[#D4AF37]">
              {isHi ? "आवश्यक जानकारी" : "BEFORE YOU BOOK"}
            </p>
            <h3 className="font-heading text-[22px] sm:text-[24px] font-semibold leading-snug">
              {isHi
                ? "बुकिंग के समय यह विवरण भेजें"
                : "Details to Keep Ready"}
            </h3>
            <ul className="space-y-3">
              {PREP_CHECKLIST[lang].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[14.5px] text-[#FAF6ED]/88 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={generalWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[14px] font-semibold px-6 py-3 transition-colors w-full sm:w-fit"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>
              {isHi ? "सीधे WhatsApp पर पूछें" : "Ask on WhatsApp"}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
