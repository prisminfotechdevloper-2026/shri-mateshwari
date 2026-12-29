"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { kathaPrograms, type KathaProgram } from "@/data/katha";
import { siteContent } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Lang } from "@/lib/i18n";

export default function KathaProgramExplorer({ lang }: { lang: Lang }) {
  const t = siteContent[lang];
  const [selectedId, setSelectedId] = useState(kathaPrograms[0].id);
  const selected =
    kathaPrograms.find((p) => p.id === selectedId) ?? kathaPrograms[0];

  const programWhatsappUrl = (prog: KathaProgram) =>
    buildWhatsAppUrl(
      t.whatsappNumber,
      lang === "hi"
        ? `नमस्ते पंडित जी, मुझे "${prog.titleHi}" (${prog.durationHi}) के आयोजन की जानकारी चाहिए।`
        : `Namaste Pandit Ji, I would like details for organizing "${prog.titleEn}" (${prog.durationEn}).`
    );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kathaPrograms.map((prog, idx) => {
          const isSelected = prog.id === selectedId;
          return (
            <button
              key={prog.id}
              type="button"
              onClick={() => setSelectedId(prog.id)}
              aria-pressed={isSelected}
              className={`rounded-[20px] p-6 text-left border transition-all flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17] ${
                isSelected
                  ? "bg-[#5A0E17] text-[#FAF6ED] border-[#5A0E17]"
                  : "bg-[#FFFFFF] text-[#44403C] border-[#8B6F47]/20 hover:border-[#8B6F47]/55"
              }`}
            >
              <div className="space-y-3">
                <span
                  className={`font-eyebrow text-[11px] font-semibold ${
                    isSelected ? "text-[#D4AF37]" : "text-[#8B6F47]"
                  }`}
                >
                  0{idx + 1} • {lang === "hi" ? prog.durationHi : prog.durationEn}
                </span>
                <h3
                  className={`font-heading text-[20px] font-semibold leading-snug ${
                    isSelected ? "text-[#FAF6ED]" : "text-[#5A0E17]"
                  }`}
                >
                  {lang === "hi" ? prog.titleHi : prog.titleEn}
                </h3>
                <p
                  className={`text-[14px] leading-[1.6] ${
                    isSelected ? "text-[#FAF6ED]/80" : "text-[#756B60]"
                  }`}
                >
                  {lang === "hi" ? prog.descHi : prog.descEn}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-[20px] bg-[#FFFFFF] border border-[#8B6F47]/25 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3">
          <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">
            {lang === "hi" ? selected.durationHi : selected.durationEn}
          </p>
          <h3 className="font-heading text-[24px] sm:text-[28px] font-semibold text-[#5A0E17]">
            {lang === "hi" ? selected.titleHi : selected.titleEn}
          </h3>
          <div className="flex flex-wrap gap-3 pt-1">
            {(lang === "hi" ? selected.highlightsHi : selected.highlightsEn).map(
              (h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-2 text-[13.5px] text-[#44403C]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8B6F47]" />
                  {h}
                </span>
              )
            )}
          </div>
        </div>

        <a
          href={programWhatsappUrl(selected)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[14px] font-semibold px-6 py-3 shrink-0 transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>{lang === "hi" ? "तिथि पर चर्चा करें" : "Discuss Dates"}</span>
        </a>
      </div>
    </div>
  );
}
