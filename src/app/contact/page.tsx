import type { Metadata } from "next";
import { Car, Clock, ExternalLink, MapPin, Plane, Train } from "lucide-react";
import { getLang } from "@/lib/i18n";
import { siteContent } from "@/data/content";
import {
  NALKHEDA_EMBED_URL,
  NALKHEDA_MAPS_URL,
  OFFICE_MAPS_URL,
} from "@/lib/constants";
import { buildTelHref } from "@/lib/whatsapp";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import BookingForm from "@/components/ui/BookingForm";
import CopyPhoneButton from "@/components/sections/contact/CopyPhoneButton";
import Footer from "@/components/layout/Footer";

const CONTACT_COPY = {
  hi: {
    eyebrow: "सीधा संपर्क",
    title: "संपर्क एवं बुकिंग",
    subtitle: "पूजा, हवन, अनुष्ठान, कथा या वास्तु परामर्श के लिए अपना संदेश भेजें अथवा सीधे कॉल करें।",
    formEyebrow: "अनुरोध प्रपत्र",
    formTitle: "अपनी पूजा बुक करें",
    sourceLabel: "संपर्क पेज",
    officeEyebrow: "कार्यालय विवरण",
    officeTitle: "पिड़ावा कार्यालय",
    openMaps: "Google Maps पर देखें",
    hours: "प्रतिदिन: 7:00 AM – 9:00 PM",
    dirEyebrow: "तीर्थ मार्गदर्शिका",
    dirTitle: "माँ बगलामुखी मंदिर, नलखेड़ा",
    dirSub: "लखुंदर नदी के तट पर स्थित प्रमुख शक्तिपीठ — पिड़ावा कार्यालय से लगभग 35–45 किमी।",
    getDir: "रास्ता देखें",
    mapTitle: "माँ बगलामुखी मंदिर नलखेड़ा मानचित्र",
    routes: [
      {
        icon: Car,
        title: "सड़क मार्ग",
        desc: "पिड़ावा (झालावाड़) से नलखेड़ा माँ बगलामुखी मंदिर लगभग 35–45 किमी। कोटा, उज्जैन व इंदौर से सीधी सड़क सुविधा।",
      },
      { icon: Train, title: "रेल मार्ग", desc: "निकटतम प्रमुख रेलवे जंक्शन कोटा, उज्जैन और नागदा हैं।" },
      { icon: Plane, title: "हवाई मार्ग", desc: "निकटतम हवाई अड्डे इंदौर और जयपुर हैं।" },
    ],
  },
  en: {
    eyebrow: "CONTACT & BOOKING",
    title: "Connect with Pandit Ji",
    subtitle: "Send your ritual enquiry or call directly during consultation hours (7:00 AM – 9:00 PM).",
    formEyebrow: "ENQUIRY FORM",
    formTitle: "Book Your Puja & Anushthan",
    sourceLabel: "contact page",
    officeEyebrow: "DIRECT CONTACT",
    officeTitle: "Pidawa Office",
    openMaps: "Open in Google Maps",
    hours: "Daily: 7:00 AM – 9:00 PM",
    dirEyebrow: "DIRECTIONS",
    dirTitle: "Maa Baglamukhi Mandir, Nalkheda",
    dirSub: "Located along the Lakhundar river in Madhya Pradesh, roughly 35–45 km from Pidawa.",
    getDir: "Get Directions",
    mapTitle: "Maa Baglamukhi Mandir Nalkheda Map",
    routes: [
      {
        icon: Car,
        title: "By Road",
        desc: "Maa Baglamukhi Mandir in Nalkheda is roughly 35–45 km from Pidawa, with road access from Kota, Ujjain, and Indore.",
      },
      { icon: Train, title: "By Train", desc: "Nearest major rail hubs are Kota, Ujjain, and Nagda." },
      { icon: Plane, title: "By Air", desc: "Nearest airports are Indore and Jaipur." },
    ],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "संपर्क एवं बुकिंग",
        description: "पूजा, हवन, अनुष्ठान, कथा या वास्तु परामर्श की बुकिंग — 56 दरवाजा, पिड़ावा, जिला झालावाड़, राजस्थान।",
      }
    : {
        title: "Contact & Booking",
        description: "Book Vedic puja, havan, Katha, or Vastu consultation — 56 Darwaja, Pidawa, Jhalawar, Rajasthan.",
      };
}

export default async function ContactPage() {
  const lang = await getLang();
  const t = siteContent[lang];
  const copy = CONTACT_COPY[lang];

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAF6ED]">
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} />

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 w-full items-start">
        <div className="lg:col-span-7 rounded-[22px] bg-[#FFFFFF] border border-[#8B6F47]/20 p-6 sm:p-9 space-y-6">
          <div className="space-y-1">
            <p className="font-eyebrow text-[11px] font-semibold text-[#8B6F47]">{copy.formEyebrow}</p>
            <h2 className="font-heading text-[26px] sm:text-[32px] font-semibold text-[#5A0E17]">{copy.formTitle}</h2>
          </div>
          <BookingForm lang={lang} sourceLabel={copy.sourceLabel} />
        </div>

        <aside className="lg:col-span-5 rounded-[22px] bg-[#5A0E17] text-[#FAF6ED] p-7 sm:p-9 space-y-6">
          <div className="space-y-1">
            <p className="font-eyebrow text-[11px] font-semibold text-[#D4AF37]">{copy.officeEyebrow}</p>
            <h2 className="font-heading text-[24px] font-semibold">{copy.officeTitle}</h2>
          </div>

          <div className="space-y-3">
            {t.phones.map((phone) => (
              <div
                key={phone}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#FAF6ED]/8 border border-[#FAF6ED]/15 px-4 py-3"
              >
                <a
                  href={buildTelHref(phone)}
                  className="text-[15.5px] font-semibold text-[#FAF6ED] hover:text-[#D4AF37] transition-colors"
                >
                  {phone}
                </a>
                <CopyPhoneButton phone={phone} lang={lang} />
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-4 border-t border-[#FAF6ED]/15 text-[14.5px] text-[#FAF6ED]/85">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <div className="space-y-1.5">
                <p className="leading-relaxed">{t.address}</p>
                <a
                  href={OFFICE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#D4AF37] hover:text-[#E9C878]"
                >
                  <span>{copy.openMaps}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>{copy.hours}</span>
            </div>
          </div>
        </aside>
      </section>

      <section className="w-full bg-[#FFFFFF] border-t border-[#8B6F47]/15 py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 space-y-6 sm:space-y-7">
          <SectionHeading
            eyebrow={copy.dirEyebrow}
            title={copy.dirTitle}
            subtitle={copy.dirSub}
            action={
              <a
                href={NALKHEDA_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#8B6F47]/35 hover:border-[#5A0E17] px-5 py-2.5 text-[13.5px] font-semibold text-[#5A0E17] transition-colors"
              >
                <span>{copy.getDir}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            }
          />

          <div className="rounded-[20px] overflow-hidden border border-[#8B6F47]/25 bg-[#1A1A1A] h-[320px] sm:h-[380px]">
            <iframe
              src={NALKHEDA_EMBED_URL}
              title={copy.mapTitle}
              loading="lazy"
              sandbox="allow-scripts allow-popups"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.routes.map((route) => {
              const Icon = route.icon;
              return (
                <div
                  key={route.title}
                  className="rounded-[18px] bg-[#FAF6ED] border border-[#8B6F47]/20 p-6 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5 text-[#5A0E17]">
                    <Icon className="w-4 h-4 text-[#8B6F47]" />
                    <h3 className="font-heading text-[19px] font-semibold">{route.title}</h3>
                  </div>
                  <p className="text-[14px] leading-[1.65] text-[#44403C]">{route.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}
