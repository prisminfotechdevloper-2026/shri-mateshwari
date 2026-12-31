"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  Maximize2,
  Play,
  X,
  ZoomIn,
} from "lucide-react";
import type {
  GalleryPhotoCategory,
  GalleryPhotoItem,
  GalleryVideoCategory,
  GalleryVideoItem,
} from "@/lib/gallery-data";
import { GALLERY_PAGE_COPY } from "@/lib/gallery-data";
import type { Lang } from "@/lib/i18n";
import { LotusEmblem } from "@/components/ui/VedicIcons";

type SectionFilter = "all" | "photos" | "videos";

interface GalleryShowcaseProps {
  lang: Lang;
  photos: readonly GalleryPhotoItem[];
  videos: readonly GalleryVideoItem[];
}

export function GalleryShowcase({
  lang,
  photos,
  videos,
}: GalleryShowcaseProps) {
  const copy = GALLERY_PAGE_COPY[lang];
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>("all");
  const [photoCat, setPhotoCat] = useState<GalleryPhotoCategory>("all");
  const [videoCat, setVideoCat] = useState<GalleryVideoCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [modalVideo, setModalVideo] = useState<GalleryVideoItem | null>(null);

  const inlineVideoRefs = useRef<Map<string, HTMLVideoElement>>(new Map());
  const touchStartXRef = useRef<number | null>(null);

  const filteredPhotos = useMemo(
    () =>
      photoCat === "all"
        ? photos
        : photos.filter((item) => item.category === photoCat),
    [photos, photoCat]
  );

  const filteredVideos = useMemo(
    () =>
      videoCat === "all"
        ? videos
        : videos.filter((item) => item.category === videoCat),
    [videos, videoCat]
  );

  const photoCounts = useMemo(() => {
    const counts: Record<GalleryPhotoCategory, number> = {
      all: photos.length,
      mandir: 0,
      havan: 0,
      katha: 0,
      portraits: 0,
    };
    for (const p of photos) {
      counts[p.category] += 1;
    }
    return counts;
  }, [photos]);

  const videoCounts = useMemo(() => {
    const counts: Record<GalleryVideoCategory, number> = {
      all: videos.length,
      havan: 0,
      katha: 0,
    };
    for (const v of videos) {
      counts[v.category] += 1;
    }
    return counts;
  }, [videos]);

  const pauseAllInlineVideos = useCallback((exceptId?: string) => {
    inlineVideoRefs.current.forEach((el, id) => {
      if (id !== exceptId && !el.paused) {
        el.pause();
      }
    });
  }, []);

  const showPrevPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const showNextPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  // Body scroll lock & keyboard controls for Photo Lightbox and Video Modal
  useEffect(() => {
    const isModalOpen = lightboxIndex !== null || modalVideo !== null;
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setModalVideo(null);
      } else if (lightboxIndex !== null && e.key === "ArrowLeft") {
        showPrevPhoto();
      } else if (lightboxIndex !== null && e.key === "ArrowRight") {
        showNextPhoto();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, modalVideo, showPrevPhoto, showNextPhoto]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  const showPhotos = sectionFilter === "all" || sectionFilter === "photos";
  const showVideos = sectionFilter === "all" || sectionFilter === "videos";

  const photoCategoryLabel = (cat: GalleryPhotoItem["category"]) =>
    copy.photoSection.categories.find((c) => c.id === cat)?.label ?? "";

  return (
    <>
      {/* Top Section Switcher Bar (Separates Photo & Video clean browsing) */}
      <div className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-2.5 px-4 py-3.5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => setSectionFilter("all")}
            aria-pressed={sectionFilter === "all"}
            className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-[background-color,border-color,color] ${
              sectionFilter === "all"
                ? "border-brand bg-brand text-on-dark shadow-xs"
                : "border-line bg-canvas text-ink hover:border-gold-bronze hover:text-brand"
            }`}
          >
            <span>{copy.sectionTabs.all}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                sectionFilter === "all"
                  ? "bg-gold/25 text-gold-light"
                  : "bg-surface-alt text-muted"
              }`}
            >
              {photos.length + videos.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSectionFilter("photos");
              pauseAllInlineVideos();
            }}
            aria-pressed={sectionFilter === "photos"}
            className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-[background-color,border-color,color] ${
              sectionFilter === "photos"
                ? "border-brand bg-brand text-on-dark shadow-xs"
                : "border-line bg-canvas text-ink hover:border-gold-bronze hover:text-brand"
            }`}
          >
            <Images aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>{copy.sectionTabs.photos}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                sectionFilter === "photos"
                  ? "bg-gold/25 text-gold-light"
                  : "bg-surface-alt text-muted"
              }`}
            >
              {photos.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSectionFilter("videos")}
            aria-pressed={sectionFilter === "videos"}
            className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-[background-color,border-color,color] ${
              sectionFilter === "videos"
                ? "border-brand bg-brand text-on-dark shadow-xs"
                : "border-line bg-canvas text-ink hover:border-gold-bronze hover:text-brand"
            }`}
          >
            <Film aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>{copy.sectionTabs.videos}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                sectionFilter === "videos"
                  ? "bg-gold/25 text-gold-light"
                  : "bg-surface-alt text-muted"
              }`}
            >
              {videos.length}
            </span>
          </button>
        </div>
      </div>

      {/* SECTION 1: Separate Photo Gallery */}
      {showPhotos && (
        <section
          id="photos"
          aria-labelledby="gallery-photos-heading"
          className="scroll-mt-24 border-b border-line bg-canvas py-10 sm:py-12 lg:py-14"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
            {/* Left-Aligned Section Header */}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[680px] text-left">
                <div className="flex items-center gap-2.5">
                  <LotusEmblem className="h-5 w-7 shrink-0 text-gold-bronze" />
                  <span className="text-[13px] font-bold tracking-wide text-gold-ink sm:text-[14px]">
                    {copy.photoSection.eyebrow}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-16 bg-gold-bronze/55 sm:w-24"
                  />
                </div>
                <h2
                  id="gallery-photos-heading"
                  className="mt-2 font-heading text-[28px] font-bold leading-snug tracking-tight text-brand sm:text-[34px] lg:text-[38px]"
                >
                  {copy.photoSection.heading}
                </h2>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted sm:text-[15.5px]">
                  {copy.photoSection.subtitle}
                </p>
              </div>
            </div>

            {/* Photo Category Filter Pills */}
            <div
              role="tablist"
              aria-label={copy.photoSection.heading}
              className="mt-6 flex flex-wrap gap-2"
            >
              {copy.photoSection.categories.map((cat) => {
                const active = photoCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setPhotoCat(cat.id);
                      setLightboxIndex(null);
                    }}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-[13px] font-semibold transition-[background-color,border-color,color] ${
                      active
                        ? "border-gold-bronze bg-brand-deep text-gold-light"
                        : "border-line bg-surface text-ink hover:border-gold-bronze/70 hover:text-brand"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[11.5px] tabular-nums ${
                        active ? "text-gold-light/85" : "text-muted"
                      }`}
                    >
                      ({photoCounts[cat.id]})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Balanced Responsive Photo Grid (2 per row on mobile, 3 on desktop) */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-5 lg:grid-cols-3">
              {filteredPhotos.map((photo, index) => {
                const title = lang === "hi" ? photo.titleHi : photo.titleEn;
                const note = lang === "hi" ? photo.noteHi : photo.noteEn;
                const objectPos =
                  photo.orientation === "portrait"
                    ? "object-top"
                    : "object-center";

                return (
                  <article
                    key={photo.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-xs transition-[border-color,box-shadow] duration-300 hover:border-gold-bronze hover:shadow-soft sm:rounded-2xl"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        pauseAllInlineVideos();
                        setLightboxIndex(index);
                      }}
                      className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
                      aria-label={`${title} — ${copy.photoSection.zoomHint}`}
                    >
                      <div className="relative aspect-square w-full overflow-hidden bg-brand-deep/10 sm:aspect-[4/3]">
                        <Image
                          src={photo.src}
                          alt={title}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                          className={`object-cover ${objectPos} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0C211A]/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        />
                        <span className="absolute bottom-3 right-3 hidden items-center gap-1 rounded-full border border-gold/50 bg-brand-deep/85 px-2.5 py-1 text-[11.5px] font-semibold text-on-dark opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100 sm:inline-flex">
                          <ZoomIn aria-hidden="true" className="h-3.5 w-3.5 text-gold-light" />
                          <span>{copy.photoSection.zoomHint}</span>
                        </span>
                      </div>

                      <div className="flex-1 p-2.5 sm:p-4">
                        <h3 className="line-clamp-2 font-heading text-[13px] font-bold leading-snug text-brand sm:text-[17px]">
                          {title}
                        </h3>
                        <p className="mt-1 hidden line-clamp-2 text-[13.5px] leading-relaxed text-muted sm:block">
                          {note}
                        </p>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2: Separate Video Gallery (Distinct Sand Cream Band) */}
      {showVideos && (
        <section
          id="videos"
          aria-labelledby="gallery-videos-heading"
          className="scroll-mt-24 border-b border-line bg-surface-alt py-10 sm:py-12 lg:py-14"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
            {/* Left-Aligned Section Header */}
            <div className="max-w-[700px] text-left">
              <div className="flex items-center gap-2.5">
                <LotusEmblem className="h-5 w-7 shrink-0 text-gold-bronze" />
                <span className="text-[13px] font-bold tracking-wide text-gold-ink sm:text-[14px]">
                  {copy.videoSection.eyebrow}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-16 bg-gold-bronze/55 sm:w-24"
                />
              </div>
              <h2
                id="gallery-videos-heading"
                className="mt-2 font-heading text-[28px] font-bold leading-snug tracking-tight text-brand sm:text-[34px] lg:text-[38px]"
              >
                {copy.videoSection.heading}
              </h2>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted sm:text-[15.5px]">
                {copy.videoSection.subtitle}
              </p>
            </div>

            {/* Video Category Filter Pills */}
            <div
              role="tablist"
              aria-label={copy.videoSection.heading}
              className="mt-6 flex flex-wrap gap-2"
            >
              {copy.videoSection.categories.map((cat) => {
                const active = videoCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      pauseAllInlineVideos();
                      setVideoCat(cat.id);
                    }}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-[13px] font-semibold transition-[background-color,border-color,color] ${
                      active
                        ? "border-gold-bronze bg-brand-deep text-gold-light"
                        : "border-line bg-surface text-ink hover:border-gold-bronze/70 hover:text-brand"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[11.5px] tabular-nums ${
                        active ? "text-gold-light/85" : "text-muted"
                      }`}
                    >
                      ({videoCounts[cat.id]})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Video Cards Grid (2 per row on mobile, 3 on wide desktop) */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredVideos.map((video) => {
                const title = lang === "hi" ? video.titleHi : video.titleEn;
                const tag = lang === "hi" ? video.tagHi : video.tagEn;
                const note = lang === "hi" ? video.noteHi : video.noteEn;

                return (
                  <article
                    key={video.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-xs transition-[border-color,box-shadow] duration-300 hover:border-gold-bronze hover:shadow-soft sm:rounded-2xl"
                  >
                    {/* Dark Forest Theater Frame preserves both portrait & landscape videos without cropping */}
                    <div className="relative aspect-square w-full bg-[#0E241C] sm:aspect-[4/3]">
                      <video
                        ref={(el) => {
                          if (el) {
                            inlineVideoRefs.current.set(video.id, el);
                          } else {
                            inlineVideoRefs.current.delete(video.id);
                          }
                        }}
                        src={video.src}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={`${copy.videoSection.playAriaPrefix} ${title}`}
                        onPlay={() => pauseAllInlineVideos(video.id)}
                        className="h-full w-full object-contain"
                      />

                      {/* Mobile tap overlay avoids cramped native controls inside 2-col tiles & opens full-screen */}
                      <button
                        type="button"
                        onClick={() => {
                          pauseAllInlineVideos();
                          setModalVideo(video);
                        }}
                        aria-label={`${copy.videoSection.playAriaPrefix} ${title}`}
                        className="absolute inset-0 z-10 flex items-center justify-center bg-[#081712]/25 transition-colors hover:bg-[#081712]/35 sm:hidden"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/80 bg-brand-deep/85 text-gold-light shadow-md backdrop-blur-xs">
                          <Play aria-hidden="true" className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </button>

                      <span className="pointer-events-none absolute left-2 top-2 max-w-[60%] truncate rounded-md border border-gold/40 bg-brand-deep/85 px-1.5 py-0.5 text-[10px] font-semibold text-gold-light backdrop-blur-xs sm:left-3 sm:top-3 sm:max-w-none sm:px-2.5 sm:text-[11px]">
                        {tag}
                      </span>

                      <span className="pointer-events-none absolute right-2 top-2 rounded-md bg-brand-deep/85 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-on-dark backdrop-blur-xs sm:right-3 sm:top-3 sm:px-2 sm:text-[11px]">
                        {video.duration}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-2.5 sm:p-4">
                      <h3 className="line-clamp-2 font-heading text-[13px] font-bold leading-snug text-brand sm:text-[17px]">
                        {title}
                      </h3>
                      <p className="mt-1.5 hidden flex-1 text-[13.5px] leading-relaxed text-muted sm:block">
                        {note}
                      </p>

                      <div className="mt-3 hidden items-center justify-end border-t border-line pt-3 sm:flex">
                        <button
                          type="button"
                          onClick={() => {
                            pauseAllInlineVideos();
                            setModalVideo(video);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3 py-1.5 text-[12.5px] font-semibold text-brand transition-colors hover:border-gold-bronze hover:bg-surface-alt"
                        >
                          <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>{copy.videoSection.expandLabel}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Full-Viewport Photo Lightbox (Full height & width with swipe + keyboard nav) */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "hi" ? activePhoto.titleHi : activePhoto.titleEn}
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
              if (delta > 0) showPrevPhoto();
              else showNextPhoto();
            }
          }}
          className="fixed inset-0 z-[100] flex h-[100dvh] w-screen flex-col bg-[#040B09]"
        >
          {/* Floating Compact Top Bar */}
          <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-b border-gold/20 bg-[#081712]/90 px-4 py-3 backdrop-blur-sm sm:px-6">
            <div className="min-w-0">
              <p className="truncate font-heading text-[15.5px] font-bold text-on-dark sm:text-[18px]">
                {lang === "hi" ? activePhoto.titleHi : activePhoto.titleEn}
              </p>
              <p className="text-[11.5px] font-medium tabular-nums text-gold-light sm:text-[12px]">
                {photoCategoryLabel(activePhoto.category)} •{" "}
                {lightboxIndex + 1} / {filteredPhotos.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={copy.photoSection.closeLabel}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-brand/80 text-on-dark transition-colors hover:border-gold hover:bg-brand"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          {/* Edge-to-Edge Full Height & Width Photo Stage */}
          <div
            onClick={() => setLightboxIndex(null)}
            className="relative min-h-0 flex-1 w-full bg-[#040B09]"
          >
            <Image
              src={activePhoto.src}
              alt={lang === "hi" ? activePhoto.titleHi : activePhoto.titleEn}
              fill
              sizes="100vw"
              priority
              quality={92}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-full object-contain"
            />

            {filteredPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrevPhoto();
                  }}
                  aria-label={copy.photoSection.prevLabel}
                  className="absolute left-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/45 bg-[#081712]/75 text-gold-light backdrop-blur-xs transition-colors hover:border-gold hover:bg-brand sm:left-4 sm:h-12 sm:w-12"
                >
                  <ChevronLeft aria-hidden="true" className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNextPhoto();
                  }}
                  aria-label={copy.photoSection.nextLabel}
                  className="absolute right-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/45 bg-[#081712]/75 text-gold-light backdrop-blur-xs transition-colors hover:border-gold hover:bg-brand sm:right-4 sm:h-12 sm:w-12"
                >
                  <ChevronRight aria-hidden="true" className="h-6 w-6" />
                </button>
              </>
            )}
          </div>

          {/* Compact Caption Footer */}
          <div className="relative z-10 shrink-0 border-t border-gold/20 bg-[#081712]/90 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:px-6 sm:py-3">
            <p className="text-center text-[13px] leading-relaxed text-on-dark/90 sm:text-left sm:text-[14.5px]">
              {lang === "hi" ? activePhoto.noteHi : activePhoto.noteEn}
            </p>
          </div>
        </div>
      )}

      {/* Full-Viewport Video Theater Modal (Full height & width) */}
      {modalVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "hi" ? modalVideo.titleHi : modalVideo.titleEn}
          className="fixed inset-0 z-[100] flex h-[100dvh] w-screen flex-col bg-[#040B09]"
        >
          <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-b border-gold/20 bg-[#081712]/90 px-4 py-3 backdrop-blur-sm sm:px-6">
            <div className="min-w-0">
              <p className="truncate font-heading text-[15.5px] font-bold text-on-dark sm:text-[18px]">
                {lang === "hi" ? modalVideo.titleHi : modalVideo.titleEn}
              </p>
              <p className="text-[11.5px] font-medium text-gold-light sm:text-[12px]">
                {lang === "hi" ? modalVideo.tagHi : modalVideo.tagEn} •{" "}
                <span className="tabular-nums">{modalVideo.duration}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setModalVideo(null)}
              aria-label={copy.videoSection.closeLabel}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-brand/80 text-on-dark transition-colors hover:border-gold hover:bg-brand"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          <div
            onClick={() => setModalVideo(null)}
            className="relative flex min-h-0 flex-1 w-full items-center justify-center bg-[#040B09]"
          >
            <video
              src={modalVideo.src}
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
              {lang === "hi" ? modalVideo.noteHi : modalVideo.noteEn}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
