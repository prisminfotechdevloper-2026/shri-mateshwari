"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, ChevronDown } from "lucide-react";
import {
  BRAND_DISPLAY,
  HAVAN_SUBMENU_ITEMS,
  LOGO_GOLD_PATH,
  NAV_ITEMS,
} from "@/lib/constants";
import type { Lang } from "@/lib/i18n";
import { LanguageToggle } from "@/components/layout/LanguageToggle";

interface NavbarProps {
  lang: Lang;
}

/**
 * Sticky editorial top bar in Sacred Forest & Warm Ivory.
 * Desktop: full horizontal navigation + dropdown + Book Puja CTA.
 * Mobile (< lg): compact logo + title + language toggle (paired with MobileBottomNav).
 */
export function Navbar({ lang }: NavbarProps) {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const brand = BRAND_DISPLAY[lang];

  useEffect(() => {
    if (!dropdownOpen) return;

    function handleOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [dropdownOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[68px] lg:min-h-[80px] max-w-[1280px] items-center justify-between gap-2 sm:gap-3 px-3 sm:px-6 lg:px-12 py-2">
        {/* Left: Gold Trishul + Hairline + Brand Typography */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 sm:gap-3 rounded-lg py-0.5"
          aria-label={brand.name}
        >
          <Image
            src={LOGO_GOLD_PATH}
            alt=""
            width={40}
            height={44}
            priority
            className="h-9 w-auto sm:h-10 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <span aria-hidden="true" className="h-8 w-px bg-line shrink-0" />
          <span className="min-w-0">
            <span
              className={`block font-heading text-[13.5px] min-[390px]:text-[15px] min-[430px]:text-[16px] sm:text-[19px] lg:text-[21px] font-bold text-brand leading-[1.35] ${
                lang === "en" ? "tracking-tight" : ""
              }`}
            >
              {brand.name}
            </span>
            <span
              className={`block text-[10px] sm:text-[11px] font-medium text-muted leading-[1.4] ${
                lang === "en" ? "tracking-wide" : ""
              }`}
            >
              {brand.descriptor}
            </span>
          </span>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label={lang === "hi" ? "मुख्य नेविगेशन" : "Primary navigation"}
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const label = lang === "hi" ? item.labelHi : item.labelEn;
            const isActive =
              item.href === "/" ? pathname === "/" : pathname === item.href;

            if (item.hasDropdown) {
              return (
                <div key={item.href} ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className={`relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-[14.5px] leading-[1.4] transition-colors ${
                      isActive
                        ? "font-semibold text-brand"
                        : "font-medium text-ink hover:text-brand"
                    }`}
                  >
                    <span>{label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        dropdownOpen
                          ? "rotate-180 text-brand"
                          : isActive
                            ? "text-brand"
                            : "text-muted"
                      }`}
                    />
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-gold-bronze"
                      />
                    )}
                  </button>

                  {dropdownOpen && (
                    <div
                      role="menu"
                      className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-line bg-surface p-1.5 shadow-soft"
                    >
                      {HAVAN_SUBMENU_ITEMS.map((sub) => (
                        <Link
                          key={sub.labelEn}
                          href={sub.href}
                          role="menuitem"
                          onClick={() => setDropdownOpen(false)}
                          className="block rounded-lg px-3.5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:bg-surface-alt hover:text-brand"
                        >
                          {lang === "hi" ? sub.labelHi : sub.labelEn}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative whitespace-nowrap py-2 text-[14.5px] leading-[1.4] transition-colors ${
                  isActive
                    ? "font-semibold text-brand"
                    : "font-medium text-ink hover:text-brand"
                }`}
              >
                {label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-gold-bronze"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Language Toggle + Desktop Primary Book Puja CTA */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <span
            aria-hidden="true"
            className="hidden lg:block h-5 w-px bg-line"
          />

          <LanguageToggle lang={lang} />

          <Link
            href="/contact#booking"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-[14px] font-semibold text-on-primary shadow-sm transition-colors hover:bg-brand-hover whitespace-nowrap"
          >
            <Calendar aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>{brand.cta}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
