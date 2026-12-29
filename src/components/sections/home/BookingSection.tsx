import { Clock, MapPin, Phone } from "lucide-react";
import { siteContent } from "@/data/content";
import { buildTelHref } from "@/lib/whatsapp";
import BookingForm from "@/components/ui/BookingForm";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Lang } from "@/lib/i18n";

export default function BookingSection({ lang }: { lang: Lang }) {
  const t = siteContent[lang];

  return (
    <section
      id="booking"
      className="w-full bg-[#FFFFFF] border-t border-[#8B6F47]/15 py-8 sm:py-10 lg:py-12 scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <ScrollReveal className="lg:col-span-5 space-y-6">
          <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
            {lang === "hi" ? "सीधा संपर्क" : "BOOK AN ANUSHTHAN"}
          </p>

          <h2 className="font-heading text-[32px] sm:text-[40px] lg:text-[46px] font-semibold leading-[1.15] tracking-[-0.01em] text-[#5A0E17]">
            {lang === "hi"
              ? "अपनी पूजा एवं अनुष्ठान बुक करें"
              : "Book Your Puja & Anushthan"}
          </h2>

          <p className="text-[16px] leading-[1.65] text-[#44403C]">
            {lang === "hi"
              ? "अपनी आवश्यकता साझा करें, हम विवरण और शुभ मुहूर्त पर चर्चा के लिए आपसे संपर्क करेंगे।"
              : "Share your requirements and we will connect with you to discuss the details."}
          </p>

          <div className="space-y-3.5 pt-4 border-t border-[#8B6F47]/20 text-[15px] text-[#44403C]">
            {t.phones.map((phone) => (
              <a
                key={phone}
                href={buildTelHref(phone)}
                className="flex items-center gap-3 font-medium text-[#5A0E17] hover:text-[#8B6F47] transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-[#FAF6ED] border border-[#8B6F47]/25 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <span>{phone}</span>
              </a>
            ))}
            <div className="flex items-start gap-3 text-[14px]">
              <span className="w-9 h-9 rounded-full bg-[#FAF6ED] border border-[#8B6F47]/25 flex items-center justify-center shrink-0 text-[#5A0E17]">
                <MapPin className="w-4 h-4" />
              </span>
              <span className="pt-1.5 leading-relaxed">{t.address}</span>
            </div>
            <div className="flex items-center gap-3 text-[14px] text-[#756B60]">
              <span className="w-9 h-9 rounded-full bg-[#FAF6ED] border border-[#8B6F47]/25 flex items-center justify-center shrink-0 text-[#5A0E17]">
                <Clock className="w-4 h-4" />
              </span>
              <span>
                {lang === "hi"
                  ? "परामर्श समय: प्रतिदिन 7:00 AM – 9:00 PM"
                  : "Consultation Hours: Daily 7:00 AM – 9:00 PM"}
              </span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={120} className="lg:col-span-7 rounded-[22px] bg-[#FAF6ED] border border-[#8B6F47]/25 p-5 sm:p-6 shadow-[0_14px_38px_rgba(90,14,23,0.06)]">
          <BookingForm lang={lang} sourceLabel={lang === "hi" ? "होम पेज" : "homepage"} />
        </ScrollReveal>
      </div>
    </section>
  );
}
