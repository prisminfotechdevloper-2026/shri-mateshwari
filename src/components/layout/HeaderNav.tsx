"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Calendar, ChevronDown, Menu, X } from "lucide-react";
import { BRAND_DISPLAY, NAV_ITEMS } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";

const SERVICE_DROPDOWN = [
  { href: "/havan-puja#havan-tiers", hi: "हवन पैकेज (₹2450 से)", en: "Havan Packages (From ₹2450)" },
  { href: "/havan-puja#advisory", hi: "पूजा व कुंडली परामर्श", en: "Puja & Kundli" },
  { href: "/havan-puja#dosha", hi: "दोष निवारण व मंत्र", en: "Dosha & Mantras" },
  { href: "/havan-puja#vastu", hi: "वास्तु शास्त्र", en: "Vastu Shastra" },
  { href: "/havan-puja#faq", hi: "तैयारी व प्रश्न (FAQ)", en: "Preparation & FAQ" },
];

export function GlassHeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto relative max-w-[1280px] mx-auto rounded-full border transition-[color,background-color,border-color,box-shadow] duration-300 px-3 sm:px-5 h-[62px] sm:h-[68px] flex items-center justify-between gap-2 xl:gap-3 ${
          scrolled
            ? "bg-[#1F0407]/94 border-[#D4AF37]/45 backdrop-blur-xl shadow-[0_14px_38px_rgba(0,0,0,0.45)]"
            : "bg-[#230508]/72 border-[#D4AF37]/30 backdrop-blur-md shadow-[0_8px_28px_rgba(0,0,0,0.28)]"
        }`}
      >
        {children}
      </div>
    </header>
  );
}

export function DesktopNavLinks({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [dropdownOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label={lang === "hi" ? "मुख्य नेविगेशन" : "Primary Navigation"}
      className="hidden lg:flex items-center gap-1"
    >
      {NAV_ITEMS.map((item) => {
        const active = isActive(item.href);

        if (item.href === "/havan-puja") {
          return (
            <div
              key={item.href}
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((p) => !p)}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 px-2.5 xl:px-4 py-2 rounded-full text-[13px] xl:text-[13.5px] font-medium transition-[color,background-color,border-color,box-shadow] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878] ${
                  active
                    ? "bg-[#E9C878] text-[#1A1A1A] font-semibold shadow-sm"
                    : "text-[#FAF6ED]/90 hover:text-[#E9C878]"
                }`}
              >
                <span>{lang === "hi" ? item.labelHi : item.labelEn}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div role="menu" className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-52">
                  <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#1F0407]/96 backdrop-blur-xl p-2 shadow-2xl space-y-0.5">
                    {SERVICE_DROPDOWN.map((sub) => (
                      <Link
                        key={sub.href}
                        role="menuitem"
                        href={sub.href}
                        onClick={() => setDropdownOpen(false)}
                        className="block px-3.5 py-2 rounded-xl text-[13px] text-[#FAF6ED]/85 hover:bg-[#D4AF37]/15 hover:text-[#E9C878] transition-colors"
                      >
                        {lang === "hi" ? sub.hi : sub.en}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`px-2.5 xl:px-4 py-2 rounded-full text-[13px] xl:text-[13.5px] font-medium transition-[color,background-color,border-color,box-shadow] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878] ${
              active
                ? "bg-[#E9C878] text-[#1A1A1A] font-semibold shadow-sm"
                : "text-[#FAF6ED]/90 hover:text-[#E9C878]"
            }`}
          >
            {lang === "hi" ? item.labelHi : item.labelEn}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileNavDrawer({
  lang,
  langToggle,
}: {
  lang: Lang;
  langToggle: ReactNode;
}) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const brand = BRAND_DISPLAY[lang];

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenPath(open ? null : pathname)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="lg:hidden min-w-[44px] min-h-[44px] rounded-full border border-[#D4AF37]/35 bg-[#1A0305]/70 text-[#E9C878] flex items-center justify-center transition-colors hover:bg-[#D4AF37]/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {open && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden absolute left-0 right-0 top-[calc(100%+10px)] z-50 rounded-3xl border border-[#D4AF37]/35 bg-[#1F0407]/96 backdrop-blur-xl p-5 shadow-2xl space-y-4"
        >
          <div className="grid grid-cols-1 gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenPath(null)}
                  aria-current={active ? "page" : undefined}
                  className={`min-h-[44px] px-4 rounded-xl flex items-center justify-between text-[15px] font-medium transition-colors ${
                    active
                      ? "bg-[#E9C878] text-[#1A1A1A] font-semibold"
                      : "text-[#FAF6ED]/90 hover:bg-[#D4AF37]/12 hover:text-[#E9C878]"
                  }`}
                >
                  <span>{lang === "hi" ? item.labelHi : item.labelEn}</span>
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#D4AF37]/20 flex items-center justify-between gap-3">
            {langToggle}
            <Link
              href="/contact"
              onClick={() => setOpenPath(null)}
              className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F0D388] to-[#D4AF37] text-[#1A1A1A] text-[14px] font-semibold px-5 transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>{brand.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}
