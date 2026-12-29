import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import PageHeader from "@/components/ui/PageHeader";
import ServicesCatalog from "@/components/sections/services/ServicesCatalog";
import Footer from "@/components/layout/Footer";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "हवन एवं पूजा — पैकेज, विधि, सामग्री व बुकिंग",
        description:
          "सामान्य (₹2450), विशेष (₹5600), महाविशेष (₹11500) बगलामुखी हवन, लाल मिर्च हवन (₹21000), दोष निवारण (1–12), नवग्रह बीज मंत्र व वास्तु मार्गदर्शन।",
      }
    : {
        title: "Havan & Puja — Packages, Vidhi, Samagri & Booking",
        description:
          "Explore Samanya (₹2450), Vishesh (₹5600), Mahavishesh (₹11500) Baglamukhi havan, Special Lal Mirchi havan (₹21000), Dosha Nivaran, mantras, and Vastu.",
      };
}

export default async function HavanPujaPage() {
  const lang = await getLang();

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAF6ED]">
      <PageHeader
        eyebrow={lang === "hi" ? "हवन एवं पूजा" : "HAVAN & PUJA"}
        title={
          lang === "hi"
            ? "हवन एवं पूजा पैकेज"
            : "Havan, Puja & Anushthan"
        }
        subtitle={
          lang === "hi"
            ? "स्पष्ट दक्षिणा, समय, सामग्री और पूर्ण वैदिक विधि के साथ सभी हवन व पूजा विकल्प — अपनी आवश्यकता अनुसार सरलता से चुनें।"
            : "Clear dakshina, duration, included samagri, and traditional Vedic vidhi for every havan and puja — easy to compare and book."
        }
      />
      <ServicesCatalog lang={lang} />
      <Footer lang={lang} />
    </div>
  );
}
