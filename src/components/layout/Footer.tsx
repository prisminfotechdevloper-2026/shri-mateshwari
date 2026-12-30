import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { BRAND_DISPLAY, LOGO_GOLD_PATH, NAV_ITEMS } from "@/lib/constants";
import { siteContent } from "@/data/content";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import type { Lang } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Lang }) {
  const brand = BRAND_DISPLAY[lang];
  const t = siteContent[lang];
  const year = new Date().getFullYear();

  const serviceLinks = [
    { href: "/havan-puja#havan-tiers", hi: "हवन पैकेज", en: "Havan Packages" },
    { href: "/havan-puja#advisory", hi: "पूजा व कुंडली", en: "Puja & Kundli" },
    { href: "/havan-puja#dosha", hi: "दोष निवारण व मंत्र", en: "Dosha & Mantras" },
    { href: "/havan-puja#vastu", hi: "वास्तु शास्त्र", en: "Vastu Shastra" },
    { href: "/katha", hi: "भागवत कथा", en: "Bhagwat Katha" },
  ];

  const whatsappUrl = buildWhatsAppUrl(
    t.whatsappNumber,
    lang === "hi"
      ? "नमस्ते आचार्य जी, मुझे पूजा, हवन या अनुष्ठान की जानकारी चाहिए।"
      : "Namaste Acharya Ji, I would like information about Vedic Puja or Anushthan."
  );

  return (
    <footer className="w-full bg-[#1A1A1A] text-[#FAF6ED] border-t border-[#8B6F47]/30">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 py-6 sm:py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-2.5 sm:space-y-3">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <Image
              src={LOGO_GOLD_PATH}
              alt={
                lang === "hi"
                  ? "पंडित संजयनिवास तिवारी त्रिशूल चिह्न"
                  : "Pandit Sanjayniwas Tiwari Trishul emblem"
              }
              width={44}
              height={44}
              className="h-10 sm:h-11 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="font-heading block text-[21px] sm:text-[24px] font-semibold text-[#FAF6ED]">
                {brand.name}
              </span>
              <span
                className={`block text-[10.5px] sm:text-[11px] font-semibold text-[#D4AF37] mt-0.5 ${
                  lang === "en" ? "font-eyebrow" : "tracking-wide"
                }`}
              >
                {brand.descriptor}
              </span>
            </div>
          </Link>

          <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#FAF6ED]/80 max-w-sm">
            {lang === "hi"
              ? "श्रद्धा, वैदिक विधि एवं व्यक्तिगत ध्यान के साथ पूजा, हवन, अनुष्ठान एवं आध्यात्मिक मार्गदर्शन।"
              : "Traditional Vedic puja, havan, anushthan, and sincere spiritual guidance with devotion and clarity."}
          </p>

          <p className="text-[12.5px] text-[#E9C878]/80">{brand.orgSub}</p>
        </div>

        {/* Navigation + Havan & Puja Links: Side-by-Side 2-Col on Mobile/Tablet */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-5 sm:gap-7 pt-4 border-t border-[#FAF6ED]/10 lg:pt-0 lg:border-t-0">
          <div className="space-y-2.5">
            <h3 className="text-[13.5px] sm:text-[14px] font-semibold text-[#D4AF37] tracking-wide">
              {lang === "hi" ? "पेज" : "Navigation"}
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-[14.5px] sm:text-[15px] text-[#FAF6ED]/88">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#D4AF37] transition-colors inline-block py-0.5"
                  >
                    {lang === "hi" ? item.labelHi : item.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-[13.5px] sm:text-[14px] font-semibold text-[#D4AF37] tracking-wide">
              {lang === "hi" ? "हवन व पूजा" : "Havan & Puja"}
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-[14.5px] sm:text-[15px] text-[#FAF6ED]/88">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#D4AF37] transition-colors inline-block py-0.5"
                  >
                    {lang === "hi" ? item.hi : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Verified Contact Column */}
        <div className="lg:col-span-3 space-y-2.5 pt-4 border-t border-[#FAF6ED]/10 lg:pt-0 lg:border-t-0">
          <h3 className="text-[13.5px] sm:text-[14px] font-semibold text-[#D4AF37] tracking-wide">
            {lang === "hi" ? "संपर्क" : "Contact"}
          </h3>
          <div className="space-y-2 text-[14.5px] sm:text-[15px] text-[#FAF6ED]/88">
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 lg:flex-col lg:gap-y-2">
              {t.phones.map((num) => (
                <a
                  key={num}
                  href={buildTelHref(num)}
                  className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors font-medium whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{num}</span>
                </a>
              ))}
            </div>
            <div className="flex items-start gap-2 pt-0.5 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#FAF6ED]/80">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>{t.address}</span>
            </div>
            <div className="pt-1.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-[#FFFFFF] text-[14px] sm:text-[14.5px] font-semibold px-5 py-2.5 transition-colors w-full sm:w-auto"
              >
                <WhatsAppIcon className="w-4.5 h-4.5 shrink-0" />
                <span>
                  {lang === "hi" ? "WhatsApp पर संपर्क करें" : "Chat on WhatsApp"}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar (clears floating buttons cleanly on mobile) */}
      <div className="border-t border-[#FAF6ED]/12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 pt-3.5 pb-24 lg:pb-4 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[13px] sm:text-[13.5px] text-[#FAF6ED]/72 text-center sm:text-left">
          <span>
            © {year} {brand.name}.{" "}
            {lang === "hi" ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}
          </span>
          <span>
            {lang === "hi" ? "डिज़ाइन: " : "Designed by "}
            <a
              href="https://www.prisminfotechsolution.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4AF37] hover:text-[#E9C878] font-medium transition-colors"
            >
              Prism Infotech Solution
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
