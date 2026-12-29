"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BRAND_DISPLAY, LOGO_PATH } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";

interface SitePreloaderProps {
  lang: Lang;
}

const MIN_VISIBLE_MS = 950;
const MAX_WAIT_MS = 2800;
const FADE_OUT_MS = 520;

export default function SitePreloader({ lang }: SitePreloaderProps) {
  const brand = BRAND_DISPLAY[lang];
  const [phase, setPhase] = useState<"visible" | "fading" | "hidden">("visible");
  const [progress, setProgress] = useState(14);
  const [ready, setReady] = useState(false);

  // Step 1: track eager page images and set ready once complete (or after hard timeout)
  useEffect(() => {
    if (ready) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const images = Array.from(document.querySelectorAll("img")).filter(
      (img) => img.dataset.preloader !== "ignore" && img.loading !== "lazy"
    );
    const total = images.length;
    let loadedCount = 0;

    const handleDone = () => {
      loadedCount += 1;
      const ratio = total > 0 ? loadedCount / total : 1;
      setProgress((prev) => {
        const next = Math.min(98, Math.round(18 + ratio * 80));
        return next > prev ? next : prev;
      });
      if (loadedCount >= total) {
        setProgress(100);
        setReady(true);
      }
    };

    const attached: HTMLImageElement[] = [];
    for (const img of images) {
      if (img.complete) {
        loadedCount += 1;
      } else {
        img.addEventListener("load", handleDone, { once: true });
        img.addEventListener("error", handleDone, { once: true });
        attached.push(img);
      }
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const minWait = prefersReduced ? 180 : MIN_VISIBLE_MS;
    const maxWait = prefersReduced ? 900 : MAX_WAIT_MS;

    const minTimer = window.setTimeout(() => {
      if (total === 0 || loadedCount >= total || document.readyState === "complete") {
        setProgress(100);
        setReady(true);
      }
    }, minWait);

    const maxTimer = window.setTimeout(() => {
      setProgress(100);
      setReady(true);
    }, maxWait);

    const onWindowLoad = () => {
      setProgress(100);
      setReady(true);
    };
    window.addEventListener("load", onWindowLoad, { once: true });

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      window.removeEventListener("load", onWindowLoad);
      for (const img of attached) {
        img.removeEventListener("load", handleDone);
        img.removeEventListener("error", handleDone);
      }
    };
  }, [ready]);

  // Step 2: fade out smoothly once ready (after brief display floor)
  useEffect(() => {
    if (!ready || phase !== "visible") return;
    const fadeTimer = setTimeout(() => setPhase("fading"), 120);
    return () => clearTimeout(fadeTimer);
  }, [ready, phase]);

  // Step 3: unmount overlay cleanly after CSS fade completes
  useEffect(() => {
    if (phase !== "fading") return;
    const hideTimer = setTimeout(() => setPhase("hidden"), FADE_OUT_MS);
    return () => clearTimeout(hideTimer);
  }, [phase]);

  if (phase === "hidden") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={lang === "hi" ? "वेबसाइट लोड हो रही है" : "Loading website"}
      className={`fixed inset-0 z-[9998] flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#FFFFFF_0%,#FAF6ED_58%,#F2E8D5_100%)] text-[#44403C] transition-opacity duration-500 ease-out ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute flex items-center justify-center"
      >
        <svg
          viewBox="0 0 320 320"
          className="h-[280px] w-[280px] sm:h-[360px] sm:w-[360px] opacity-[0.26] animate-mandala-slow"
          fill="none"
        >
          <circle cx="160" cy="160" r="146" stroke="#8B6F47" strokeWidth="0.9" strokeDasharray="6 8" />
          <circle cx="160" cy="160" r="122" stroke="#D4AF37" strokeWidth="0.7" />
          <circle cx="160" cy="160" r="96" stroke="#8B6F47" strokeWidth="0.8" strokeDasharray="2 6" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="160"
              y1="14"
              x2="160"
              y2="34"
              stroke="#8B6F47"
              strokeWidth="1"
              transform={`rotate(${i * 30} 160 160)`}
            />
          ))}
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#D4AF37]/16 blur-3xl animate-gold-pulse"
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center px-6 text-center">
        <div className="relative mb-5 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
          <Image
            src={LOGO_PATH}
            alt=""
            width={112}
            height={112}
            priority
            data-preloader="ignore"
            className="h-full w-full object-contain drop-shadow-[0_6px_18px_rgba(90,14,23,0.16)] animate-gold-pulse"
          />
        </div>

        <p className="font-eyebrow text-[10px] font-semibold tracking-[0.26em] text-[#8B6F47] sm:text-[11px]">
          {brand.descriptor}
        </p>

        <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#5A0E17] sm:text-[32px]">
          {brand.name}
        </h2>

        <div className="mt-7 w-full max-w-[220px]">
          <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-[#8B6F47]/18">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#5A0E17] via-[#D4AF37] to-[#E9C878] transition-[width] duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-[12px] text-[#756B60]">
            <span>
              {lang === "hi"
                ? "पावन पृष्ठ तैयार हो रहा है…"
                : "Preparing sacred experience…"}
            </span>
            <span className="font-ui font-semibold tabular-nums text-[#5A0E17]">
              {progress}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
