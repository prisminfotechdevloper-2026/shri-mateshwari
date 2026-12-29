import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { BRAND_DISPLAY, LOGO_GOLD_PATH } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";
import LanguageToggle from "@/components/layout/LanguageToggle";
import {
  DesktopNavLinks,
  GlassHeaderShell,
  MobileNavDrawer,
} from "@/components/layout/HeaderNav";

export default function TopHeader({ lang }: { lang: Lang }) {
  const brand = BRAND_DISPLAY[lang];

  return (
    <GlassHeaderShell>
      {/* Left: Antique Gold Trishul + Hairline + Editable HTML Name */}
      <Link
        href="/"
        className="flex items-center gap-3 min-w-0 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9C878] rounded-full"
      >
        <Image
          src={LOGO_GOLD_PATH}
          alt={lang === "hi" ? "पंडित संजय तिवारी त्रिशूल चिह्न" : "Pandit Sanjay Tiwari Trishul emblem"}
          width={40}
          height={42}
          priority
          className="h-9 sm:h-10 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_2px_10px_rgba(212,175,55,0.28)]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block h-7 w-px bg-[#D4AF37]/35 shrink-0"
        />
        <div className="leading-tight min-w-0">
          <span className="font-heading block text-[17px] sm:text-[20px] font-semibold text-[#FAF6ED] tracking-[-0.01em] truncate">
            {brand.name}
          </span>
          <span
            className={`block text-[8px] sm:text-[9px] font-semibold text-[#E9C878]/90 truncate mt-0.5 ${
              lang === "en" ? "font-eyebrow" : "tracking-wider"
            }`}
          >
            {brand.descriptor}
          </span>
        </div>
      </Link>

      {/* Center: Links w/ Gold Active Pill & Services Dropdown */}
      <DesktopNavLinks lang={lang} />

      {/* Right: Language Switch + Gold Calendar CTA */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="hidden lg:flex items-center gap-2.5">
          <LanguageToggle lang={lang} />
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F3D992] via-[#E9C878] to-[#D4AF37] hover:brightness-105 text-[#1A1A1A] text-[13.5px] font-semibold px-5 py-2.5 shadow-[0_4px_18px_rgba(212,175,55,0.3)] transition-[transform,filter,box-shadow] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span>{brand.cta}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <MobileNavDrawer
          lang={lang}
          langToggle={<LanguageToggle lang={lang} />}
        />
      </div>
    </GlassHeaderShell>
  );
}
