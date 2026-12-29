"use client";

import { useMemo, useState } from "react";
import { Film, Images } from "lucide-react";
import {
  galleryCategoryTabs,
  galleryItems,
  galleryVideos,
  type GalleryCategory,
} from "@/data/gallery";
import LightboxGrid from "@/components/ui/LightboxGrid";
import VideoShowcase from "@/components/sections/gallery/VideoShowcase";
import type { Lang } from "@/lib/i18n";

type MediaView = "all" | "photos" | "videos";

export default function GalleryFilterGrid({ lang }: { lang: Lang }) {
  const [view, setView] = useState<MediaView>("all");
  const [activeCat, setActiveCat] = useState<GalleryCategory>("all");

  const visibleItems = useMemo(() => {
    if (activeCat === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === activeCat);
  }, [activeCat]);

  const showPhotos = view === "all" || view === "photos";
  const showVideos = view === "all" || view === "videos";

  const mediaTabs: { id: MediaView; hi: string; en: string; count: number }[] = [
    {
      id: "all",
      hi: "सभी मीडिया",
      en: "All Media",
      count: galleryItems.length + galleryVideos.length,
    },
    {
      id: "photos",
      hi: "फोटो संग्रह",
      en: "Photos",
      count: galleryItems.length,
    },
    {
      id: "videos",
      hi: "वीडियो गैलरी",
      en: "Videos",
      count: galleryVideos.length,
    },
  ];

  return (
    <div className="w-full">
      {/* Top Media Section Switcher */}
      <div className="sticky top-[78px] sm:top-[86px] z-30 w-full bg-[#FAF6ED]/95 backdrop-blur-md border-b border-[#8B6F47]/20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 py-3 flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-2">
            {mediaTabs.map((tab) => {
              const active = view === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17] ${
                    active
                      ? "bg-[#5A0E17] text-[#FAF6ED]"
                      : "text-[#44403C] border border-[#8B6F47]/25 bg-[#FFFFFF] hover:border-[#5A0E17]/50 hover:text-[#5A0E17]"
                  }`}
                >
                  <span>{lang === "hi" ? tab.hi : tab.en}</span>
                  <span
                    className={`text-[11.5px] tabular-nums rounded-full px-2 py-0.5 ${
                      active
                        ? "bg-[#D4AF37]/25 text-[#E9C878]"
                        : "bg-[#FAF6ED] text-[#756B60]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SECTION 1: PHOTO GALLERY */}
      {showPhotos && (
        <section
          id="photo-gallery"
          className="scroll-mt-36 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 py-8 sm:py-10 space-y-6 w-full"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-[#8B6F47]/20 pb-5">
            <div className="space-y-2">
              <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47] inline-flex items-center gap-2">
                <Images className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{lang === "hi" ? "फोटो संग्रह" : "PHOTO GALLERY"}</span>
              </p>
              <h2 className="font-heading text-[28px] sm:text-[36px] font-semibold text-[#5A0E17] leading-tight">
                {lang === "hi"
                  ? "मंदिर, हवन एवं कथा के चित्र"
                  : "Mandir, Havan & Katha Photographs"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {galleryCategoryTabs.map((tab) => {
                const active = activeCat === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCat(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17] ${
                      active
                        ? "bg-[#D4AF37] text-[#1A1A1A] font-semibold"
                        : "text-[#44403C] border border-[#8B6F47]/25 bg-[#FFFFFF] hover:border-[#8B6F47]/60 hover:text-[#5A0E17]"
                    }`}
                  >
                    {lang === "hi" ? tab.hi : tab.en}
                  </button>
                );
              })}
              <span className="text-[13px] text-[#756B60] pl-1 tabular-nums">
                {visibleItems.length} {lang === "hi" ? "चित्र" : "photos"}
              </span>
            </div>
          </div>

          <LightboxGrid items={visibleItems} lang={lang} columns="3" showNotes />
        </section>
      )}

      {/* Elegant Section Divider between Photos & Videos */}
      {showPhotos && showVideos && (
        <div
          aria-hidden="true"
          className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7"
        >
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8B6F47]/35 to-[#D4AF37]/60" />
            <span className="text-[#D4AF37] text-xs">◆</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#8B6F47]/35 to-[#D4AF37]/60" />
          </div>
        </div>
      )}

      {/* SECTION 2: VIDEO GALLERY (Distinct Editorial Cinema Section) */}
      {showVideos && (
        <section
          id="video-gallery"
          className="scroll-mt-36 w-full bg-[#FFFFFF]/65 border-t border-[#8B6F47]/12 py-8 sm:py-10"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#8B6F47]/20 pb-5">
              <div className="space-y-2">
                <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47] inline-flex items-center gap-2">
                  <Film className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{lang === "hi" ? "वीडियो संग्रह" : "VIDEO ARCHIVE"}</span>
                </p>
                <h2 className="font-heading text-[28px] sm:text-[36px] font-semibold text-[#5A0E17] leading-tight">
                  {lang === "hi"
                    ? "हवन, पूजन एवं कथा चलचित्र"
                    : "Havan, Poojan & Katha Video Reels"}
                </h2>
              </div>

              <span className="text-[13px] text-[#756B60] tabular-nums">
                {galleryVideos.length} {lang === "hi" ? "वीडियो" : "videos"}
              </span>
            </div>

            <VideoShowcase lang={lang} />
          </div>
        </section>
      )}
    </div>
  );
}
