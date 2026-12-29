import type { LucideIcon } from "lucide-react";
import type { Lang } from "@/lib/i18n";

export interface HeroPillar {
  icon: LucideIcon;
  hi: string;
  en: string;
}

export function HeroGoldArch({ gradientId }: { gradientId: string }) {
  return (
    <svg
      viewBox="0 0 1440 860"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="hidden lg:block pointer-events-none select-none absolute inset-0 w-full h-full z-10"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F8E3A3" stopOpacity="0.88" />
          <stop offset="48%" stopColor="#D4AF37" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#8B6F47" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path
        d="M 885,-20 C 720,175 660,415 705,860"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="2.5"
      />
      <path
        d="M 902,-20 C 742,180 682,420 726,860"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="1"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

export function HeroPillarsBar({
  items,
  lang,
}: {
  items: HeroPillar[];
  lang: Lang;
}) {
  return (
    <div className="relative z-20 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-7 pt-4 pb-4 sm:pb-6 animate-hero-5">
      <div className="relative rounded-2xl lg:rounded-full border border-[#D4AF37]/30 bg-[#1F0407]/72 backdrop-blur-md px-4 sm:px-8 py-3.5 sm:py-5 shadow-[0_14px_38px_rgba(0,0,0,0.38)] grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-0 md:divide-x md:divide-[#D4AF37]/25">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.en}
              className="flex items-center justify-start md:justify-center gap-3 md:px-6"
            >
              <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#D4AF37]/55 bg-[#2B0609]/80 text-[#E9C878] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span className="text-[14px] sm:text-[15px] font-medium text-[#FAF6ED]/92 leading-snug">
                {lang === "hi" ? item.hi : item.en}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function HeroIvoryWave() {
  return (
    <div
      className="relative z-20 w-full h-10 sm:h-14 lg:h-16 overflow-hidden -mt-1"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full block"
      >
        <path
          d="M0,26 C220,96 420,92 720,46 C990,4 1220,86 1440,34 L1440,96 L0,96 Z"
          fill="#FAF6ED"
        />
        <path
          d="M0,26 C220,96 420,92 720,46 C990,4 1220,86 1440,34"
          fill="none"
          stroke="#D4AF37"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
