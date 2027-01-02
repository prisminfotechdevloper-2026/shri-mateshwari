"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryPhotoItem, GalleryVideoItem } from "@/lib/gallery-data";
import type { Lang } from "@/lib/i18n";

interface PhotoLightboxProps {
  lang: Lang;
  photo: GalleryPhotoItem;
  index: number;
  total: number;
  categoryLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

/**
 * Full-viewport (100dvh x 100vw) photo lightbox with touch swipe,
 * floating prev/next controls, and zero-crop object-contain stage.
 */
export function PhotoLightbox({
  lang,
  photo,
  index,
  total,
  categoryLabel,
  closeLabel,
  prevLabel,
  nextLabel,
  onClose,
  onPrev,
  onNext,
}: PhotoLightboxProps) {
  const touchStartXRef = useRef<number | null>(null);
  const title = lang === "hi" ? photo.titleHi : photo.titleEn;
  const note = lang === "hi" ? photo.noteHi : photo.noteEn;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const startX = touchStartXRef.current;
        const endX = e.changedTouches[0]?.clientX ?? null;
        touchStartXRef.current = null;
        if (startX === null || endX === null) return;
        const delta = endX - startX;
        if (Math.abs(delta) > 48) {
          if (delta > 0) onPrev();
          else onNext();
        }
      }}
      className="fixed inset-0 z-[100] flex h-[100dvh] w-screen flex-col bg-[#040B09]"
    >
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-b border-gold/20 bg-[#081712]/90 px-4 py-3 backdrop-blur-sm sm:px-6">
        <div className="min-w-0">
          <p className="break-words font-heading text-[15.5px] font-bold leading-[1.38] text-on-dark sm:text-[18px]">
            {title}
          </p>
          <p className="mt-0.5 text-[11.5px] font-medium leading-[1.45] tabular-nums text-gold-light sm:text-[12px]">
            {categoryLabel} • {index + 1} / {total}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-brand/80 text-on-dark transition-colors hover:border-gold hover:bg-brand"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      <div
        onClick={onClose}
        className="relative min-h-0 flex-1 w-full bg-[#040B09]"
      >
        <Image
          src={photo.src}
          alt={title}
          fill
          sizes="100vw"
          priority
          quality={85}
          onClick={(e) => e.stopPropagation()}
          className="h-full w-full object-contain"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label={prevLabel}
              className="absolute left-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/45 bg-[#081712]/75 text-gold-light backdrop-blur-xs transition-colors hover:border-gold hover:bg-brand sm:left-4 sm:h-12 sm:w-12"
            >
              <ChevronLeft aria-hidden="true" className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label={nextLabel}
              className="absolute right-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/45 bg-[#081712]/75 text-gold-light backdrop-blur-xs transition-colors hover:border-gold hover:bg-brand sm:right-4 sm:h-12 sm:w-12"
            >
              <ChevronRight aria-hidden="true" className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <div className="relative z-10 shrink-0 border-t border-gold/20 bg-[#081712]/90 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:px-6 sm:py-3">
        <p className="text-center text-[13px] leading-relaxed text-on-dark/90 sm:text-left sm:text-[14.5px]">
          {note}
        </p>
      </div>
    </div>
  );
}

interface VideoTheaterModalProps {
  lang: Lang;
  video: GalleryVideoItem;
  closeLabel: string;
  onClose: () => void;
}

/**
 * Full-viewport (100dvh x 100vw) video theater modal with instant buffering
 * and uncropped object-contain playback.
 */
export function VideoTheaterModal({
  lang,
  video,
  closeLabel,
  onClose,
}: VideoTheaterModalProps) {
  const title = lang === "hi" ? video.titleHi : video.titleEn;
  const tag = lang === "hi" ? video.tagHi : video.tagEn;
  const note = lang === "hi" ? video.noteHi : video.noteEn;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] flex h-[100dvh] w-screen flex-col bg-[#040B09]"
    >
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-b border-gold/20 bg-[#081712]/90 px-4 py-3 backdrop-blur-sm sm:px-6">
        <div className="min-w-0">
          <p className="break-words font-heading text-[15.5px] font-bold leading-[1.38] text-on-dark sm:text-[18px]">
            {title}
          </p>
          <p className="mt-0.5 text-[11.5px] font-medium leading-[1.45] text-gold-light sm:text-[12px]">
            {tag} • <span className="tabular-nums">{video.duration}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-brand/80 text-on-dark transition-colors hover:border-gold hover:bg-brand"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      <div
        onClick={onClose}
        className="relative flex min-h-0 flex-1 w-full items-center justify-center bg-[#040B09]"
      >
        <video
          src={video.src}
          controls
          autoPlay
          playsInline
          preload="auto"
          onClick={(e) => e.stopPropagation()}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="relative z-10 shrink-0 border-t border-gold/20 bg-[#081712]/90 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:px-6 sm:py-3">
        <p className="text-center text-[13px] leading-relaxed text-on-dark/90 sm:text-left sm:text-[14.5px]">
          {note}
        </p>
      </div>
    </div>
  );
}
