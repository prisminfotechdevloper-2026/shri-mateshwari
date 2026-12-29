import Link from "next/link";
import { ArrowRight, BookOpen, Flame, Flower2, Sun } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MandalaWatermark from "@/components/ui/MandalaWatermark";
import type { Lang } from "@/lib/i18n";

const HOME_SERVICES = [
  {
    icon: Flame,
    href: "/havan-puja#havan-tiers",
    num: "01",
    hiTitle: "हवन व पूजा",
    enTitle: "Havan & Puja",
    hiDesc: "सामान्य, विशेष, महाविशेष एवं 51 औषधि लाल मिर्च हवन — शुद्ध सामग्री सहित।",
    enDesc: "Samanya, Vishesh, Mahavishesh & 51-herb Lal Mirch havan with samagri.",
  },
  {
    icon: Flower2,
    href: "/havan-puja#mahavishesh-havan",
    num: "02",
    hiTitle: "विशेष अनुष्ठान",
    enTitle: "Special Anushthan",
    hiDesc: "रुद्राभिषेक, नवग्रह शांति, महामृत्युंजय जाप एवं संकल्पित माँ बगलामुखी अनुष्ठान।",
    enDesc: "Rudrabhishek, Navagraha Shanti, Mahamrityunjaya & Baglamukhi anushthan.",
  },
  {
    icon: BookOpen,
    href: "/katha",
    num: "03",
    hiTitle: "श्रीमद्भागवत कथा",
    enTitle: "Bhagwat Katha",
    hiDesc: "दिशा तिवारी शास्त्री द्वारा संगीतमय भागवत, शिव महापुराण, राम कथा व मायरो।",
    enDesc: "Musical Bhagwat, Shiv Mahapuran, Shriram Katha & Nani Bai Ro Mayro.",
  },
  {
    icon: Sun,
    href: "/havan-puja#advisory",
    num: "04",
    hiTitle: "कुंडली एवं वास्तु",
    enTitle: "Kundli & Vastu",
    hiDesc: "हस्तलिखित जन्मपत्रिका, विवाह मिलान, दोष निवारण एवं बिना तोड़फोड़ वास्तु।",
    enDesc: "Janampatrika, marriage matching, dosha remedies & practical Vastu.",
  },
];

export default function HomeServices({ lang }: { lang: Lang }) {
  return (
    <section className="relative w-full overflow-hidden bg-[#FAF6ED] py-8 sm:py-10 lg:py-12">
      <MandalaWatermark
        className="pointer-events-none select-none absolute -right-28 top-12 w-[340px] h-[340px] opacity-[0.06] animate-mandala-slow"
        stroke="#8B6F47"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 space-y-6 sm:space-y-7">
        <ScrollReveal>
          <SectionHeading
            eyebrow={lang === "hi" ? "एक नज़र में सभी सेवाएँ" : "EVERYTHING WE OFFER"}
            title={lang === "hi" ? "हवन, पूजा, अनुष्ठान एवं कथा" : "Havan, Puja, Anushthan & Katha"}
            subtitle={
              lang === "hi"
                ? "अपनी आवश्यकता के अनुसार सीधा विभाग चुनें और पूरी जानकारी देखें।"
                : "Jump straight to the ritual or recital you are looking for."
            }
            action={
              <Link
                href="/havan-puja"
                className="group inline-flex items-center gap-2 rounded-full border border-[#8B6F47]/40 hover:border-[#5A0E17] hover:bg-[#5A0E17] hover:text-[#FAF6ED] px-5 py-2.5 text-[13.5px] font-semibold text-[#5A0E17] transition-[transform,border-color,background-color,color,box-shadow]"
              >
                <span>{lang === "hi" ? "हवन व पूजा देखें" : "Explore Havan & Puja"}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            }
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {HOME_SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.enTitle} delayMs={idx * 90}>
                <Link
                  href={service.href}
                  className="group relative h-full rounded-[22px] bg-[#FFFFFF] border border-[#8B6F47]/20 p-6 sm:p-7 flex flex-col justify-between gap-7 overflow-hidden transition-[transform,border-color,background-color,color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#D4AF37]/80 hover:shadow-[0_18px_40px_rgba(90,14,23,0.10)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17]"
                >
                  {/* Top gold accent bar on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#D4AF37] via-[#E9C878] to-[#D4AF37] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[#FAF6ED] text-[#5A0E17] border border-[#D4AF37]/40 flex items-center justify-center transition-[transform,border-color,background-color,color,box-shadow] duration-300 group-hover:bg-[#5A0E17] group-hover:text-[#E9C878] group-hover:border-[#5A0E17]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]/70">
                        {service.num}
                      </span>
                    </div>

                    <h3 className="font-heading text-[22px] sm:text-[23px] font-semibold leading-[1.2] text-[#5A0E17]">
                      {lang === "hi" ? service.hiTitle : service.enTitle}
                    </h3>
                    <p className="text-[14.5px] leading-[1.65] text-[#44403C]">
                      {lang === "hi" ? service.hiDesc : service.enDesc}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5A0E17] group-hover:text-[#8B6F47] transition-colors">
                    <span>{lang === "hi" ? "अधिक जानें" : "Know More"}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
