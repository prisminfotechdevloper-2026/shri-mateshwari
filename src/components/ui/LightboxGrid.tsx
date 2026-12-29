"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";
import type { Lang } from "@/lib/i18n";

interface LightboxGridProps {
  items: GalleryItem[];
  lang: Lang;
  columns?: "3" | "4";
  showNotes?: boolean;
}

interface LightboxDialogProps {
  items: GalleryItem[];
  index: number;
  lang: Lang;
  brokenIds: Record<string, boolean>;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

function LightboxDialog({
  items,
  index,
  lang,
  brokenIds,
  onClose,
  onChangeIndex,
}: LightboxDialogProps) {
  const activeItem = items[index];
  const title = lang === "hi" ? activeItem.titleHi : activeItem.titleEn;
  const note = lang === "hi" ? activeItem.noteHi : activeItem.noteEn;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && items.length > 1) {
        onChangeIndex((index - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight" && items.length > 1) {
        onChangeIndex((index + 1) % items.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [index, items.length, onChangeIndex, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <dialog
      open
      aria-modal="true"
      aria-label={title}
      onCancel={onClose}
      className="fixed inset-0 z-[9999] m-0 h-full w-full max-h-none max-w-none bg-[#120607]/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden border-0"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={lang === "hi" ? "प्रीव्यू बंद करें" : "Close image preview"}
        className="absolute inset-0 h-full w-full cursor-default bg-transparent border-0"
      />
      <div
        className="relative z-10 w-full max-w-[min(960px,94vw)] max-h-[92dvh] flex flex-col rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/40 p-3 sm:p-5 shadow-[0_28px_80px_rgba(0,0,0,0.65)] gap-3"
      >
        <div className="flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0 space-y-0.5">
            <h3 className="font-heading text-[18px] sm:text-[22px] font-semibold text-[#FAF6ED] leading-snug truncate">
              {title}
            </h3>
            {note && (
              <p className="text-[13px] text-[#FAF6ED]/72 line-clamp-2">
                {note}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {items.length > 1 && (
              <span className="text-[12px] font-medium text-[#E9C878] tabular-nums px-2">
                {index + 1} / {items.length}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === "hi" ? "बंद करें" : "Close preview"}
              className="w-10 h-10 rounded-full border border-[#D4AF37]/45 bg-[#2B0609]/80 text-[#FAF6ED] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 min-h-[260px] max-h-[72dvh] w-full rounded-xl overflow-hidden bg-black/60 flex items-center justify-center p-2">
          <Image
            src={brokenIds[activeItem.id] ? activeItem.fallback : activeItem.src}
            alt={title}
            width={1200}
            height={900}
            className="max-h-[68dvh] max-w-full w-auto h-auto object-contain rounded-lg select-none"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((index - 1 + items.length) % items.length)
                }
                aria-label={lang === "hi" ? "पिछला चित्र" : "Previous image"}
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1A1A1A]/85 text-[#FAF6ED] border border-[#D4AF37]/50 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((index + 1) % items.length)}
                aria-label={lang === "hi" ? "अगला चित्र" : "Next image"}
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1A1A1A]/85 text-[#FAF6ED] border border-[#D4AF37]/50 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>,
    document.body
  );
}

export default function LightboxGrid({
  items,
  lang,
  columns = "3",
  showNotes = true,
}: LightboxGridProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const gridCols =
    columns === "4"
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5";

  return (
    <>
      <div className={`grid ${gridCols}`}>
        {items.map((item, idx) => {
          const imgSrc = brokenIds[item.id] ? item.fallback : item.src;
          const title = lang === "hi" ? item.titleHi : item.titleEn;
          const note = lang === "hi" ? item.noteHi : item.noteEn;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group rounded-[18px] overflow-hidden border border-[#8B6F47]/20 bg-[#FFFFFF] text-left transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-md flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17]"
            >
              <div className="relative w-full aspect-[4/3] bg-[#1A1A1A] overflow-hidden">
                <Image
                  src={imgSrc}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  onError={() =>
                    setBrokenIds((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className="object-cover scale-110 blur-md opacity-35"
                />
                <Image
                  src={imgSrc}
                  alt={title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  onError={() =>
                    setBrokenIds((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className="relative z-10 object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-4 space-y-1 flex-1">
                <h3 className="font-heading text-[18px] font-semibold text-[#5A0E17] leading-snug">
                  {title}
                </h3>
                {showNotes && note && (
                  <p className="text-[13px] text-[#756B60] leading-relaxed">
                    {note}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {lightboxIdx !== null && items[lightboxIdx] && (
        <LightboxDialog
          items={items}
          index={lightboxIdx}
          lang={lang}
          brokenIds={brokenIds}
          onClose={() => setLightboxIdx(null)}
          onChangeIndex={setLightboxIdx}
        />
      )}
    </>
  );
}
