"use client";

import { useState } from "react";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  ExternalLink,
  Flame,
} from "lucide-react";
import type { ContactPageContent, InquiryCategory } from "@/lib/contact-data";
import { CONTACT_NUMBERS } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { LotusEmblem } from "@/components/ui/VedicIcons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface UnifiedContactFormProps {
  lang: Lang;
  copy: ContactPageContent["form"];
}

function CategoryIcon({ id }: { id: InquiryCategory["id"] }) {
  switch (id) {
    case "havan":
      return <Flame aria-hidden="true" className="h-4 w-4 shrink-0" />;
    case "puja":
      return <LotusEmblem className="h-4 w-5 shrink-0" />;
    case "katha":
      return <BookOpen aria-hidden="true" className="h-4 w-4 shrink-0" />;
    case "astrology":
      return <Compass aria-hidden="true" className="h-4 w-4 shrink-0" />;
  }
}

/**
 * Single smart categorized booking & inquiry form.
 * Uses index-based state so live Hindi/EN toggling always stays synchronized.
 */
export function UnifiedContactForm({ lang, copy }: UnifiedContactFormProps) {
  const [catIndex, setCatIndex] = useState(0);
  const [serviceIndex, setServiceIndex] = useState(0);
  const [modeIndex, setModeIndex] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [city, setCity] = useState("");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const activeCategory = copy.categories[catIndex] ?? copy.categories[0];
  const safeServiceIndex =
    serviceIndex < activeCategory.services.length ? serviceIndex : 0;
  const safeModeIndex = modeIndex < activeCategory.modes.length ? modeIndex : 0;

  function handleCategoryChange(nextIdx: number) {
    setCatIndex(nextIdx);
    setServiceIndex(0);
    setModeIndex(0);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};

    const cleanName = name.trim();
    const digitsOnly = phone.replace(/\D/g, "");
    const localDigits =
      digitsOnly.length === 12 && digitsOnly.startsWith("91")
        ? digitsOnly.slice(2)
        : digitsOnly;

    if (cleanName.length < 2) {
      nextErrors.name = copy.errors.name;
    }
    if (localDigits.length !== 10) {
      nextErrors.phone = copy.errors.phone;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const selectedService = activeCategory.services[safeServiceIndex];
    const selectedMode = activeCategory.modes[safeModeIndex];

    const lines =
      lang === "hi"
        ? [
            `नमस्कार आचार्य जी, [${activeCategory.label}] हेतु अनुरोध:`,
            `नाम: ${cleanName}`,
            `मोबाइल: ${localDigits}`,
            `सेवा/विषय: ${selectedService}`,
            `माध्यम: ${selectedMode}`,
            activeCategory.showDate && date ? `संभावित तिथि: ${date}` : "",
            city.trim() ? `शहर/स्थान: ${city.trim()}` : "",
            details.trim() ? `विवरण/संदेश: ${details.trim()}` : "",
          ]
        : [
            `Namaskar Acharya Ji, request regarding [${activeCategory.label}]:`,
            `Name: ${cleanName}`,
            `Mobile: ${localDigits}`,
            `Service/Topic: ${selectedService}`,
            `Mode: ${selectedMode}`,
            activeCategory.showDate && date ? `Preferred Date: ${date}` : "",
            city.trim() ? `City/Location: ${city.trim()}` : "",
            details.trim() ? `Details/Message: ${details.trim()}` : "",
          ];

    const url = buildWhatsAppUrl(
      CONTACT_NUMBERS.whatsappDigits,
      lines.filter(Boolean).join("\n")
    );
    setReadyUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "min-h-12 w-full rounded-xl border border-control/55 bg-surface px-3.5 py-2.5 text-[15px] leading-[1.5] text-ink placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-gold/40";
  const labelClass = "mb-1.5 block text-[13.5px] font-semibold leading-[1.4] text-brand-deep";

  return (
    <div
      id="booking"
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-gold-bronze/45 bg-surface shadow-soft"
    >
      {/* Forest Header Band */}
      <div className="bg-gradient-forest px-5 py-5 text-on-dark sm:px-7 sm:py-6">
        <span className={`inline-flex items-center gap-1.5 text-[12px] font-bold leading-[1.4] text-gold-light ${lang === "en" ? "tracking-wider uppercase" : ""}`}>
          <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
          <span>{copy.eyebrow}</span>
        </span>
        <h2 className="mt-1.5 font-heading text-[23px] font-bold leading-[1.38] sm:text-[28px]">
          {copy.title}
        </h2>
        <p className="mt-1.5 max-w-[650px] text-[14px] leading-relaxed text-on-dark/82 sm:text-[14.5px]">
          {copy.subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5 p-5 sm:p-7">
        {/* Step 1: Category Pill Selector */}
        <div>
          <span className={labelClass}>{copy.categoryLabel}</span>
          <div
            role="radiogroup"
            aria-label={copy.categoryLabel}
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          >
            {copy.categories.map((cat, idx) => {
              const isSelected = idx === catIndex;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleCategoryChange(idx)}
                  className={`flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-center text-[13px] font-semibold leading-[1.4] transition-colors sm:text-[13.5px] ${
                    isSelected
                      ? "border-brand bg-brand text-gold-light shadow-xs"
                      : "border-gold-bronze/40 bg-surface-alt/45 text-brand-deep hover:border-brand/60 hover:bg-surface-alt"
                  }`}
                >
                  <CategoryIcon id={cat.id} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Category-Specific Service & Mode */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="unified-service" className={labelClass}>
              {copy.serviceLabel}
            </label>
            <select
              id="unified-service"
              value={safeServiceIndex}
              onChange={(e) => setServiceIndex(Number(e.target.value))}
              className={inputClass}
            >
              {activeCategory.services.map((option, idx) => (
                <option key={option} value={idx}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="unified-mode" className={labelClass}>
              {copy.modeLabel}
            </label>
            <select
              id="unified-mode"
              value={safeModeIndex}
              onChange={(e) => setModeIndex(Number(e.target.value))}
              className={inputClass}
            >
              {activeCategory.modes.map((option, idx) => (
                <option key={option} value={idx}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Contact Details */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="unified-name" className={labelClass}>
              {copy.fullNameLabel} <span className="text-negative">*</span>
            </label>
            <input
              id="unified-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={copy.fullNamePlaceholder}
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "unified-name-err" : undefined}
              className={inputClass}
            />
            {errors.name && (
              <p
                id="unified-name-err"
                role="alert"
                className="mt-1 text-[12.5px] font-medium text-negative"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="unified-phone" className={labelClass}>
              {copy.phoneLabel} <span className="text-negative">*</span>
            </label>
            <input
              id="unified-phone"
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={copy.phonePlaceholder}
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "unified-phone-err" : undefined}
              className={inputClass}
            />
            {errors.phone && (
              <p
                id="unified-phone-err"
                role="alert"
                className="mt-1 text-[12.5px] font-medium text-negative"
              >
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Date (contextual for rituals/kathas) & City */}
        <div
          className={`grid grid-cols-1 gap-4 ${
            activeCategory.showDate ? "sm:grid-cols-2" : ""
          }`}
        >
          {activeCategory.showDate && (
            <div>
              <label htmlFor="unified-date" className={labelClass}>
                {copy.dateLabel}
              </label>
              <input
                id="unified-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label htmlFor="unified-city" className={labelClass}>
              {copy.cityLabel}
            </label>
            <input
              id="unified-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={copy.cityPlaceholder}
              autoComplete="address-level2"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="unified-details" className={labelClass}>
            {copy.detailsLabel}
          </label>
          <textarea
            id="unified-details"
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder={activeCategory.detailsPlaceholder}
            className="w-full rounded-xl border border-control/55 bg-surface px-3.5 py-3 text-[15px] leading-[1.6] text-ink placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-gold px-6 py-3 text-[15.5px] font-bold text-brand-deep shadow-sm transition-opacity hover:opacity-95"
        >
          <WhatsAppIcon className="h-[19px] w-[19px] shrink-0 text-brand-deep" />
          <span>{copy.submitLabel}</span>
        </button>

        {readyUrl && (
          <div
            role="status"
            className="rounded-xl border border-positive/35 bg-[#EEF7F1] p-4 text-[13.5px] text-ink"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-positive"
              />
              <div>
                <p className="font-bold text-positive">{copy.successTitle}</p>
                <p className="mt-1 leading-relaxed text-ink/85">
                  {copy.successNote}
                </p>
                <a
                  href={readyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 font-semibold text-brand underline underline-offset-4 hover:text-gold-ink"
                >
                  <span>{copy.reopenLabel}</span>
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
