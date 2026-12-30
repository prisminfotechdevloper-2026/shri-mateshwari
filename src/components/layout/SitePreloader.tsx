"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BRAND_DISPLAY, LOGO_PATH } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";

interface SitePreloaderProps {
  lang: Lang;
}

const SESSION_KEY = "site_preloaded_v1";
const FIRST_VISIT_MS = 950;
const FADE_OUT_MS = 320;

export default function SitePreloader({ lang }: SitePreloaderProps) {
  const brand = BRAND_DISPLAY[lang];
  const [phase, setPhase] = useState<"visible" | "fading" | "hidden">("visible");

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        const instant = window.setTimeout(() => setPhase("hidden"), 0);
        return () => clearTimeout(instant);
      }
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors in private mode
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const displayMs = prefersReduced ? 150 : FIRST_VISIT_MS;

    const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
    }, displayMs);

    const hideTimer = window.setTimeout(() => {
      setPhase("hidden");
    }, displayMs + FADE_OUT_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={lang === "hi" ? "वेबसाइट लोड हो रही है" : "Loading website"}
      className={`fixed inset-0 z-[9998] flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#FFFFFF_0%,#FAF6ED_58%,#F2E8D5_100%)] text-[#44403C] transition-opacity duration-300 ease-out ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative z-10 flex w-full max-w-xs flex-col items-center px-6 text-center">
        <div className="relative mb-4 flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
          <Image
            src={LOGO_PATH}
            alt=""
            width={96}
            height={96}
            priority
            className="h-full w-full object-contain animate-gold-pulse"
          />
        </div>

        <p className="font-eyebrow text-[10px] font-semibold tracking-[0.24em] text-[#8B6F47]">
          {brand.descriptor}
        </p>

        <h2 className="font-heading mt-1.5 text-xl font-semibold tracking-tight text-[#5A0E17] sm:text-2xl">
          {brand.name}
        </h2>

        <div className="mt-5 h-[2.5px] w-36 overflow-hidden rounded-full bg-[#8B6F47]/20">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#5A0E17] via-[#D4AF37] to-[#E9C878] animate-loader-shimmer" />
        </div>
      </div>
    </div>
  );
}
