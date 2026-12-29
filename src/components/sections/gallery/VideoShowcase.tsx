"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Film, Play } from "lucide-react";
import { galleryVideos, type VideoItem } from "@/data/gallery";
import type { Lang } from "@/lib/i18n";

export default function VideoShowcase({ lang }: { lang: Lang }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active: VideoItem = galleryVideos[activeIdx];

  const handlePrev = () => {
    setActiveIdx(
      (prev) => (prev - 1 + galleryVideos.length) % galleryVideos.length
    );
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % galleryVideos.length);
  };

  return (
    <div className="space-y-6">
      {/* Featured Cinema Theater Player */}
      <div className="rounded-[24px] overflow-hidden bg-gradient-to-br from-[#2B0609] via-[#1C0406] to-[#120304] border border-[#D4AF37]/35 shadow-[0_24px_60px_rgba(43,6,9,0.22)]">
        <div className="relative w-full aspect-video bg-black">
          <video
            key={active.id}
            src={active.src}
            controls
            playsInline
            preload="metadata"
            className="w-full h-full object-contain bg-black"
          >
            {lang === "hi"
              ? "आपका ब्राउज़र वीडियो प्लेबैक सपोर्ट नहीं करता।"
              : "Your browser does not support video playback."}
          </video>
        </div>

        {/* Now Playing Meta Strip */}
        <div className="px-5 sm:px-7 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#D4AF37]/20">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3 py-0.5 text-[11px] font-semibold text-[#E9C878]">
                <Film className="w-3 h-3" />
                {lang === "hi" ? active.tagHi : active.tagEn}
              </span>
              <span className="inline-flex items-center gap-1 text-[12px] text-[#FAF6ED]/70 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                {active.duration}
              </span>
              <span className="text-[12px] text-[#FAF6ED]/55 tabular-nums">
                {activeIdx + 1} / {galleryVideos.length}
              </span>
            </div>
            <h3 className="font-heading text-[20px] sm:text-[24px] font-semibold text-[#FAF6ED] leading-snug">
              {lang === "hi" ? active.titleHi : active.titleEn}
            </h3>
            <p className="text-[14px] text-[#FAF6ED]/75 leading-relaxed">
              {lang === "hi" ? active.noteHi : active.noteEn}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={lang === "hi" ? "पिछला वीडियो" : "Previous video"}
              className="w-10 h-10 rounded-full border border-[#D4AF37]/45 bg-[#2B0609]/80 text-[#FAF6ED] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={lang === "hi" ? "अगला वीडियो" : "Next video"}
              className="w-10 h-10 rounded-full border border-[#D4AF37]/45 bg-[#2B0609]/80 text-[#FAF6ED] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Video Reel Playlist Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {galleryVideos.map((vid, idx) => {
          const isActive = idx === activeIdx;
          const title = lang === "hi" ? vid.titleHi : vid.titleEn;

          return (
            <button
              key={vid.id}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                document
                  .getElementById("video-gallery")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              aria-pressed={isActive}
              className={`group rounded-[18px] overflow-hidden text-left transition-all duration-300 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17] ${
                isActive
                  ? "bg-[#2B0609] text-[#FAF6ED] border-2 border-[#D4AF37] shadow-[0_14px_32px_rgba(90,14,23,0.22)]"
                  : "bg-[#FFFFFF] text-[#44403C] border border-[#8B6F47]/25 hover:-translate-y-1 hover:border-[#D4AF37]/75 hover:shadow-md"
              }`}
            >
              {/* Lightweight Real-Frame Preview (#t=2 fetches metadata/keyframe only) */}
              <div className="relative w-full aspect-video bg-[#160405] overflow-hidden">
                <video
                  src={`${vid.src}#t=2`}
                  muted
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04] pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#120304]/80 via-[#120304]/25 to-transparent"
                />

                {/* Play Button Center */}
                <span
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                    isActive
                      ? "bg-[#D4AF37] border-[#E9C878] text-[#1A1A1A] scale-105"
                      : "bg-[#1A0406]/72 border-[#E9C878]/80 text-[#E9C878] group-hover:bg-[#D4AF37] group-hover:text-[#1A1A1A] group-hover:scale-110"
                  }`}
                >
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </span>

                {/* Bottom Meta Badges */}
                <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#1A0406]/78 backdrop-blur-sm border border-[#D4AF37]/35 px-2.5 py-0.5 text-[11px] font-medium text-[#E9C878]">
                    {isActive
                      ? lang === "hi"
                        ? "चल रहा है"
                        : "Now Playing"
                      : lang === "hi"
                        ? vid.tagHi
                        : vid.tagEn}
                  </span>
                  <span className="rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-medium text-[#FAF6ED] tabular-nums">
                    {vid.duration}
                  </span>
                </div>
              </div>

              {/* Card Text */}
              <div className="p-4 space-y-1 flex-1">
                <h4
                  className={`font-heading text-[17px] font-semibold leading-snug ${
                    isActive ? "text-[#FAF6ED]" : "text-[#5A0E17]"
                  }`}
                >
                  {title}
                </h4>
                <p
                  className={`text-[13px] leading-relaxed line-clamp-2 ${
                    isActive ? "text-[#FAF6ED]/75" : "text-[#756B60]"
                  }`}
                >
                  {lang === "hi" ? vid.noteHi : vid.noteEn}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
