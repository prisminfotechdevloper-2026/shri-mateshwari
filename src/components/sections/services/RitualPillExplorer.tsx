"use client";

import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Briefcase,
  Coins,
  Compass,
  Crown,
  Flame,
  GraduationCap,
  Hand,
  Home,
  Landmark,
  MapPin,
  Orbit,
  Phone,
  Scale,
  Shield,
  Smile,
  Star,
  Sun,
} from "lucide-react";
import { CONTACT_NUMBERS } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";
import type {
  RitualDetailItem,
  RitualIconKey,
  RitualTabGroup,
} from "@/lib/services-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  RitualProcessTimeline,
  type TimelineStep,
} from "@/components/sections/services/RitualProcessTimeline";
import { LotusEmblem } from "@/components/ui/VedicIcons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface DetailLabels {
  highlightsTitle: string;
  modeTitle: string;
  ctaWhatsapp: string;
  ctaCall: string;
  selectHint: string;
}

interface RitualPillExplorerProps {
  lang: Lang;
  /** Optional segmented tabs (used for Havan / Puja / Astrology). */
  tabs?: readonly RitualTabGroup[];
  /** Direct flat items list (used for Das Mahavidya 10-form grid). */
  items?: readonly RitualDetailItem[];
  defaultSelectedId?: string;
  detailLabels: DetailLabels;
  /** Switches surface styling slightly when rendered on the dark forest band. */
  variant?: "light" | "forest";
  featuredBadge?: string;
}

function RitualIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: RitualIconKey;
  className?: string;
}) {
  switch (icon) {
    case "flame":
      return <Flame aria-hidden="true" className={className} />;
    case "shield":
      return <Shield aria-hidden="true" className={className} />;
    case "scale":
      return <Scale aria-hidden="true" className={className} />;
    case "landmark":
      return <Landmark aria-hidden="true" className={className} />;
    case "coins":
      return <Coins aria-hidden="true" className={className} />;
    case "briefcase":
      return <Briefcase aria-hidden="true" className={className} />;
    case "home":
      return <Home aria-hidden="true" className={className} />;
    case "book":
      return <BookOpen aria-hidden="true" className={className} />;
    case "compass":
      return <Compass aria-hidden="true" className={className} />;
    case "sun":
      return <Sun aria-hidden="true" className={className} />;
    case "orbit":
      return <Orbit aria-hidden="true" className={className} />;
    case "hand":
      return <Hand aria-hidden="true" className={className} />;
    case "smile":
      return <Smile aria-hidden="true" className={className} />;
    case "lotus":
      return <LotusEmblem className={className} />;
    case "graduation":
      return <GraduationCap aria-hidden="true" className={className} />;
    case "crown":
      return <Crown aria-hidden="true" className={className} />;
    case "star":
      return <Star aria-hidden="true" className={className} />;
  }
}

/**
 * Builds a clean 4-step Vedic process timeline from each ritual's real highlights & availability mode.
 */
function buildTimelineSteps(
  item: RitualDetailItem,
  lang: Lang,
  isConsultation: boolean
): TimelineStep[] {
  if (isConsultation) {
    const titles =
      lang === "hi"
        ? [
            "परामर्श संकल्प व विवरण",
            "मुख्य शास्त्रीय अध्ययन",
            "योग व मार्गदर्शन चर्चा",
            "उपाय व परामर्श माध्यम",
          ]
        : [
            "Consultation Details",
            "Core Shastric Study",
            "Yoga & Guidance Review",
            "Remedies & Mode",
          ];

    return [
      {
        number: "01",
        title: titles[0],
        detail: item.highlights[0] ?? item.description,
      },
      {
        number: "02",
        title: titles[1],
        detail: item.highlights[1] ?? item.description,
      },
      {
        number: "03",
        title: titles[2],
        detail: item.highlights[2] ?? item.description,
      },
      {
        number: "04",
        title: titles[3],
        detail:
          lang === "hi"
            ? `${item.mode} के माध्यम से व्यक्तिगत एवं गोपनीय संवाद द्वारा मार्गदर्शन।`
            : `Personalized, confidential guidance conducted via ${item.mode}.`,
      },
    ];
  }

  const titles =
    lang === "hi"
      ? [
          "संकल्प एवं पूर्व विधान",
          "मुख्य मंत्र जाप व आवाहन",
          "विशेष आहुति व पूर्णाहुति",
          "उपलब्ध माध्यम व आशीर्वाद",
        ]
      : [
          "Sankalp & Preparation",
          "Mantra Jaap & Invocation",
          "Special Aahuti & Purnahuti",
          "Participation & Blessings",
        ];

  return [
    {
      number: "01",
      title: titles[0],
      detail: item.highlights[0] ?? item.description,
    },
    {
      number: "02",
      title: titles[1],
      detail: item.highlights[1] ?? item.description,
    },
    {
      number: "03",
      title: titles[2],
      detail: item.highlights[2] ?? item.description,
    },
    {
      number: "04",
      title: titles[3],
      detail:
        lang === "hi"
          ? `यह अनुष्ठान ${item.mode} द्वारा श्रद्धा और शास्त्रोक्त विधि से सम्पन्न कराया जाता है।`
          : `Performed with devotion and shastric vidhi through ${item.mode}.`,
    },
  ];
}

/**
 * Interactive 2-column pill-card ritual selector paired with an editorial
 * step-by-step vertical timeline detail folio directly underneath.
 */
export function RitualPillExplorer({
  lang,
  tabs,
  items,
  defaultSelectedId,
  detailLabels,
  variant = "light",
  featuredBadge,
}: RitualPillExplorerProps) {
  const isForest = variant === "forest";
  const initialTabId = tabs?.[0]?.id ?? "";
  const [activeTabId, setActiveTabId] = useState(initialTabId);

  const visibleItems = tabs
    ? (tabs.find((t) => t.id === activeTabId)?.items ?? tabs[0].items)
    : (items ?? []);

  const initialSelected =
    defaultSelectedId && visibleItems.some((i) => i.id === defaultSelectedId)
      ? defaultSelectedId
      : (visibleItems[0]?.id ?? "");

  const [selectedId, setSelectedId] = useState(initialSelected);
  const gridRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const activeItem =
    visibleItems.find((i) => i.id === selectedId) ?? visibleItems[0];

  function handleTabChange(tab: RitualTabGroup) {
    setActiveTabId(tab.id);
    setSelectedId(tab.items[0]?.id ?? "");
  }

  function prefersReducedMotion() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function handleSelect(id: string) {
    setSelectedId(id);
    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    // Defer slightly so React commits the newly selected ritual content before scrolling
    window.requestAnimationFrame(() => {
      if (detailRef.current) {
        detailRef.current.scrollIntoView({
          behavior,
          block: "start",
        });
        detailRef.current.focus({ preventScroll: true });
      }
    });
  }

  function scrollBackToGrid() {
    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    gridRef.current?.scrollIntoView({
      behavior,
      block: "start",
    });
  }

  if (!activeItem) return null;

  const isConsultation = activeTabId === "astrology";
  const timelineSteps = buildTimelineSteps(activeItem, lang, isConsultation);
  const timelineHeading = isConsultation
    ? lang === "hi"
      ? "परामर्श प्रक्रिया"
      : "Consultation Process"
    : lang === "hi"
      ? "संपूर्ण वैदिक प्रक्रिया"
      : "Complete Vedic Process";
  const stepCountLabel =
    lang === "hi"
      ? `${timelineSteps.length} चरण`
      : `${timelineSteps.length} Steps`;

  const whatsappHref = buildWhatsAppUrl(
    CONTACT_NUMBERS.whatsappDigits,
    activeItem.whatsappMsg
  );

  return (
    <div>
      {/* Optional Category Segmented Tabs */}
      {tabs && tabs.length > 1 && (
        <div
          role="tablist"
          aria-label="Service categories"
          className="mb-6 flex flex-wrap items-center justify-center gap-2 sm:mb-7 sm:gap-2.5"
        >
          {tabs.map((tab) => {
            const isTabActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isTabActive}
                onClick={() => handleTabChange(tab)}
                className={`min-h-10 rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors sm:px-5 sm:text-[14.5px] ${
                  isTabActive
                    ? "bg-brand text-on-primary shadow-sm"
                    : "border border-gold-bronze/45 bg-surface text-brand-deep hover:border-brand/60 hover:bg-surface-alt"
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>
      )}

      {/* Pill-Card Grid: 2 columns on mobile/tablet, 3 on wide desktop */}
      <div
        ref={gridRef}
        className="grid scroll-mt-24 grid-cols-2 gap-2.5 sm:gap-3.5 xl:grid-cols-3"
      >
        {visibleItems.map((item) => {
          const isSelected = item.id === activeItem.id;

          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelect(item.id)}
              className={`group flex min-h-[60px] w-full items-center gap-2 rounded-2xl border px-2.5 py-2.5 text-left transition-[background-color,border-color,color,box-shadow] duration-200 sm:min-h-[66px] sm:gap-3.5 sm:rounded-full sm:px-3.5 sm:py-3 ${
                isForest
                  ? isSelected
                    ? "border-gold bg-gradient-gold text-brand-deep shadow-lg"
                    : "border-gold/30 bg-brand-deep/55 text-on-dark hover:border-gold/65 hover:bg-brand-deep/80"
                  : isSelected
                    ? "border-brand bg-gradient-forest text-on-dark shadow-soft"
                    : "border-gold-bronze/45 bg-surface text-ink hover:border-brand/55 hover:bg-surface-alt/55"
              }`}
            >
              {/* Left Circular Icon Disc */}
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors sm:h-11 sm:w-11 ${
                  isForest
                    ? isSelected
                      ? "bg-brand-deep text-gold-light"
                      : "border border-gold/45 bg-brand text-gold-light"
                    : isSelected
                      ? "border border-gold/75 bg-brand-deep/70 text-gold-light"
                      : "bg-brand text-on-primary"
                }`}
              >
                <RitualIcon icon={item.icon} className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
              </span>

              {/* Middle Title & Subtitle */}
              <span className="min-w-0 flex-1">
                <span
                  className={`block break-words font-heading text-[12px] font-bold leading-[1.4] min-[390px]:text-[12.5px] sm:text-[14.5px] lg:text-[15px] ${
                    isForest
                      ? isSelected
                        ? "text-brand-deep"
                        : "text-on-dark"
                      : isSelected
                        ? "text-on-dark"
                        : "text-ink"
                  }`}
                >
                  {item.title}
                </span>
                <span
                  className={`mt-0.5 block break-words text-[10.5px] font-medium leading-[1.42] sm:text-[12.5px] ${
                    isForest
                      ? isSelected
                        ? "text-brand-deep/85"
                        : "text-gold-light/90"
                      : isSelected
                        ? "text-gold-light"
                        : "text-gold-ink"
                  }`}
                >
                  {item.subtitle}
                </span>
              </span>

              {/* Right Circular Arrow */}
              <span
                aria-hidden="true"
                className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors sm:flex sm:h-9 sm:w-9 ${
                  isForest
                    ? isSelected
                      ? "border-brand-deep/35 bg-brand-deep/10 text-brand-deep"
                      : "border-gold/40 text-gold-light group-hover:border-gold"
                    : isSelected
                      ? "border-gold/75 text-gold-light"
                      : "border-gold-bronze/55 text-brand group-hover:border-brand"
                }`}
              >
                {isSelected ? (
                  <ArrowDown className="h-3 w-3 sm:h-4 sm:w-4" />
                ) : (
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Editorial Open Detail Folio with Interactive Step-by-Step Timeline */}
      <div
        ref={detailRef}
        tabIndex={-1}
        aria-live="polite"
        className={`mt-6 scroll-mt-24 rounded-2xl border p-5 shadow-soft outline-none focus-visible:ring-2 focus-visible:ring-gold sm:mt-8 sm:p-7 lg:p-9 ${
          isForest
            ? "border-gold/55 bg-canvas text-ink"
            : "border-gold-bronze/40 bg-canvas text-ink"
        }`}
      >
        {/* Clean Editorial Header (Gold Eyebrow + Forest Title + Back-to-options button) */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-[760px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`text-[13px] font-bold leading-[1.4] text-gold-ink sm:text-[13.5px] ${lang === "en" ? "tracking-wide" : ""}`}>
                {activeItem.subtitle}
              </span>
              {activeItem.featured && featuredBadge && (
                <span className="rounded-full border border-gold-bronze/40 bg-surface-alt px-2.5 py-0.5 text-[11px] font-bold leading-[1.4] text-brand">
                  {featuredBadge}
                </span>
              )}
            </div>

            <h3 className={`mt-1.5 font-heading text-[26px] font-bold leading-[1.35] text-brand sm:text-[32px] lg:text-[36px] ${lang === "en" ? "tracking-tight" : ""}`}>
              {activeItem.title}
            </h3>

            <p className="mt-2.5 text-[15px] leading-[1.78] text-ink/90 sm:text-[16px]">
              {activeItem.description}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollBackToGrid}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-gold-bronze/45 bg-surface px-3.5 text-[12.5px] font-semibold text-brand transition-colors hover:border-brand hover:bg-surface-alt"
          >
            <ArrowDown
              aria-hidden="true"
              className="h-3.5 w-3.5 rotate-180"
            />
            <span>
              {lang === "hi" ? "अन्य विकल्प देखें" : "All options"}
            </span>
          </button>
        </div>

        {/* Interactive Vertical Step Timeline + Right Rail Controls */}
        <RitualProcessTimeline
          key={activeItem.id}
          heading={timelineHeading}
          steps={timelineSteps}
          stepCountLabel={stepCountLabel}
          prevLabel={lang === "hi" ? "पिछला चरण" : "Previous step"}
          nextLabel={lang === "hi" ? "अगला चरण" : "Next step"}
        />

        {/* Restrained Bottom Action & Availability Bar */}
        <div className="mt-6 flex flex-col gap-4 border-t border-gold-bronze/30 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2 text-[13.5px] font-medium text-muted sm:text-[14px]">
            <MapPin
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-gold-ink"
            />
            <span>
              <strong className="font-semibold text-brand">
                {detailLabels.modeTitle}:
              </strong>{" "}
              {activeItem.mode}
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-[14.5px] font-semibold text-on-primary shadow-sm transition-colors hover:bg-brand-hover"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-gold-light" />
              <span>{detailLabels.ctaWhatsapp}</span>
            </a>

            <a
              href={`tel:${CONTACT_NUMBERS.primaryTel}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand/40 bg-surface px-4 py-2.5 text-[14.5px] font-semibold text-brand transition-colors hover:border-brand/70 hover:bg-surface-alt"
            >
              <Phone aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span className="tabular-nums">
                {CONTACT_NUMBERS.primaryDisplay}
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
