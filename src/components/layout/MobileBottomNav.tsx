"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Flame, Home, Images, Phone, User } from "lucide-react";
import type { Lang } from "@/lib/i18n";

interface MobileBottomNavProps {
  lang: Lang;
}

const ITEMS = [
  { href: "/", labelHi: "होम", labelEn: "Home", icon: Home },
  { href: "/about", labelHi: "परिचय", labelEn: "About", icon: User },
  { href: "/havan-puja", labelHi: "हवन", labelEn: "Havan", icon: Flame },
  { href: "/katha", labelHi: "कथा", labelEn: "Katha", icon: BookOpen },
  { href: "/gallery", labelHi: "गैलरी", labelEn: "Gallery", icon: Images },
  { href: "/contact", labelHi: "संपर्क", labelEn: "Contact", icon: Phone },
] as const;

/**
 * Android Material-style fixed bottom navigation bar for mobile & tablet (< lg).
 * Includes all 6 primary routes: Home, About, Havan, Katha, Gallery, Contact.
 */
export function MobileBottomNav({ lang }: MobileBottomNavProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={lang === "hi" ? "मोबाइल नेविगेशन" : "Mobile navigation"}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-canvas/98 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(16,43,35,0.08)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid max-w-[560px] grid-cols-6 items-stretch">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/" ? pathname === "/" : pathname === item.href;
          const label = lang === "hi" ? item.labelHi : item.labelEn;

          return (
            <li key={item.href} className="flex">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className="flex min-h-[64px] w-full flex-col items-center justify-center gap-0.5 px-0.5 py-2 text-center transition-colors"
              >
                <span
                  className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors duration-200 ${
                    isActive
                      ? "bg-brand text-gold-light shadow-xs"
                      : "text-muted hover:bg-surface-alt hover:text-brand"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-[17px] w-[17px]" />
                </span>
                <span
                  className={`max-w-full whitespace-nowrap py-0.5 text-[9.5px] min-[360px]:text-[10px] min-[390px]:text-[10.5px] sm:text-[11px] leading-[1.45] ${
                    lang === "en" ? "tracking-tight" : ""
                  } ${
                    isActive ? "font-bold text-brand" : "font-medium text-muted"
                  }`}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
