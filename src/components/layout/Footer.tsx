import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { BRAND_DISPLAY, LOGO_GOLD_PATH, NAV_ITEMS } from "@/lib/constants";
import { siteContent } from "@/data/content";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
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
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-4">
          <Link href="/" className="inline-flex items-center gap-3.5 group">
            <Image
              src={LOGO_GOLD_PATH}
              alt={lang === "hi" ? "पंडित संजय तिवारी त्रिशूल चिह्न" : "Pandit Sanjay Tiwari Trishul emblem"}
              width={48}
              height={48}
              className="h-12 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="font-heading block text-[24px] sm:text-[26px] font-semibold text-[#FAF6ED]">
                {brand.name}
              </span>
              <span
                className={`block text-[11px] font-semibold text-[#D4AF37] mt-0.5 ${
                  lang === "en" ? "font-eyebrow" : "tracking-wide"
                }`}
              >
                {brand.descriptor}
              </span>
            </div>
          </Link>

          <p className="text-[15.5px] leading-[1.65] text-[#FAF6ED]/85 max-w-sm">
            {lang === "hi"
              ? "श्रद्धा, वैदिक विधि एवं व्यक्तिगत ध्यान के साथ पूजा, हवन, अनुष्ठान एवं आध्यात्मिक मार्गदर्शन।"
              : "Traditional Vedic puja, havan, anushthan, and sincere spiritual guidance with devotion and clarity."}
          </p>

          <p className="text-[13.5px] text-[#E9C878]/85">{brand.orgSub}</p>
        </div>

        {/* Navigation Column */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-[14.5px] font-semibold text-[#D4AF37] tracking-wide">
            {lang === "hi" ? "पेज" : "Navigation"}
          </h3>
          <ul className="space-y-2.5 text-[15.5px] text-[#FAF6ED]/88">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  {lang === "hi" ? item.labelHi : item.labelEn}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Column */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-[14.5px] font-semibold text-[#D4AF37] tracking-wide">
            {lang === "hi" ? "हवन व पूजा" : "Havan & Puja"}
          </h3>
          <ul className="space-y-2.5 text-[15.5px] text-[#FAF6ED]/88">
            {serviceLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  {lang === "hi" ? item.hi : item.en}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Verified Contact Column */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-[14.5px] font-semibold text-[#D4AF37] tracking-wide">
            {lang === "hi" ? "संपर्क" : "Contact"}
          </h3>
          <div className="space-y-3 text-[15.5px] text-[#FAF6ED]/88">
            {t.phones.map((num) => (
              <a
                key={num}
                href={buildTelHref(num)}
                className="flex items-center gap-2.5 hover:text-[#D4AF37] transition-colors font-medium"
              >
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{num}</span>
              </a>
            ))}
            <div className="flex items-start gap-2.5 pt-1 text-[15px] leading-relaxed text-[#FAF6ED]/85">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>{t.address}</span>
            </div>
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[15px] font-semibold px-6 py-3 transition-colors"
              >
                {lang === "hi" ? "WhatsApp पर संपर्क करें" : "Chat on WhatsApp"}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#FAF6ED]/12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 pt-4 pb-20 sm:pb-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[14px] text-[#FAF6ED]/75">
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
