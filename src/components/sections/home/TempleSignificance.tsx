import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Lang } from "@/lib/i18n";

const VIDHI_STEPS = {
  hi: [
    { num: "01", title: "गणेश व गुरु पूजन", desc: "निर्विघ्न अनुष्ठान हेतु प्रथम वंदना एवं शुद्धि।" },
    { num: "02", title: "नाम, गोत्र व संकल्प", desc: "यजमान के नाम से शुद्ध संकल्प (ऑनलाइन / प्रत्यक्ष)।" },
    { num: "03", title: "पाठ एवं मंत्र जाप", desc: "वैदिक उच्चारण के साथ माँ बगलामुखी व नवग्रह जाप।" },
    { num: "04", title: "हवन एवं पूर्णाहुति", desc: "शुद्ध घी व औषधि आहुति के साथ आरती व प्रसाद।" },
  ],
  en: [
    { num: "01", title: "Ganesh & Guru Puja", desc: "Opening prayers for purification and smooth observance." },
    { num: "02", title: "Gotra & Sankalpa", desc: "Personalized sankalpa in-person or remotely." },
    { num: "03", title: "Path & Mantra Jaap", desc: "Vedic chanting aligned with your ritual scope." },
    { num: "04", title: "Havan & Purnahuti", desc: "Sacred ghee & herb offerings followed by aarti." },
  ],
};

export default function TempleSignificance({ lang }: { lang: Lang }) {
  const steps = VIDHI_STEPS[lang];

  return (
    <section className="w-full bg-[#FFFFFF] border-y border-[#8B6F47]/15 py-8 sm:py-10 lg:py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 space-y-7 sm:space-y-9">
        {/* Top Editorial Feature: Mandir Photo + Location Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <ScrollReveal className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-[26px] border border-[#D4AF37]/35 -translate-x-1.5 translate-y-1.5 pointer-events-none"
              />
              <div className="relative rounded-[22px] overflow-hidden border border-[#8B6F47]/30 bg-[#1A0406] aspect-[16/10] shadow-[0_20px_48px_rgba(43,6,9,0.14)]">
                <Image
                  src="/images/gallery/baglamukhi-mandir.jpg"
                  alt={
                    lang === "hi"
                      ? "माँ बगलामुखी मंदिर, नलखेड़ा"
                      : "Maa Baglamukhi Mandir, Nalkheda"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8B6F47]/30 bg-[#FAF6ED] px-4 py-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#5A0E17]" />
              <span className="font-eyebrow text-[10.5px] font-semibold text-[#8B6F47]">
                {lang === "hi" ? "नलखेड़ा सिद्धपीठ • मध्य प्रदेश" : "NALKHEDA • MADHYA PRADESH"}
              </span>
            </div>

            <h2 className="font-heading text-[32px] sm:text-[40px] lg:text-[44px] font-semibold leading-[1.14] text-[#5A0E17]">
              {lang === "hi"
                ? "माँ बगलामुखी मंदिर एवं पूजा की वैदिक विधि"
                : "Maa Baglamukhi Mandir & Authentic Vedic Vidhi"}
            </h2>

            <p className="text-[15.5px] sm:text-[16px] leading-[1.7] text-[#44403C]">
              {lang === "hi"
                ? "लखुंदर नदी के तट पर स्थित माँ बगलामुखी (पीतांबरा) मंदिर पिड़ावा कार्यालय से लगभग 35–45 किमी (करीब 1 घंटा) की दूरी पर है। यहाँ प्रत्यक्ष रूप से अथवा दूरस्थ परिवारों के लिए ऑनलाइन संकल्प द्वारा वैदिक विधि से पूजा व हवन संपन्न किए जाते हैं।"
                : "Situated along the Lakhundar river roughly 35–45 km from our Pidawa office, Maa Baglamukhi Mandir hosts traditional pujas and havans performed in-person or via remote sankalpa for families worldwide."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#5A0E17] hover:bg-[#3A080C] text-[#FAF6ED] text-[14px] font-semibold px-6 py-3 transition-colors"
              >
                <span>{lang === "hi" ? "मैप एवं रास्ता देखें" : "View Map & Directions"}</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </Link>
              <Link
                href="/havan-puja#dosha"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5A0E17] hover:text-[#8B6F47] px-3 py-2 transition-colors"
              >
                <span>{lang === "hi" ? "दोष निवारण व मंत्र" : "Dosha & Mantras"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* 4-Step Vedic Vidhi Timeline */}
        <ScrollReveal>
          <div className="rounded-[24px] bg-[#FAF6ED] border border-[#8B6F47]/20 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
                {lang === "hi" ? "शास्त्रसम्मत अनुष्ठान क्रम" : "TRADITIONAL VIDHI PROCESS"}
              </p>
              <span className="text-[12.5px] text-[#756B60]">
                {lang === "hi"
                  ? "प्रत्यक्ष एवं ऑनलाइन संकल्प दोनों उपलब्ध"
                  : "In-person & Online Sankalpa available"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {steps.map((step) => (
                <div
                  key={step.num}
                  className="relative pl-4 border-l-2 border-[#D4AF37]/70 space-y-1.5"
                >
                  <span className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
                    {step.num}
                  </span>
                  <h3 className="font-heading text-[19px] font-semibold text-[#5A0E17]">
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.6] text-[#44403C]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
