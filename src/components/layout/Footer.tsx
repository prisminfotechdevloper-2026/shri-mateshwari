import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import {
  BRAND_DISPLAY,
  CONTACT_NUMBERS,
  LOGO_GOLD_PATH,
  SANSTHA_INFO,
} from "@/lib/constants";
import type { Lang } from "@/lib/i18n";
import { CornerLotusWatermark, LotusEmblem } from "@/components/ui/VedicIcons";

interface FooterProps {
  lang: Lang;
}

const FOOTER_COPY = {
  hi: {
    tagline:
      "25+ वर्षों से शास्त्रोक्त वैदिक विधि द्वारा पूजा, हवन, अनुष्ठान एवं संगीतमय कथा सेवा।",
    quickLinksTitle: "त्वरित लिंक",
    servicesTitle: "प्रमुख सेवाएँ",
    contactTitle: "संपर्क एवं स्थान",
    quickLinks: [
      { href: "/", label: "होम" },
      { href: "/about", label: "परिचय" },
      { href: "/havan-puja", label: "हवन व पूजा" },
      { href: "/#mahavidya", label: "दस महाविद्या" },
      { href: "/katha", label: "कथा" },
      { href: "/gallery", label: "गैलरी" },
      { href: "/contact", label: "संपर्क" },
    ],
    services: [
      { href: "/havan-puja", label: "माँ बगलामुखी विशेष हवन" },
      { href: "/havan-puja", label: "मिर्ची हवन एवं सिद्ध यंत्र" },
      { href: "/havan-puja", label: "वास्तु पूजन एवं नक्शा समाधान" },
      { href: "/havan-puja", label: "जन्मपत्रिका एवं विवाह मिलान" },
      { href: "/katha", label: "संगीतमय श्रीमद्भागवत कथा" },
      { href: "/katha", label: "सुंदरकांड पाठ" },
    ],
    rights: "आचार्य वशिष्ठ संजयनिवास तिवारी जी। सर्वाधिकार सुरक्षित।",
    designBy: "Design by",
  },
  en: {
    tagline:
      "Over 25 years of dedicated Vedic puja, havan, anushthan, and devotional Katha services performed per shastric vidhi.",
    quickLinksTitle: "Quick Links",
    servicesTitle: "Major Services",
    contactTitle: "Contact & Locations",
    quickLinks: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/havan-puja", label: "Havan & Puja" },
      { href: "/#mahavidya", label: "Das Mahavidya" },
      { href: "/katha", label: "Katha" },
      { href: "/gallery", label: "Gallery" },
      { href: "/contact", label: "Contact" },
    ],
    services: [
      { href: "/havan-puja", label: "Maa Baglamukhi Special Havan" },
      { href: "/havan-puja", label: "Mirchi Havan & Siddh Yantra" },
      { href: "/havan-puja", label: "Vastu Pujan & Floor Planning" },
      { href: "/havan-puja", label: "Janampatrika & Matchmaking" },
      { href: "/katha", label: "Shrimad Bhagwat Katha" },
      { href: "/katha", label: "Sundarkand Paath" },
    ],
    rights: "Acharya Vashishth Sanjayniwas Tiwari Ji. All rights reserved.",
    designBy: "Design by",
  },
} as const;

/**
 * Premium Deep Forest & Antique Gold Footer (Server Component)
 * featuring verified locations, direct phone numbers, navigation,
 * and Prism Infotech Solution attribution.
 */
export function Footer({ lang }: FooterProps) {
  const copy = FOOTER_COPY[lang];
  const brand = BRAND_DISPLAY[lang];
  const sanstha = SANSTHA_INFO[lang];
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t-2 border-gold-bronze/70 bg-brand-deep text-on-dark"
    >
      {/* Subtle Background Lotus Watermarks */}
      <CornerLotusWatermark className="pointer-events-none absolute -bottom-4 -left-8 hidden h-40 w-60 text-gold/[0.06] sm:block" />
      <CornerLotusWatermark className="pointer-events-none absolute -bottom-4 -right-8 hidden h-40 w-60 text-gold/[0.06] sm:block" />

      {/* Main Footer Grid: Balanced 2-col layout on mobile, 4-col editorial row on desktop */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <div className="grid grid-cols-2 gap-x-5 gap-y-6 sm:gap-x-8 sm:gap-y-7 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          {/* Column 1: Brand & Sanstha Identity (full-width header block on mobile) */}
          <div className="col-span-2 border-b border-gold/15 pb-5 lg:col-span-4 lg:border-b-0 lg:pb-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 sm:gap-3"
              aria-label={brand.name}
            >
              <Image
                src={LOGO_GOLD_PATH}
                alt=""
                width={42}
                height={46}
                className="h-10 w-auto shrink-0 sm:h-11"
              />
              <span aria-hidden="true" className="h-8 w-px bg-gold/35 sm:h-9" />
              <span className="min-w-0">
                <span className="block font-heading text-[18px] font-bold leading-[1.38] text-on-dark sm:text-[20px]">
                  {brand.name}
                </span>
                <span
                  className={`block text-[10px] font-semibold leading-[1.4] text-gold-light sm:text-[10.5px] ${
                    lang === "en" ? "tracking-wider uppercase" : ""
                  }`}
                >
                  {brand.descriptor}
                </span>
              </span>
            </Link>

            <p className="mt-3 font-heading text-[14px] font-semibold text-gold-light sm:mt-4 sm:text-[14.5px]">
              {sanstha.name}
            </p>
            <p className="mt-1.5 max-w-[460px] text-[13.5px] leading-[1.7] text-on-dark/75 sm:mt-2 sm:max-w-[340px] sm:text-[14px]">
              {copy.tagline}
            </p>
          </div>

          {/* Column 2: Quick Navigation (left half on mobile) */}
          <div className="col-span-1 min-w-0 lg:col-span-2">
            <h3 className="font-heading text-[15.5px] font-bold text-gold-light sm:text-[16.5px]">
              {copy.quickLinksTitle}
            </h3>
            <span
              aria-hidden="true"
              className="mt-1.5 block h-px w-8 bg-gold/50 sm:mt-2 sm:w-10"
            />
            <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.5] sm:mt-4 sm:space-y-2.5 sm:text-[14px]">
              {copy.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block py-0.5 text-on-dark/80 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Major Services (right half on mobile) */}
          <div className="col-span-1 min-w-0 lg:col-span-3">
            <h3 className="font-heading text-[15.5px] font-bold text-gold-light sm:text-[16.5px]">
              {copy.servicesTitle}
            </h3>
            <span
              aria-hidden="true"
              className="mt-1.5 block h-px w-8 bg-gold/50 sm:mt-2 sm:w-10"
            />
            <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.5] sm:mt-4 sm:space-y-2.5 sm:text-[14px]">
              {copy.services.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="inline-block py-0.5 text-on-dark/80 transition-colors hover:text-gold-light"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Verified Contact & Locations (full-width compact row on mobile) */}
          <div className="col-span-2 border-t border-gold/15 pt-5 lg:col-span-3 lg:border-t-0 lg:pt-0">
            <h3 className="font-heading text-[15.5px] font-bold text-gold-light sm:text-[16.5px]">
              {copy.contactTitle}
            </h3>
            <span
              aria-hidden="true"
              className="mt-1.5 block h-px w-8 bg-gold/50 sm:mt-2 sm:w-10"
            />
            <ul className="mt-3 grid grid-cols-1 gap-x-5 gap-y-2.5 text-[13.5px] leading-[1.5] text-on-dark/85 sm:mt-4 sm:grid-cols-2 sm:text-[14px] lg:grid-cols-1 lg:gap-y-3">
              <li className="flex items-start gap-2.5 sm:col-span-2 lg:col-span-1">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                />
                <div className="flex flex-wrap gap-x-4 gap-y-1 tabular-nums lg:flex-col lg:gap-y-1">
                  <a
                    href={`tel:${CONTACT_NUMBERS.primaryTel}`}
                    className="font-semibold text-on-dark transition-colors hover:text-gold-light whitespace-nowrap"
                  >
                    {CONTACT_NUMBERS.primaryDisplay}
                  </a>
                  <a
                    href={`tel:${CONTACT_NUMBERS.secondaryTel}`}
                    className="font-semibold text-on-dark transition-colors hover:text-gold-light whitespace-nowrap"
                  >
                    {CONTACT_NUMBERS.secondaryDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                />
                <span>{sanstha.address}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <LotusEmblem className="mt-0.5 h-4 w-5 shrink-0 text-gold" />
                <span>{sanstha.siddhpeeth}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Prism Infotech Solution Attribution */}
      <div className="relative z-10 border-t border-gold/20 bg-[#0A1D17]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-1.5 px-4 py-3.5 text-center text-[12px] leading-relaxed text-on-dark/75 sm:flex-row sm:gap-4 sm:px-8 sm:py-4 sm:text-left sm:text-[12.5px] lg:px-12">
          <p>
            © {year} {copy.rights}
          </p>
          <p>
            {copy.designBy}{" "}
            <a
              href="https://prisminfotechsolution.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-light underline decoration-gold/45 underline-offset-4 transition-colors hover:text-gold"
            >
              Prism Infotech Solution
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
