"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { vastuZones } from "@/data/vastu";
import { siteContent } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Lang } from "@/lib/i18n";

export default function VastuCompass({ lang }: { lang: Lang }) {
  const t = siteContent[lang];
  const [activeIdx, setActiveIdx] = useState(0);
  const active = vastuZones[activeIdx];

  const zoneWhatsappUrl = buildWhatsAppUrl(
    t.whatsappNumber,
    lang === "hi"
      ? `नमस्ते पंडित जी, मुझे ${active.nameHi} (${active.idealHi}) के वास्तु मार्गदर्शन की जानकारी चाहिए।`
      : `Namaste Pandit Ji, I would like Vastu guidance for ${active.nameEn} (${active.idealEn}).`
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {vastuZones.map((zone, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={zone.code}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-pressed={isActive}
              className={`rounded-[16px] p-4 border text-center transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17] ${
                isActive
                  ? "bg-[#5A0E17] text-[#FAF6ED] border-[#5A0E17]"
                  : "bg-[#FFFFFF] text-[#44403C] border-[#8B6F47]/25 hover:border-[#8B6F47]/60"
              }`}
            >
              <span
                className={`block font-heading text-[22px] font-semibold ${
                  isActive ? "text-[#D4AF37]" : "text-[#5A0E17]"
                }`}
              >
                {zone.code}
              </span>
              <span className="block text-[12px] font-medium mt-1 leading-snug">
                {lang === "hi" ? zone.nameHi : zone.nameEn}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-[20px] bg-[#FFFFFF] border border-[#8B6F47]/25 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
            {lang === "hi" ? active.elementHi : active.elementEn}
          </p>
          <h3 className="font-heading text-[24px] sm:text-[28px] font-semibold text-[#5A0E17]">
            {lang === "hi" ? active.nameHi : active.nameEn}
          </h3>
          <p className="text-[15px] text-[#44403C] leading-[1.65]">
            <strong className="text-[#1A1A1A]">
              {lang === "hi" ? "उपयुक्त उपयोग: " : "Ideal For: "}
            </strong>
            {lang === "hi" ? active.idealHi : active.idealEn}
          </p>
          <p className="text-[14.5px] text-[#756B60] leading-[1.65]">
            <strong className="text-[#44403C]">
              {lang === "hi" ? "सुझाव: " : "Guidance: "}
            </strong>
            {lang === "hi" ? active.tipHi : active.tipEn}
          </p>
        </div>

        <a
          href={zoneWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[14px] font-semibold px-6 py-3 shrink-0 transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>{lang === "hi" ? "इस दिशा पर पूछें" : "Ask About This Zone"}</span>
        </a>
      </div>
    </div>
  );
}
