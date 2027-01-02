"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Film, ImageIcon } from "lucide-react";
import type { PreviousWorkContent } from "@/lib/gallery-data";

interface PreviousWorkSliderProps {
  content: PreviousWorkContent;
}

/**
 * Multi-input horizontal media slider for previous Havan & Katha photos/videos:
 * - Touch swipe & trackpad scrolling via native CSS Scroll Snap
 * - Mouse click-and-drag scrolling
 * - Manual Prev/Next arrows & dot indicators
 * - Gentle auto-sliding (pauses on hover, drag, reduced motion, or while any video plays)
 * - Full-width fit-height single slide on mobile; all 4 items aligned cleanly in one row on desktop
 */
export function PreviousWorkSlider({ content }: PreviousWorkSliderProps) {
  const { items, photoBadge, videoBadge, prevLabel, nextLabel } = content;
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const dragState = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [playingVideoIndex, setPlayingVideoIndex] = useState<number | null>(null);

  // Sync active dot index while user swipes, drags, or scrolls horizontally
  function handleScroll() {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 16;
    if (step <= 0) return;
    const idx = Math.round(el.scrollLeft / step);
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  }

  function scrollToIndex(targetIdx: number) {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.children;
    const clamped = (targetIdx + items.length) % items.length;
    const targetCard = cards[clamped] as HTMLElement | undefined;
    if (!targetCard) return;
    el.scrollTo({
      left: targetCard.offsetLeft - el.offsetLeft,
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  }

  // Smooth auto-sliding when idle (paused while hovering, dragging, or watching a video)
  useEffect(() => {
    if (items.length <= 1 || isPaused || playingVideoIndex !== null) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      // On wide desktop where the entire single row already fits without overflow, skip auto-scroll
      if (el.scrollWidth <= el.clientWidth + 4) return;

      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
        setActiveIndex(0);
      } else {
        const firstCard = el.firstElementChild as HTMLElement | null;
        const step = (firstCard?.offsetWidth ?? el.clientWidth) + 16;
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 4800);

    return () => window.clearInterval(timer);
  }, [items.length, isPaused, playingVideoIndex]);

  // Pointer mouse-drag scrolling (ignored for touch so native momentum swipe remains buttery)
  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const target = event.target as HTMLElement;
    if (target.closest("video, button, a")) return;
    const el = trackRef.current;
    if (!el) return;

    dragState.current = {
      active: true,
      startX: event.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    setIsPaused(true);
    el.style.scrollSnapType = "none";
    el.style.cursor = "grabbing";
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragState.current.active || event.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;
    const delta = event.clientX - dragState.current.startX;
    if (Math.abs(delta) > 4) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.startScroll - delta;
  }

  function endDrag() {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    const el = trackRef.current;
    if (el) {
      el.style.scrollSnapType = "";
      el.style.cursor = "";
    }
    setIsPaused(false);
  }

  function handleVideoPlay(index: number) {
    // Pause any other playing video so only one audio plays at a time
    videoRefs.current.forEach((vid, i) => {
      if (i !== index && vid && !vid.paused) {
        vid.pause();
      }
    });
    setPlayingVideoIndex(index);
  }

  function handleVideoPauseOrEnd(index: number) {
    setPlayingVideoIndex((prev) => (prev === index ? null : prev));
  }

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        endDrag();
        setIsPaused(false);
      }}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      className="relative"
    >
      {/* Horizontal Scroll Track: Full-width mobile, single 4-column row on wide desktop */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scroll-smooth touch-pan-x select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:cursor-default"
      >
        {items.map((item, index) => (
          <article
            key={item.id}
            className="flex w-full shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-soft md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] xl:w-[calc(25%-12px)]"
          >
            {/* Media Frame: Full-width fit-height on mobile, uniform aligned row height on desktop */}
            <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#0E1E19] md:aspect-[4/3.4] xl:aspect-[4/4]">
              {item.type === "image" ? (
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  quality={75}
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                  className={
                    item.fit === "cover"
                      ? "object-cover object-center pointer-events-none"
                      : "object-contain pointer-events-none"
                  }
                  draggable={false}
                />
              ) : (
                <video
                  ref={(el) => {
                    videoRefs.current[index] = el;
                  }}
                  src={item.src}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => handleVideoPlay(index)}
                  onPause={() => handleVideoPauseOrEnd(index)}
                  onEnded={() => handleVideoPauseOrEnd(index)}
                  aria-label={item.title}
                  className="h-full w-full bg-[#0E1E19] object-contain"
                />
              )}

              {/* Minimal Corner Media Type Label */}
              <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand-deep/85 px-2.5 py-1 text-[11px] font-semibold text-gold-light backdrop-blur-xs">
                {item.type === "image" ? (
                  <>
                    <ImageIcon aria-hidden="true" className="h-3 w-3" />
                    <span>{photoBadge}</span>
                  </>
                ) : (
                  <>
                    <Film aria-hidden="true" className="h-3 w-3" />
                    <span>{videoBadge}</span>
                  </>
                )}
              </span>
            </div>

            {/* Clean Minimal Title Area */}
            <div className="flex flex-1 flex-col justify-center border-t border-gold-bronze/25 px-4 py-3.5 sm:px-5">
              <span className="text-[11.5px] font-semibold leading-[1.4] text-gold-ink">
                {item.tag}
              </span>
              <h3 className="mt-0.5 font-heading text-[16px] font-bold leading-[1.42] text-brand sm:text-[17px]">
                {item.title}
              </h3>
            </div>
          </article>
        ))}
      </div>

      {/* Controls Bar: Arrows & Indicator Dots (hidden automatically on xl where all 4 fit in one row) */}
      <div className="mt-5 flex items-center justify-center gap-4 xl:hidden">
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex - 1)}
          aria-label={prevLabel}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-bronze/45 bg-surface text-brand shadow-xs transition-colors hover:border-brand hover:bg-surface-alt"
        >
          <ChevronLeft aria-hidden="true" className="h-5 w-5" />
        </button>

        <div
          role="group"
          aria-label="Gallery slides"
          className="flex items-center gap-2"
        >
          {items.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isCurrent}
                aria-label={item.title}
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                  isCurrent
                    ? "w-6 bg-brand"
                    : "w-2 bg-gold-bronze/40 hover:bg-gold-bronze"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex + 1)}
          aria-label={nextLabel}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-bronze/45 bg-surface text-brand shadow-xs transition-colors hover:border-brand hover:bg-surface-alt"
        >
          <ChevronRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
