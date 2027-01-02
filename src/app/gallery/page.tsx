import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Film, Images } from "lucide-react";
import { CONTACT_NUMBERS } from "@/lib/constants";
import {
  GALLERY_PAGE_COPY,
  GALLERY_PHOTOS,
  GALLERY_VIDEOS,
} from "@/lib/gallery-data";
import { getLang } from "@/lib/i18n";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { GalleryShowcase } from "@/components/sections/gallery/GalleryShowcase";
import { LotusEmblem } from "@/components/ui/VedicIcons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "फ़ोटो व वीडियो गैलरी — माँ बगलामुखी सिद्धपीठ, हवन एवं कथा",
        alternates: { canonical: "/gallery" },
        description:
          "माँ बगलामुखी सिद्धपीठ नलखेड़ा के पावन दर्शन, वैदिक हवन-अनुष्ठान, कलश यात्रा और संगीतमय श्रीमद्भागवत कथा की वास्तविक फ़ोटो एवं वीडियो गैलरी।",
        openGraph: {
          images: [{ url: "/images/gallery/baglamukhi-mandir.jpg" }],
        },
      }
    : {
        title: "Photo & Video Gallery — Maa Baglamukhi, Havan & Katha",
        alternates: { canonical: "/gallery" },
        description:
          "Explore authentic photos and videos of Maa Baglamukhi Siddhpeeth Nalkheda darshan, Vedic havan anushthan, Kalash yatras, and musical Shrimad Bhagwat Katha events.",
        openGraph: {
          images: [{ url: "/images/gallery/baglamukhi-mandir.jpg" }],
        },
      };
}

/**
 * Dedicated Gallery Page (Server Component):
 * Full-bleed Mandir Hero -> Separate Photo & Video Showcases (Zero Duplicates) -> Booking CTA.
 */
export default async function GalleryPage() {
  const lang = await getLang();
  const copy = GALLERY_PAGE_COPY[lang];
  const whatsappHref = buildWhatsAppUrl(
    CONTACT_NUMBERS.whatsappDigits,
    copy.cta.whatsappMsg
  );

  return (
    <main id="main-content" className="flex-1 bg-canvas">
      {/* 1. Compact Full-Bleed Temple Hero */}
      <section className="relative overflow-hidden border-b border-gold/30 bg-brand-deep text-on-dark">
        <Image
          src="/images/gallery/baglamukhi-mandir.jpg"
          alt={copy.heading}
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C211A]/94 via-[#102B23]/84 to-[#183D32]/56"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C211A]/70 via-transparent to-[#0C211A]/25"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="max-w-[740px] text-left">
            <div className="flex items-center gap-2.5">
              <LotusEmblem className="h-5 w-7 shrink-0 text-gold" />
              <span className={`text-[13px] font-bold leading-[1.4] text-gold-light ${lang === "en" ? "tracking-wider uppercase" : ""}`}>
                {copy.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-16 bg-gold-light/45 sm:w-28"
              />
            </div>

            <h1
              className={`mt-2.5 font-heading text-[32px] font-bold text-on-dark [text-shadow:0_1px_4px_rgba(0,0,0,0.45)] sm:text-[42px] lg:text-[48px] ${
                lang === "hi"
                  ? "leading-[1.36]"
                  : "leading-[1.18] tracking-tight"
              }`}
            >
              {copy.heading}
            </h1>

            <p className="mt-3 max-w-[650px] text-[15px] leading-[1.75] text-on-dark/90 sm:text-[16.5px]">
              {copy.subtitle}
            </p>

            {/* Honest Live Archive Counts */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#photos"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-gold px-5 py-2.5 text-[14px] font-bold text-brand-deep shadow-sm transition-opacity hover:opacity-95"
              >
                <Images aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span className="tabular-nums">{GALLERY_PHOTOS.length}</span>
                <span>{copy.photosLabel}</span>
              </a>

              <a
                href="#videos"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-gold/55 bg-brand-deep/75 px-5 py-2.5 text-[14px] font-semibold text-on-dark backdrop-blur-xs transition-colors hover:border-gold hover:bg-brand"
              >
                <Film aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-light" />
                <span className="tabular-nums">{GALLERY_VIDEOS.length}</span>
                <span>{copy.videosLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Separate Deduplicated Photo & Video Galleries */}
      <GalleryShowcase
        lang={lang}
        photos={GALLERY_PHOTOS}
        videos={GALLERY_VIDEOS}
      />

      {/* 3. Closing Booking & WhatsApp Strip */}
      <section className="bg-brand-deep py-10 text-on-dark sm:py-12">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div className="max-w-[660px] text-left">
            <p className={`text-[12.5px] font-bold leading-[1.4] text-gold-light ${lang === "en" ? "tracking-wider uppercase" : ""}`}>
              {copy.cta.eyebrow}
            </p>
            <h2 className="mt-1.5 font-heading text-[24px] font-bold leading-[1.38] text-on-dark sm:text-[30px]">
              {copy.cta.heading}
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-on-dark/80 sm:text-[15.5px]">
              {copy.cta.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact#booking"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-gold px-6 py-3 text-[14.5px] font-bold text-brand-deep shadow-sm transition-opacity hover:opacity-95"
            >
              <span>{copy.cta.primaryBtn}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gold/55 bg-brand/60 px-5 py-3 text-[14.5px] font-semibold text-on-dark transition-colors hover:border-gold hover:bg-brand"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-gold-light" />
              <span>{copy.cta.whatsappBtn}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
