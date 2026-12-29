import { MessageCircle, Phone } from "lucide-react";
import { siteContent } from "@/data/content";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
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
      className="fixed bottom-5 right-5 z-40 flex flex-col gap-3"
    >
      <a
        href={buildTelHref(t.phones[0])}
        aria-label={lang === "hi" ? "कॉल करें" : "Call Pandit Ji"}
        title={lang === "hi" ? "कॉल करें" : "Call Now"}
        className="w-12 h-12 rounded-full bg-[#5A0E17] hover:bg-[#3A080C] text-[#E9C878] border border-[#D4AF37]/60 shadow-[0_8px_24px_rgba(0,0,0,0.3)] flex items-center justify-center transition-[transform,filter,background-color,box-shadow] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === "hi" ? "WhatsApp संदेश" : "WhatsApp Enquiry"}
        title="WhatsApp"
        className="w-12 h-12 rounded-full bg-gradient-to-br from-[#F3D992] to-[#D4AF37] hover:brightness-105 text-[#1A1A1A] border border-[#FAF6ED]/50 shadow-[0_10px_26px_rgba(212,175,55,0.4)] flex items-center justify-center transition-[transform,filter,background-color,box-shadow] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17]"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}
