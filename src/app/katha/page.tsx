import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CONTACT_NUMBERS, DISHA_PORTRAIT_IMAGE } from "@/lib/constants";
import { getLang } from "@/lib/i18n";
import { DISHA_KATHA_CONTENT } from "@/lib/katha-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { LotusEmblem } from "@/components/ui/VedicIcons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "कथा एवं पाठ सेवाएं — दिशा तिवारी शास्त्री",
        description:
          "दिशा तिवारी शास्त्री द्वारा संगीतमय श्रीमद्भागवत कथा, शिव महापुराण कथा, श्रीराम कथा, नानी बाई रो मायरो, श्री सत्यनारायण कथा एवं सुंदरकांड पाठ।",
      }
    : {
        title: "Katha & Paath Services — Disha Tiwari Shastri",
        description:
          "Sangeetmay Shrimad Bhagwat Katha, Shiv Mahapuran, Shri Ram Katha, Nani Bai Ro Mayro, Shri Satyanarayan Katha & Sundarkand Paath by Disha Tiwari Shastri.",
      };
}

/**
 * Branded Katha Overview Page (Server Component) — ready to expand with full schedule/details.
 */
export default async function KathaPage() {
  const lang = await getLang();
  const copy = DISHA_KATHA_CONTENT[lang];
  const whatsappHref = buildWhatsAppUrl(
    CONTACT_NUMBERS.whatsappDigits,
    copy.whatsappMsg
  );

  return (
    <main id="main-content" className="flex-1 bg-canvas">
      <section className="border-b border-line bg-surface-alt/45">
        <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand hover:text-gold-ink"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            <span>{lang === "hi" ? "होम पर वापस जाएं" : "Back to Home"}</span>
          </Link>

          <div className="mt-6 flex flex-col items-center gap-7 md:flex-row md:items-center md:gap-10">
            <div className="w-[180px] shrink-0 sm:w-[210px]">
              <div className="overflow-hidden rounded-t-[115px] rounded-b-[20px] border-2 border-gold-bronze bg-surface p-1 shadow-soft">
                <div className="relative aspect-[4/4.75] w-full overflow-hidden rounded-t-[108px] rounded-b-[14px]">
                  <Image
                    src={DISHA_PORTRAIT_IMAGE}
                    alt={copy.portraitAlt}
                    fill
                    priority
                    quality={92}
                    sizes="210px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="min-w-0 flex-1 text-center md:text-left">
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <LotusEmblem className="h-5 w-7 text-gold-bronze" />
                <span className="text-[13.5px] font-semibold tracking-wide text-gold-ink">
                  {copy.eyebrow}
                </span>
              </div>
              <h1 className="mt-2 font-heading text-[30px] font-bold leading-tight text-brand sm:text-[38px] lg:text-[42px]">
                {copy.pageTitle}
              </h1>
              <p className="mt-2 font-heading text-[18px] font-semibold text-ink sm:text-[20px]">
                {copy.name}
              </p>
              <p className="mt-2.5 max-w-[650px] text-[15.5px] leading-relaxed text-muted">
                {copy.pageSubtitle}
              </p>
              <div className="mt-5 flex justify-center md:justify-start">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-6 py-2.5 text-[15px] font-semibold text-on-primary shadow-sm transition-colors hover:bg-brand-hover"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px] text-gold-light" />
                  <span>{copy.whatsappCta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {copy.kathas.map((katha) => (
            <article
              key={katha.id}
              className="rounded-2xl border border-line bg-surface p-6 shadow-soft transition-colors hover:border-gold-bronze/60"
            >
              <LotusEmblem className="h-6 w-8 text-gold-bronze" />
              <h2 className="mt-3 font-heading text-[20px] font-bold leading-snug text-brand">
                {katha.title}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                {katha.shortDesc}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
