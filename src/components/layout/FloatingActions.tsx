import { Phone } from "lucide-react";
import { siteContent } from "@/data/content";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import type { Lang } from "@/lib/i18n";

export default function FloatingActions({ lang }: { lang: Lang }) {
  const t = siteContent[lang];
  const whatsappUrl = buildWhatsAppUrl(
    t.whatsappNumber,
    lang === "hi"
      ? "नमस्ते पंडित जी, मुझे वैदिक पूजा, हवन या अनुष्ठान के बारे में जानकारी चाहिए।"
      : "Namaste Pandit Ji, I would like information about Vedic Puja, Havan, or Anushthan."
  );

  return (
    <div
      aria-label={lang === "hi" ? "त्वरित संपर्क" : "Quick Contact"}
      className="fixed bottom-[76px] right-3 lg:bottom-5 lg:right-5 z-40 flex flex-col gap-2 sm:gap-3"
    >
      <a
        href={buildTelHref(t.phones[0])}
        aria-label={lang === "hi" ? "कॉल करें" : "Call Pandit Ji"}
        title={lang === "hi" ? "कॉल करें" : "Call Now"}
        className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-[#5A0E17] hover:bg-[#3A080C] text-[#E9C878] border border-[#D4AF37]/60 shadow-[0_8px_24px_rgba(0,0,0,0.3)] flex items-center justify-center transition-[transform,background-color,box-shadow] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
      >
        <Phone className="w-4 h-4 lg:w-5 lg:h-5" />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === "hi" ? "WhatsApp संदेश" : "WhatsApp Enquiry"}
        title="WhatsApp"
        className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-[#FFFFFF] shadow-[0_10px_26px_rgba(37,211,102,0.42)] flex items-center justify-center transition-[transform,background-color,box-shadow] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <WhatsAppIcon className="w-5 h-5 lg:w-6 lg:h-6" />
      </a>
    </div>
  );
}
