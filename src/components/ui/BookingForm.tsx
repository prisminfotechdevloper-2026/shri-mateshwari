"use client";

import { useState } from "react";
import { Check, CheckCircle2, Copy } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteContent } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Lang } from "@/lib/i18n";

interface BookingFormProps {
  lang: Lang;
  sourceLabel?: string;
  defaultService?: string;
}

const BOOKING_COPY = {
  hi: {
    services: [
      "हवन पूजा",
      "अनुष्ठान सेवा",
      "कुंडली एवं ज्योतिष परामर्श",
      "शांति पाठ एवं जाप",
      "श्रीमद्भागवत कथा",
      "शिव महापुराण / श्रीराम कथा",
      "नानी बाई रो मायरो",
      "वास्तु परामर्श एवं गृह प्रवेश",
    ],
    nameLabel: "पूरा नाम *",
    namePlaceholder: "आपका नाम",
    nameError: "कृपया अपना पूरा नाम दर्ज करें।",
    phoneLabel: "मोबाइल नंबर *",
    phonePlaceholder: "10 अंकों का नंबर",
    phoneError: "कृपया कम से कम 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।",
    serviceLabel: "सेवा चुनें *",
    dateLabel: "पसंदीदा तिथि (वैकल्पिक)",
    cityLabel: "शहर / स्थान (वैकल्पिक)",
    cityPlaceholder: "उदा. झालावाड़, राजस्थान",
    notesLabel: "अतिरिक्त विवरण (वैकल्पिक)",
    notesPlaceholder: "गोत्र या पूजा से जुड़ी आवश्यक जानकारी",
    successMsg: "आपका अनुरोध WhatsApp पर खुल गया है। पंडित जी से पुष्टि होने के बाद ही बुकिंग अंतिम मानी जाएगी।",
    copiedLabel: "संदेश कॉपी हो गया",
    copyLabel: "WhatsApp नहीं खुला? संदेश कॉपी करें",
    submitLabel: "बुकिंग अनुरोध भेजें",
    privacyNote: "हम केवल संपर्क व संकल्प हेतु आवश्यक जानकारी ही लेते हैं।",
  },
  en: {
    services: [
      "Havan Puja",
      "Anushthan Seva",
      "Kundli Consultation",
      "Shanti Path & Jaap",
      "Shrimad Bhagwat Katha",
      "Shiv Mahapuran / Shriram Katha",
      "Nani Bai Ro Mayro",
      "Vastu Consultation & Griha Pravesh",
    ],
    nameLabel: "Full Name *",
    namePlaceholder: "Enter your name",
    nameError: "Please enter your full name.",
    phoneLabel: "Mobile Number *",
    phonePlaceholder: "+91 98XXXXXXXX",
    phoneError: "Please enter a valid 10-digit mobile number.",
    serviceLabel: "Select Service *",
    dateLabel: "Preferred Date (Optional)",
    cityLabel: "City / Location (Optional)",
    cityPlaceholder: "e.g. Jhalawar, Rajasthan",
    notesLabel: "Additional Details (Optional)",
    notesPlaceholder: "Share your gotra or ritual requirements",
    successMsg: "Your request has opened in WhatsApp. Booking is confirmed only after Pandit Ji reviews and accepts the date.",
    copiedLabel: "Message copied",
    copyLabel: "No WhatsApp? Copy message",
    submitLabel: "Send Booking Request",
    privacyNote: "Information is used solely to coordinate your ritual enquiry.",
  },
};

function BookingStatus({
  message,
  copied,
  copiedLabel,
  copyLabel,
  onCopy,
}: {
  message: string;
  copied: boolean;
  copiedLabel: string;
  copyLabel: string;
  onCopy: () => void;
}) {
  return (
    <div
      role="status"
      className="rounded-xl border border-[#8B6F47]/40 bg-[#FAF6ED] px-4 py-3 space-y-2.5 text-[13px] text-[#44403C]"
    >
      <div className="flex items-start gap-2.5">
        <CheckCircle2 className="w-4 h-4 text-[#5A0E17] shrink-0 mt-0.5" />
        <p>{message}</p>
      </div>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#8B6F47]/40 bg-[#FFFFFF] px-3.5 py-1.5 text-[12px] font-semibold text-[#5A0E17] hover:border-[#5A0E17] transition-colors cursor-pointer"
      >
        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
        <span>{copied ? copiedLabel : copyLabel}</span>
      </button>
    </div>
  );
}

export default function BookingForm({
  lang,
  sourceLabel = "website",
  defaultService,
}: BookingFormProps) {
  const t = siteContent[lang];
  const copy = BOOKING_COPY[lang];

  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: defaultService || copy.services[0],
    date: "",
    city: "",
    notes: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildMessage = () =>
    (lang === "hi"
      ? [
          `नमस्ते पंडित जी, ${sourceLabel} से पूजा बुकिंग अनुरोध:`,
          `नाम: ${form.name.trim()}`,
          `मोबाइल: ${form.phone.trim()}`,
          `सेवा: ${form.service}`,
          `पसंदीदा तिथि: ${form.date || "-"}`,
          `शहर / स्थान: ${form.city.trim() || "-"}`,
          `विवरण: ${form.notes.trim() || "-"}`,
        ]
      : [
          `Namaste Pandit Ji, booking request from ${sourceLabel}:`,
          `Full Name: ${form.name.trim()}`,
          `Mobile: ${form.phone.trim()}`,
          `Service: ${form.service}`,
          `Preferred Date: ${form.date || "-"}`,
          `City / Location: ${form.city.trim() || "-"}`,
          `Additional Details: ${form.notes.trim() || "-"}`,
        ]
    ).join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (form.name.trim().length < 2) return setError(copy.nameError);
    if (form.phone.replace(/\D/g, "").length < 10) return setError(copy.phoneError);

    setSubmitted(true);
    window.open(buildWhatsAppUrl(t.whatsappNumber, buildMessage()), "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    "w-full h-[48px] rounded-xl border border-[#8B6F47]/30 bg-[#FFFFFF] px-4 text-[15px] text-[#1A1A1A] placeholder:text-[#756B60]/70 transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30";
  const labelClass = "block text-[13px] font-medium text-[#44403C] mb-1.5";
  const idPrefix = sourceLabel.replace(/\s+/g, "-").toLowerCase();

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`bf-name-${idPrefix}`} className={labelClass}>{copy.nameLabel}</label>
          <input
            id={`bf-name-${idPrefix}`}
            type="text"
            required
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              setSubmitted(false);
            }}
            placeholder={copy.namePlaceholder}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`bf-phone-${idPrefix}`} className={labelClass}>{copy.phoneLabel}</label>
          <input
            id={`bf-phone-${idPrefix}`}
            type="tel"
            required
            value={form.phone}
            onChange={(e) => {
              setForm({ ...form, phone: e.target.value });
              setSubmitted(false);
            }}
            placeholder={copy.phonePlaceholder}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`bf-service-${idPrefix}`} className={labelClass}>{copy.serviceLabel}</label>
          <select
            id={`bf-service-${idPrefix}`}
            value={form.service}
            onChange={(e) => {
              setForm({ ...form, service: e.target.value });
              setSubmitted(false);
            }}
            className={inputClass}
          >
            {copy.services.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`bf-date-${idPrefix}`} className={labelClass}>{copy.dateLabel}</label>
          <input
            id={`bf-date-${idPrefix}`}
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`bf-city-${idPrefix}`} className={labelClass}>{copy.cityLabel}</label>
        <input
          id={`bf-city-${idPrefix}`}
          type="text"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          placeholder={copy.cityPlaceholder}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={`bf-notes-${idPrefix}`} className={labelClass}>{copy.notesLabel}</label>
        <textarea
          id={`bf-notes-${idPrefix}`}
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder={copy.notesPlaceholder}
          className="w-full rounded-xl border border-[#8B6F47]/30 bg-[#FFFFFF] px-4 py-3 text-[15px] text-[#1A1A1A] placeholder:text-[#756B60]/70 transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-[#5A0E17]/30 bg-[#5A0E17]/5 px-4 py-2.5 text-[13px] font-medium text-[#5A0E17]">
          {error}
        </p>
      )}

      {submitted && (
        <BookingStatus
          message={copy.successMsg}
          copied={copied}
          copiedLabel={copy.copiedLabel}
          copyLabel={copy.copyLabel}
          onCopy={handleCopy}
        />
      )}

      <button
        type="submit"
        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[15px] font-semibold px-6 py-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17]"
      >
        <WhatsAppIcon className="w-4.5 h-4.5" />
        <span>{copy.submitLabel}</span>
      </button>

      <p className="text-[12px] text-[#756B60] text-center">{copy.privacyNote}</p>
    </form>
  );
}
