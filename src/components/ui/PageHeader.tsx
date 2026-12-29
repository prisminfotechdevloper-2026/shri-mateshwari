import type { ReactNode } from "react";
import MandalaWatermark from "@/components/ui/MandalaWatermark";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#2B0609] via-[#1A0406] to-[#1A1A1A] text-[#FAF6ED]">
      <MandalaWatermark
        className="pointer-events-none select-none absolute -left-24 -bottom-24 w-[320px] h-[320px] opacity-[0.07] animate-mandala-slow"
        stroke="#D4AF37"
      />
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 pt-24 sm:pt-28 pb-7 sm:pb-9 space-y-4">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#2B0609]/60 px-4 py-1.5 animate-hero-1">
          <span className="text-[#D4AF37] text-[10px]">◆</span>
          <p className="font-eyebrow text-[10.5px] font-semibold text-[#E9C878]">
            {eyebrow}
          </p>
          <span className="text-[#D4AF37] text-[10px]">◆</span>
        </div>

        <h1 className="font-heading text-[38px] sm:text-[50px] lg:text-[58px] font-semibold leading-[1.08] tracking-[-0.015em] text-[#FAF6ED] max-w-3xl animate-hero-2">
          {title}
        </h1>
        <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[#FAF6ED]/80 max-w-2xl animate-hero-3">
          {subtitle}
        </p>
        {children && <div className="pt-2 animate-hero-4">{children}</div>}
      </div>

      {/* Subtle Ivory Wave Transition */}
      <div className="relative w-full h-7 sm:h-10 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full block"
        >
          <path
            d="M0,40 C320,88 680,0 1060,44 C1240,64 1360,48 1440,34 L1440,72 L0,72 Z"
            fill="#FAF6ED"
          />
        </svg>
      </div>
    </section>
  );
}
