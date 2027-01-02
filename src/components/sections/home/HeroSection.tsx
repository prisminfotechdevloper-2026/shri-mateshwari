import Link from "next/link";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { CONTACT_NUMBERS, HERO_SLIDES } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { HeroBackgroundSlider } from "@/components/sections/home/HeroBackgroundSlider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface HeroSectionProps {
  lang: Lang;
}

const HERO_COPY = {
  hi: {
    location: "माँ बगलामुखी धाम, नलखेड़ा",
    titleLine1: "आस्था और वैदिक",
    titleLine2: "परंपरा का संगम",
    nameLine1: "पंडित संजयनिवास",
    nameLine2: "तिवारी जी",
    subtitle: "माँ बगलामुखी हवन, वैदिक पूजा एवं अनुष्ठान।",
    primaryCta: "पूजा बुक करें",
    exploreLink: "हवन सेवाएं देखें",
    scrollLabel: "नीचे स्क्रॉल करें",
    whatsappMsg:
      "नमस्ते पंडित संजयनिवास तिवारी जी, मुझे माँ बगलामुखी हवन व पूजा बुकिंग की जानकारी चाहिए।",
  },
  en: {
    location: "Maa Baglamukhi Dham, Nalkheda",
    titleLine1: "Sacred Faith &",
    titleLine2: "Vedic Tradition",
    nameLine1: "Pandit Sanjaynivas",
    nameLine2: "Tiwari Ji",
    subtitle: "Maa Baglamukhi Havan, Vedic Puja & Anushthan.",
    primaryCta: "Book Puja",
    exploreLink: "Explore Havan Services",
    scrollLabel: "Scroll down",
    whatsappMsg:
      "Namaste Pandit Sanjayniwas Tiwari Ji, I would like to inquire about booking Maa Baglamukhi Havan and Puja.",
  },
} as const;

/**
 * Hero Section with auto-sliding dual daylight Havan backdrops:
 * - Mobile: Full-bleed daylight Havan backdrop feathered cleanly at upper-left behind stacked copy & CTAs
 * - Desktop: Seamless left Warm Ivory editorial column fading smoothly into right-aligned Havan slides
 */
export function HeroSection({ lang }: HeroSectionProps) {
  const copy = HERO_COPY[lang];
  const whatsappHref = buildWhatsAppUrl(
    CONTACT_NUMBERS.whatsappDigits,
    copy.whatsappMsg
  );

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[450px] min-[400px]:min-h-[490px] sm:min-h-[540px] lg:min-h-[590px] xl:min-h-[630px] items-start lg:items-center overflow-hidden border-b border-line bg-canvas"
    >
      {/* Auto-sliding Dual Daylight Havan Backdrops */}
      <HeroBackgroundSlider slides={HERO_SLIDES} lang={lang} />

      {/* Desktop Subtle Bottom-Left Cream/Gold Flourish Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 96"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 z-10 hidden w-[460px] max-w-[60vw] lg:block"
      >
        <path
          d="M0 78C110 18 230 92 385 52C468 30 538 38 600 72V96H0V78Z"
          fill="#F3ECD9"
          fillOpacity="0.85"
        />
        <path
          d="M0 58C125 6 245 86 410 42C488 21 548 28 600 56"
          stroke="#B68A27"
          strokeOpacity="0.22"
          strokeWidth="1.25"
        />
      </svg>

      {/* Editorial Copy & Action Controls */}
      <div className="relative z-20 mx-auto w-full max-w-[1280px] px-4 pt-5 pb-32 min-[400px]:px-5 min-[400px]:pt-6 sm:px-8 sm:pt-10 lg:px-10 lg:py-16 xl:px-14">
        <div className="max-w-[198px] min-[390px]:max-w-[214px] min-[420px]:max-w-[232px] sm:max-w-[340px] lg:max-w-[430px] xl:max-w-[520px]">
          {/* Location Eyebrow */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 [text-shadow:0_1px_3px_rgba(255,255,255,0.92)] lg:[text-shadow:none]">
            <MapPin
              aria-hidden="true"
              className="h-3.5 w-3.5 sm:h-[17px] sm:w-[17px] shrink-0 text-gold-ink"
            />
            <span
              className={`text-[11px] min-[390px]:text-[11.5px] min-[420px]:text-[12.5px] sm:text-[14px] lg:text-[14.5px] font-semibold lg:font-medium leading-[1.4] text-ink lg:text-gold-ink ${
                lang === "en" ? "tracking-wide" : ""
              }`}
            >
              {copy.location}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px w-20 bg-gradient-to-r from-gold-bronze/65 to-transparent lg:block xl:w-24"
            />
          </div>

          {/* Primary Display Heading */}
          <h1
            id="hero-heading"
            className={`mt-2.5 sm:mt-4 lg:mt-5 font-heading text-[24px] min-[390px]:text-[26px] min-[420px]:text-[29px] sm:text-[40px] lg:text-[52px] xl:text-[56px] font-bold text-brand [text-shadow:0_1px_4px_rgba(255,255,255,0.95)] lg:[text-shadow:none] ${
              lang === "hi"
                ? "leading-[1.36]"
                : "leading-[1.16] tracking-tight"
            }`}
          >
            {copy.titleLine1}
            <br />
            {copy.titleLine2}
          </h1>

          {/* Pandit Ji Name — stacked neatly on mobile to keep right portrait completely clear */}
          <p className="mt-2 sm:mt-3 font-heading text-[16.5px] min-[390px]:text-[18px] min-[420px]:text-[19.5px] sm:text-[24px] lg:text-[28px] font-semibold leading-[1.42] text-ink [text-shadow:0_1px_3px_rgba(255,255,255,0.92)] lg:[text-shadow:none]">
            {copy.nameLine1}
            <br className="sm:hidden" />{" "}
            <span>{copy.nameLine2}</span>
          </p>

          {/* Desktop Divider & Concise Subtitle */}
          <div
            aria-hidden="true"
            className="mt-3 mb-4 hidden h-[1.5px] w-16 bg-gold-bronze/70 lg:block"
          />
          <p className="hidden max-w-[440px] text-[17px] leading-relaxed text-muted lg:block">
            {copy.subtitle}
          </p>

          {/* Dual CTAs: Stacked on narrow mobile like mockup, horizontal on desktop */}
          <div className="mt-4 sm:mt-6 lg:mt-7 flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3.5">
            <Link
              href="/contact#booking"
              className="inline-flex min-h-11 lg:min-h-12 items-center justify-center gap-2 lg:gap-2.5 rounded-xl bg-brand px-5 py-2.5 lg:px-6 lg:py-3 text-[14.5px] lg:text-[15px] font-semibold text-on-primary shadow-sm transition-colors hover:bg-brand-hover whitespace-nowrap"
            >
              <span>{copy.primaryCta}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 lg:min-h-12 items-center justify-center gap-2 rounded-xl border border-brand/45 bg-canvas/85 backdrop-blur-[2px] px-5 py-2.5 lg:bg-surface lg:py-3 text-[14.5px] lg:text-[15px] font-semibold text-brand transition-colors hover:border-brand/70 hover:bg-surface-alt whitespace-nowrap"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-positive" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Desktop Tertiary Link */}
          <div className="mt-6 hidden lg:block">
            <Link
              href="/#havan-puja"
              className="group inline-flex items-center gap-2 py-1 text-[14.5px] font-semibold text-brand transition-colors hover:text-gold-ink"
            >
              <span>{copy.exploreLink}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Scroll Indicator Badge (bottom-right) */}
      <a
        href="#about"
        aria-label={copy.scrollLabel}
        className="absolute bottom-3.5 right-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/85 text-on-dark shadow-md transition-transform hover:scale-105 lg:hidden"
      >
        <ArrowDown aria-hidden="true" className="h-4 w-4" />
      </a>
    </section>
  );
}
