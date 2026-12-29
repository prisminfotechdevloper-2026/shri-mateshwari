"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Flame } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { havanTiers, type HavanTier } from "@/data/posterCatalog";
import { siteContent } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Lang } from "@/lib/i18n";

export default function HavanShowcase({ lang }: { lang: Lang }) {
  const t = siteContent[lang];
  const [activeId, setActiveId] = useState<string>(havanTiers[1]?.id ?? havanTiers[0].id);
  const active = havanTiers.find((tier) => tier.id === activeId) ?? havanTiers[0];

  const getWhatsApp = (tier: HavanTier) =>
    buildWhatsAppUrl(
      t.whatsappNumber,
      lang === "hi"
        ? `नमस्ते पंडित जी, मुझे "${tier.nameHi}" (${tier.dakshinaHi}, ${tier.durationHi}) की विधि और बुकिंग की जानकारी चाहिए।`
        : `Namaste Pandit Ji, I would like ritual details and booking info for "${tier.nameEn}" (${tier.dakshinaEn}, ${tier.durationEn}).`
    );

  return (
    <div className="space-y-8">
      {/* 4 Selectable Luxury Tier Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {havanTiers.map((tier, idx) => {
          const isSelected = tier.id === activeId;
          const isPopular = idx === 1;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setActiveId(tier.id)}
              aria-pressed={isSelected}
              className={`group relative rounded-[22px] p-5 sm:p-6 text-left border transition-[transform,filter,background-color,box-shadow] duration-300 flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17] ${
                isSelected
                  ? "bg-gradient-to-br from-[#3A080C] via-[#2B0609] to-[#1A0406] text-[#FAF6ED] border-[#D4AF37] shadow-[0_20px_45px_rgba(43,6,9,0.28)] -translate-y-1.5"
                  : "bg-[#FFFFFF] text-[#44403C] border-[#8B6F47]/25 hover:border-[#D4AF37]/70 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(90,14,23,0.08)]"
              }`}
            >
              {isPopular && (
                <span
                  className={`absolute -top-3 right-5 rounded-full px-3 py-0.5 text-[10px] font-eyebrow font-semibold tracking-wider ${
                    isSelected
                      ? "bg-[#D4AF37] text-[#1A1A1A]"
                      : "bg-[#5A0E17] text-[#E9C878]"
                  }`}
                >
                  {lang === "hi" ? "प्रमुख" : "Popular"}
                </span>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-eyebrow text-[10.5px] font-semibold ${
                      isSelected ? "text-[#E9C878]" : "text-[#8B6F47]"
                    }`}
                  >
                    0{idx + 1} • {lang === "hi" ? tier.durationHi : tier.durationEn}
                  </span>
                  <Flame
                    className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${
                      isSelected ? "text-[#D4AF37]" : "text-[#8B6F47]"
                    }`}
                  />
                </div>

                <h3
                  className={`font-heading text-[19px] sm:text-[20px] font-semibold leading-snug ${
                    isSelected ? "text-[#FAF6ED]" : "text-[#5A0E17]"
                  }`}
                >
                  {lang === "hi" ? tier.tagHi : tier.tagEn}
                </h3>

                <p
                  className={`font-heading text-[28px] sm:text-[32px] font-semibold leading-none ${
                    isSelected ? "text-gold-gradient" : "text-[#1A1A1A]"
                  }`}
                >
                  {lang === "hi" ? tier.dakshinaHi : tier.dakshinaEn}
                </p>

                <p
                  className={`text-[13.5px] leading-[1.6] ${
                    isSelected ? "text-[#FAF6ED]/78" : "text-[#756B60]"
                  }`}
                >
                  {lang === "hi" ? tier.idealForHi : tier.idealForEn}
                </p>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 text-[13px] font-semibold ${
                  isSelected ? "text-[#E9C878]" : "text-[#5A0E17]"
                }`}
              >
                <span>
                  {isSelected
                    ? lang === "hi"
                      ? "चयनित विवरण नीचे देखें"
                      : "Selected below"
                    : lang === "hi"
                    ? "विधि देखें"
                    : "View details"}
                </span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Tier Editorial Detail Panel */}
      <div className="rounded-[26px] bg-gradient-to-br from-[#2B0609] via-[#38080C] to-[#1A0406] text-[#FAF6ED] border border-[#D4AF37]/35 p-5 sm:p-6 lg:p-7 shadow-[0_24px_55px_rgba(26,4,6,0.28)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-4">
          <div className="relative rounded-[18px] overflow-hidden border border-[#D4AF37]/40 bg-[#1A0406] aspect-[4/3]">
            <Image
              src="/images/gallery/baglamukhi-havan-samagri.jpg"
              alt={
                lang === "hi"
                  ? "वैदिक हवन कुंड एवं 51 औषधि सामग्री"
                  : "Sacred havan kund and ritual herbs"
              }
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A0406]/90 via-[#1A0406]/40 to-transparent px-4 py-3">
              <p className="text-[12px] font-medium text-[#E9C878]">
                {lang === "hi" ? active.samagriHi : active.samagriEn}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="font-eyebrow text-[10.5px] font-semibold text-[#D4AF37]">
                {lang === "hi" ? active.tagHi : active.tagEn}
              </p>
              <h3 className="font-heading text-[24px] sm:text-[30px] font-semibold text-[#FAF6ED] leading-tight">
                {lang === "hi" ? active.nameHi : active.nameEn}
              </h3>
            </div>

            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#1A0406]/60 px-3.5 py-1.5 text-[12.5px] text-[#E9C878]">
                <Clock className="w-3.5 h-3.5" />
                {lang === "hi" ? active.durationHi : active.durationEn}
              </span>
              <span className="font-heading text-[28px] sm:text-[34px] font-semibold text-gold-gradient leading-none">
                {lang === "hi" ? active.dakshinaHi : active.dakshinaEn}
              </span>
            </div>
          </div>

          <p className="text-[15px] leading-[1.65] text-[#FAF6ED]/82">
            {lang === "hi" ? active.summaryHi : active.summaryEn}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {(lang === "hi" ? active.vidhiHi : active.vidhiEn).map((point) => (
              <li
                key={point}
                className="rounded-xl border border-[#D4AF37]/20 bg-[#FAF6ED]/5 px-3.5 py-3 flex items-start gap-2.5 text-[13.5px] text-[#FAF6ED]/90 leading-snug"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href={getWhatsApp(active)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F5DC9A] via-[#E9C878] to-[#D4AF37] hover:brightness-105 text-[#1A1A1A] text-[14px] font-semibold px-6 py-3 shadow-[0_8px_22px_rgba(212,175,55,0.28)] transition-[transform,filter,background-color,box-shadow]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>
                {lang === "hi" ? "WhatsApp पर बुक करें" : "Book on WhatsApp"}
              </span>
            </a>

            <Link
              href={`/havan-puja#${active.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 hover:border-[#E9C878] hover:text-[#E9C878] text-[#FAF6ED] text-[14px] font-medium px-6 py-3 transition-colors"
            >
              <span>{lang === "hi" ? "पूरी जानकारी देखें" : "View Full Details"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
