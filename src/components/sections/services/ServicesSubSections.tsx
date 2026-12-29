import {
  CheckCircle2,
  Compass,
  Flame,
  HeartHandshake,
  Home,
  ScrollText,
  Sun,
} from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { doshaRemedies, navagrahaMantras } from "@/data/posterCatalog";
import { nonDemolitionRemedies } from "@/data/vastu";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import VastuCompass from "@/components/sections/shared/VastuCompass";
import type { Lang } from "@/lib/i18n";

const ADVISORY_ITEMS = [
  {
    icon: Sun,
    hiTitle: "ज्योतिष एवं जन्मपत्रिका",
    enTitle: "Astrology & Janampatrika",
    hiMeta: "45–60 मिनट • ऑनलाइन / ऑफलाइन",
    enMeta: "45–60 mins • Online / In-person",
    hiDesc:
      "जन्म समय, तिथि और स्थान के आधार पर हस्तलिखित व डिजिटल कुंडली तथा दशा-गोचर विश्लेषण।",
    enDesc:
      "Panchang-based handwritten and digital birth charts with dasha and transit guidance.",
  },
  {
    icon: HeartHandshake,
    hiTitle: "विवाह एवं कुंडली मिलान",
    enTitle: "Marriage & Kundli Matching",
    hiMeta: "60 मिनट • गुण मिलान व मुहूर्त",
    enMeta: "60 mins • Compatibility & Dates",
    hiDesc:
      "अष्टकूट मिलान, मांगलिक विचार और विवाह व सगाई हेतु शुभ मुहूर्त परामर्श।",
    enDesc:
      "Ashtakoot matching, Manglik review, and auspicious engagement or wedding dates.",
  },
  {
    icon: Flame,
    hiTitle: "गृह शांति एवं विशेष पूजा",
    enTitle: "Griha Shanti & Special Puja",
    hiMeta: "45 मिनट – 3 घंटा • संकल्प सहित",
    enMeta: "45 mins – 3 hrs • With Sankalpa",
    hiDesc:
      "गृह शांति, रुद्राभिषेक, नवग्रह हवन, सत्यनारायण कथा एवं माँ बगलामुखी विशेष अनुष्ठान।",
    enDesc:
      "Griha Shanti, Rudrabhishek, Navagraha havan, Satyanarayan puja, and Maa Baglamukhi rites.",
  },
  {
    icon: Home,
    hiTitle: "वास्तु एवं गृह प्रवेश",
    enTitle: "Vastu & Griha Pravesh",
    hiMeta: "नक्शा / स्थल निरीक्षण अनुसार",
    enMeta: "Plan / Site Based",
    hiDesc:
      "घर, प्लॉट, दुकान और ऑफिस के लिए दिशा संतुलन, भूमि पूजन व गृह प्रवेश।",
    enDesc:
      "Directional alignment, Bhoomi Pujan, and Griha Pravesh for homes and workplaces.",
  },
];

export function AdvisorySection({
  lang,
  whatsappNumber,
}: {
  lang: Lang;
  whatsappNumber: string;
}) {
  const isHi = lang === "hi";
  return (
    <section id="advisory" className="scroll-mt-36 space-y-6">
      <div className="space-y-2 max-w-2xl">
        <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
          {isHi ? "पूजा व परामर्श" : "PUJA & CONSULTATION"}
        </p>
        <h2 className="font-heading text-[30px] sm:text-[40px] font-semibold text-[#5A0E17] leading-tight">
          {isHi
            ? "पूजा, कुंडली एवं ज्योतिषीय मार्गदर्शन"
            : "Puja, Kundli & Vedic Guidance"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ADVISORY_ITEMS.map((item) => {
          const Icon = item.icon;
          const title = isHi ? item.hiTitle : item.enTitle;
          return (
            <div
              key={item.enTitle}
              className="rounded-[20px] bg-[#FFFFFF] border border-[#8B6F47]/20 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:border-[#8B6F47]/50"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="w-11 h-11 rounded-full bg-[#FAF6ED] border border-[#8B6F47]/25 text-[#5A0E17] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[12.5px] font-medium text-[#756B60]">
                    {isHi ? item.hiMeta : item.enMeta}
                  </span>
                </div>
                <h3 className="font-heading text-[22px] sm:text-[24px] font-semibold text-[#5A0E17]">
                  {title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-[#44403C]">
                  {isHi ? item.hiDesc : item.enDesc}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  whatsappNumber,
                  isHi
                    ? `नमस्ते पंडित जी, मुझे "${title}" के बारे में परामर्श चाहिए।`
                    : `Namaste Pandit Ji, I would like guidance on "${title}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#5A0E17] hover:text-[#8B6F47] transition-colors w-fit"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#D4AF37]" />
                <span>{isHi ? "परामर्श लें" : "Enquire Now"}</span>
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function DoshaSection({
  lang,
  whatsappNumber,
}: {
  lang: Lang;
  whatsappNumber: string;
}) {
  const isHi = lang === "hi";
  return (
    <section id="dosha" className="scroll-mt-36 space-y-7">
      <div className="space-y-2 max-w-2xl">
        <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
          {isHi ? "शांति पाठ व वैदिक उपाय" : "SHANTI PATH & REMEDIES"}
        </p>
        <h2 className="font-heading text-[30px] sm:text-[40px] font-semibold text-[#5A0E17] leading-tight">
          {isHi
            ? "समस्त दोष निवारण (1–12)"
            : "Dosha Nivaran & Observances"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-[#8B6F47]/20 border-y border-[#8B6F47]/20">
        {doshaRemedies.map((item) => {
          const title = isHi ? item.titleHi : item.titleEn;
          return (
            <div
              key={item.num}
              className="py-5 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <span className="font-eyebrow text-[12px] font-semibold text-[#8B6F47] pt-1 w-6 shrink-0">
                  {String(item.num).padStart(2, "0")}
                </span>
                <div className="space-y-1">
                  <h3 className="font-heading text-[18px] font-semibold text-[#5A0E17] leading-snug">
                    {title}
                  </h3>
                  <p className="text-[14px] text-[#756B60] leading-relaxed">
                    {isHi ? item.detailHi : item.detailEn}
                  </p>
                </div>
              </div>
              <a
                href={buildWhatsAppUrl(
                  whatsappNumber,
                  isHi
                    ? `नमस्ते पंडित जी, "${title}" के बारे में परामर्श चाहिए।`
                    : `Namaste Pandit Ji, I need guidance regarding "${title}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${title}`}
                className="text-[#8B6F47] hover:text-[#5A0E17] p-2 shrink-0 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          );
        })}
      </div>

      <div className="space-y-6 pt-2">
        <div className="flex items-center gap-2.5 text-[#5A0E17]">
          <ScrollText className="w-5 h-5 text-[#D4AF37]" />
          <h3 className="font-heading text-[24px] sm:text-[28px] font-semibold">
            {isHi ? "नवग्रह बीज मंत्र" : "Navagraha Beej Mantras"}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {navagrahaMantras.map((m) => (
            <div
              key={m.planetEn}
              className="rounded-[16px] bg-[#FFFFFF] border border-[#8B6F47]/20 p-5 space-y-1.5"
            >
              <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
                {isHi ? m.planetHi : m.planetEn}
              </p>
              <p
                className="text-[16px] text-[#5A0E17] leading-relaxed"
                style={{ fontFamily: "var(--font-hindi)" }}
              >
                {m.mantra}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VastuSection({ lang }: { lang: Lang }) {
  const isHi = lang === "hi";
  return (
    <section id="vastu" className="scroll-mt-36 space-y-6">
      <div className="space-y-2 max-w-2xl">
        <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47] inline-flex items-center gap-2">
          <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{isHi ? "वास्तु शास्त्र" : "VASTU SHASTRA"}</span>
        </p>
        <h2 className="font-heading text-[30px] sm:text-[40px] font-semibold text-[#5A0E17] leading-tight">
          {isHi
            ? "दिशा संतुलन एवं व्यावहारिक वास्तु"
            : "Directional Balance & Practical Vastu"}
        </h2>
        <p className="text-[15.5px] leading-[1.65] text-[#44403C]">
          {isHi
            ? "नए घर, प्लॉट, दुकान या कार्यालय के लिए बिना तोड़फोड़ के दिशा संतुलन परामर्श।"
            : "Non-demolition directional guidance for homes, plots, shops, and workspaces."}
        </p>
      </div>

      <VastuCompass lang={lang} />

      <div className="rounded-[20px] bg-[#5A0E17] text-[#FAF6ED] p-7 sm:p-9 space-y-4">
        <h3 className="font-heading text-[22px] font-semibold text-[#FAF6ED]">
          {isHi ? "बिना तोड़फोड़ वास्तु उपाय" : "Non-Demolition Guidance"}
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {nonDemolitionRemedies[lang].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[14.5px] text-[#FAF6ED]/85 leading-relaxed"
            >
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
