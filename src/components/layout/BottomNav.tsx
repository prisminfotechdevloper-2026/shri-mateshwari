"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Flame, Home, Images, PhoneCall } from "lucide-react";
import type { Lang } from "@/lib/i18n";

const MOBILE_TABS = [
  { href: "/", hi: "होम", en: "Home", icon: Home },
  { href: "/havan-puja", hi: "हवन/पूजा", en: "Havan", icon: Flame },
  { href: "/katha", hi: "कथा", en: "Katha", icon: BookOpen },
  { href: "/gallery", hi: "गैलरी", en: "Gallery", icon: Images },
  { href: "/contact", hi: "संपर्क", en: "Contact", icon: PhoneCall },
];

export default function BottomNav({ lang }: { lang: Lang }) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label={lang === "hi" ? "मोबाइल नेविगेशन" : "Mobile Navigation"}
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-[#D4AF37]/30 bg-[#1F0407]/96 backdrop-blur-xl shadow-[0_-8px_28px_rgba(0,0,0,0.38)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-[66px]">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E9C878] ${
                active
                  ? "text-[#E9C878]"
                  : "text-[#FAF6ED]/72 hover:text-[#FAF6ED]"
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 h-[2.5px] w-8 rounded-b-full bg-gradient-to-r from-[#D4AF37] via-[#F3D992] to-[#D4AF37]"
                />
              )}
              <span
                className={`flex items-center justify-center w-9 h-7 rounded-full transition-colors ${
                  active ? "bg-[#D4AF37]/18" : ""
                }`}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.2 : 1.8} />
              </span>
              <span className="leading-[1.35] py-0.5 whitespace-nowrap">
                {lang === "hi" ? tab.hi : tab.en}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
