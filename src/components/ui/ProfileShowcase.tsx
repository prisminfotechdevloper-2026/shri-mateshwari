import type { ComponentType } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

type IconComponent = ComponentType<{ className?: string }>;
import SafeImage from "@/components/ui/SafeImage";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MandalaWatermark from "@/components/ui/MandalaWatermark";

export interface ProfileHighlight {
  num: string;
  title: string;
  desc: string;
}

interface ProfileCta {
  label: string;
  href: string;
  external?: boolean;
  variant?: "maroon" | "gold";
  icon?: IconComponent;
}

interface ProfileShowcaseProps {
  badge: string;
  meta?: string;
  name: string;
  role: string;
  dropCap: string;
  paragraphs: string[];
  highlights: ProfileHighlight[];
  imageSrc: string;
  imageFallback: string;
  imageAlt: string;
  captionTitle: string;
  captionSubtitle: string;
  imageSide?: "left" | "right";
  surface?: "ivory" | "white";
  primaryCta: ProfileCta & { icon: IconComponent };
  secondaryCta: ProfileCta;
  captionAction: {
    href: string;
    label: string;
    external?: boolean;
    icon?: IconComponent;
  };
}

function ActionButton({
  cta,
  className,
}: {
  cta: ProfileCta & { icon: IconComponent };
  className: string;
}) {
  const Icon = cta.icon;
  const iconClass = cta.variant === "gold" ? "" : "text-[#D4AF37]";
  const inner = (
    <>
      <Icon className={`w-4 h-4 ${iconClass}`} />
      <span>{cta.label}</span>
      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
    </>
  );

  if (cta.external) {
    return (
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-2 rounded-full text-[14px] font-semibold px-6 py-3 transition-[transform,filter,background-color,box-shadow] ${className}`}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link
      href={cta.href}
      className={`group inline-flex items-center gap-2 rounded-full text-[14px] font-semibold px-6 py-3 transition-[transform,filter,background-color,box-shadow] ${className}`}
    >
      {inner}
    </Link>
  );
}

function ProfilePortrait({
  isImageLeft,
  imageSrc,
  imageFallback,
  imageAlt,
  captionTitle,
  captionSubtitle,
  captionAction,
}: Pick<
  ProfileShowcaseProps,
  | "imageSrc"
  | "imageFallback"
  | "imageAlt"
  | "captionTitle"
  | "captionSubtitle"
  | "captionAction"
> & { isImageLeft: boolean }) {
  const CaptionIcon = captionAction.icon ?? WhatsAppIcon;
  const badgeBtnClass =
    "w-10 h-10 rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] flex items-center justify-center shrink-0 transition-transform hover:scale-105";

  return (
    <ScrollReveal
      delayMs={100}
      className={`lg:col-span-5 ${
        isImageLeft ? "order-1" : "order-1 lg:order-2"
      }`}
    >
      <div
        className={`relative max-w-md mx-auto ${
          isImageLeft ? "lg:mx-0" : "lg:ml-auto"
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute -inset-3 rounded-[30px] border border-[#D4AF37]/45 translate-y-2.5 pointer-events-none ${
            isImageLeft ? "-translate-x-2" : "translate-x-2"
          }`}
        />
        <div className="relative rounded-[24px] overflow-hidden border border-[#8B6F47]/30 bg-[#1A0406] aspect-[3/4] shadow-[0_24px_55px_rgba(43,6,9,0.18)] group">
          <SafeImage
            src={imageSrc}
            fallbackSrc={imageFallback}
            alt={imageAlt}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A0406]/92 via-[#1A0406]/55 to-transparent px-5 pt-14 pb-4 flex items-end justify-between gap-3">
            <div className="space-y-0.5">
              <p className="font-heading text-[18px] font-semibold text-[#FAF6ED] leading-tight">
                {captionTitle}
              </p>
              <p className="text-[12px] text-[#E9C878]">{captionSubtitle}</p>
            </div>
            {captionAction.external ? (
              <a
                href={captionAction.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={captionAction.label}
                className={badgeBtnClass}
              >
                <CaptionIcon className="w-4 h-4" />
              </a>
            ) : (
              <Link
                href={captionAction.href}
                aria-label={captionAction.label}
                className={badgeBtnClass}
              >
                <CaptionIcon className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function ProfileShowcase({
  badge,
  meta,
  name,
  role,
  dropCap,
  paragraphs,
  highlights,
  imageSrc,
  imageFallback,
  imageAlt,
  captionTitle,
  captionSubtitle,
  imageSide = "right",
  surface = "ivory",
  primaryCta,
  secondaryCta,
  captionAction,
}: ProfileShowcaseProps) {
  const isImageLeft = imageSide === "left";
  const isWhite = surface === "white";
  const SecondaryIcon = secondaryCta.icon;

  const primaryBtnClass =
    primaryCta.variant === "gold"
      ? "bg-gradient-to-r from-[#F3D992] via-[#E9C878] to-[#D4AF37] hover:brightness-105 text-[#1A1A1A] shadow-[0_10px_24px_rgba(212,175,55,0.28)]"
      : "bg-[#5A0E17] hover:bg-[#3A080C] text-[#FAF6ED] shadow-[0_10px_24px_rgba(90,14,23,0.18)]";

  return (
    <section
      className={`relative w-full overflow-hidden py-8 sm:py-10 lg:py-12 ${
        isWhite ? "bg-[#FFFFFF] border-y border-[#8B6F47]/15" : "bg-[#FAF6ED]"
      }`}
    >
      <MandalaWatermark
        className={`pointer-events-none select-none absolute w-[320px] h-[320px] opacity-[0.06] animate-mandala-slow ${
          isImageLeft ? "-right-28 bottom-10" : "-left-28 top-10"
        }`}
        stroke="#8B6F47"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        <ScrollReveal
          className={`lg:col-span-7 space-y-5 ${
            isImageLeft ? "order-2" : "order-2 lg:order-1"
          }`}
        >
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-2 rounded-full border border-[#8B6F47]/35 px-3.5 py-1 text-[10.5px] font-eyebrow font-semibold text-[#5A0E17] ${
                  isWhite ? "bg-[#FAF6ED]" : "bg-[#FFFFFF]"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                {badge}
              </span>
              {meta && (
                <span className="text-[12.5px] text-[#756B60] font-medium">
                  {meta}
                </span>
              )}
            </div>

            <h2 className="font-heading text-[32px] sm:text-[42px] lg:text-[44px] font-semibold leading-[1.14] text-[#5A0E17]">
              {name}
            </h2>
            <p className="text-[15px] sm:text-[16px] font-medium text-[#8B6F47]">
              {role}
            </p>
          </div>

          <div className="space-y-3.5 text-[15.5px] sm:text-[16px] leading-[1.78] text-[#44403C]">
            {paragraphs.map((text, idx) => (
              <p key={text.slice(0, 28)}>
                {idx === 0 && (
                  <span className="float-left mr-2.5 mt-1 font-heading text-[46px] leading-[0.82] font-semibold text-[#5A0E17]">
                    {dropCap}
                  </span>
                )}
                {text}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#8B6F47]/25">
            {highlights.map((item) => (
              <div key={item.num} className="space-y-1">
                <span className="font-heading text-[22px] font-semibold text-[#D4AF37] leading-none block">
                  {item.num}
                </span>
                <h3 className="font-heading text-[16.5px] font-semibold text-[#5A0E17]">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-[1.58] text-[#756B60]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <ActionButton cta={primaryCta} className={primaryBtnClass} />
            <a
              href={secondaryCta.href}
              {...(secondaryCta.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5A0E17] border-b-2 border-[#D4AF37] pb-0.5 hover:text-[#8B6F47] transition-colors"
            >
              {SecondaryIcon && <SecondaryIcon className="w-3.5 h-3.5" />}
              <span>{secondaryCta.label}</span>
            </a>
          </div>
        </ScrollReveal>

        <ProfilePortrait
          isImageLeft={isImageLeft}
          imageSrc={imageSrc}
          imageFallback={imageFallback}
          imageAlt={imageAlt}
          captionTitle={captionTitle}
          captionSubtitle={captionSubtitle}
          captionAction={captionAction}
        />
      </div>
    </section>
  );
}
