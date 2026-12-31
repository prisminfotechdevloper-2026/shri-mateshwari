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

      {/* Main 4-Column Footer Grid */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand & Sanstha Identity */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label={brand.name}
            >
              <Image
                src={LOGO_GOLD_PATH}
                alt=""
                width={42}
                height={46}
                className="h-11 w-auto shrink-0"
              />
              <span aria-hidden="true" className="h-9 w-px bg-gold/35" />
              <span>
                <span className="block font-heading text-[20px] font-bold leading-tight text-on-dark">
                  {brand.name}
                </span>
                <span className="block text-[10.5px] font-semibold tracking-wider text-gold-light uppercase">
                  {brand.descriptor}
                </span>
              </span>
            </Link>

            <p className="mt-4 font-heading text-[14.5px] font-semibold text-gold-light">
              {sanstha.name}
            </p>
            <p className="mt-2 max-w-[340px] text-[14px] leading-[1.7] text-on-dark/75">
              {copy.tagline}
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-[16.5px] font-bold text-gold-light">
              {copy.quickLinksTitle}
            </h3>
            <span
              aria-hidden="true"
              className="mt-2 block h-px w-10 bg-gold/50"
            />
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {copy.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-on-dark/80 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Major Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[16.5px] font-bold text-gold-light">
              {copy.servicesTitle}
            </h3>
            <span
              aria-hidden="true"
              className="mt-2 block h-px w-10 bg-gold/50"
            />
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {copy.services.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="text-on-dark/80 transition-colors hover:text-gold-light"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Verified Contact & Locations */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[16.5px] font-bold text-gold-light">
              {copy.contactTitle}
            </h3>
            <span
              aria-hidden="true"
              className="mt-2 block h-px w-10 bg-gold/50"
            />
            <ul className="mt-4 space-y-3 text-[14px] text-on-dark/85">
              <li className="flex items-start gap-2.5">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                />
                <div className="flex flex-col gap-1 tabular-nums">
                  <a
                    href={`tel:${CONTACT_NUMBERS.primaryTel}`}
                    className="font-semibold text-on-dark transition-colors hover:text-gold-light"
                  >
                    {CONTACT_NUMBERS.primaryDisplay}
                  </a>
                  <a
                    href={`tel:${CONTACT_NUMBERS.secondaryTel}`}
                    className="font-semibold text-on-dark transition-colors hover:text-gold-light"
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
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-5 py-4 text-center text-[12.5px] text-on-dark/75 sm:flex-row sm:px-8 sm:text-left lg:px-12">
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
