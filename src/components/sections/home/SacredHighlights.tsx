import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeMomentsPreview } from "@/data/gallery";
import SectionHeading from "@/components/ui/SectionHeading";
import LightboxGrid from "@/components/ui/LightboxGrid";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Lang } from "@/lib/i18n";

export default function SacredHighlights({ lang }: { lang: Lang }) {
  return (
    <section className="w-full bg-[#FFFFFF] border-t border-[#8B6F47]/15 py-8 sm:py-10 lg:py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 space-y-6 sm:space-y-7">
        <ScrollReveal>
          <SectionHeading
            eyebrow={lang === "hi" ? "पवित्र झलकियाँ" : "SACRED MOMENTS"}
            title={
              lang === "hi"
                ? "माँ बगलामुखी धाम एवं कथा आयोजन"
                : "From the Mandir & Katha Stage"
            }
            subtitle={
              lang === "hi"
                ? "नलखेड़ा शक्तिपीठ दर्शन, हवन व्यवस्था और संगीतमय भागवत कथा के वास्तविक दृश्य।"
                : "Authentic glimpses from Nalkheda Mandir, Vedic havan preparations, and musical Katha recitals."
            }
            action={
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/katha"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5A0E17] hover:text-[#8B6F47] transition-colors"
                >
                  <span>{lang === "hi" ? "भागवत कथा" : "Explore Katha"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8B6F47]/40 hover:border-[#5A0E17] hover:bg-[#5A0E17] hover:text-[#FAF6ED] px-5 py-2 text-[13.5px] font-semibold text-[#5A0E17] transition-[border-color,background-color,color]"
                >
                  <span>{lang === "hi" ? "पूरी गैलरी" : "View Gallery"}</span>
                </Link>
              </div>
            }
          />
        </ScrollReveal>

        <ScrollReveal delayMs={100}>
          <LightboxGrid
            items={homeMomentsPreview}
            lang={lang}
            columns="4"
            showNotes={false}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
