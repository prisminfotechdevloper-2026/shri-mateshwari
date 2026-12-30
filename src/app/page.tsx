import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLang } from "@/lib/i18n";
import HeroSection from "@/components/sections/home/HeroSection";
import AboutSection from "@/components/sections/home/AboutSection";
import HavanShowcase from "@/components/sections/home/HavanShowcase";
import HomeServices from "@/components/sections/home/HomeServices";
import KathaSpotlight from "@/components/sections/home/KathaSpotlight";
import TempleSignificance from "@/components/sections/home/TempleSignificance";
import SacredHighlights from "@/components/sections/home/SacredHighlights";
import BookingSection from "@/components/sections/home/BookingSection";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Footer from "@/components/layout/Footer";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: {
          absolute: "पंडित संजयनिवास तिवारी | वैदिक पूजा एवं अनुष्ठान",
        },
        description:
          "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु — माँ बगलामुखी हवन, वैदिक पूजा, अनुष्ठान, कुंडली परामर्श एवं श्रीमद्भागवत कथा।",
      }
    : {
        title: {
          absolute: "Pandit Sanjayniwas Tiwari | Vedic Puja & Anushthan",
        },
        description:
          "Shri Mateshwari Jankalyan Jyotish & Vastu — Maa Baglamukhi Havan, Vedic Puja, Anushthan, Kundli consultation, and Bhagwat Katha.",
      };
}

export default async function HomePage() {
  const lang = await getLang();

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAF6ED]">
      {/* 1. Cinematic Curved-Arch Hero w/ Real Pandit Ji */}
      <HeroSection lang={lang} />

      {/* 2. About Pandit Sanjay Tiwari Ji (Trust Immediately After Hero) */}
      <AboutSection lang={lang} />

      {/* 3. Havan & Puja Packages + Direct Booking Info */}
      <section
        id="havan-packages"
        className="w-full bg-[#FFFFFF] border-y border-[#8B6F47]/15 py-8 sm:py-10 lg:py-12 scroll-mt-24"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 space-y-6 sm:space-y-7">
          <ScrollReveal>
            <SectionHeading
              eyebrow={lang === "hi" ? "माँ बगलामुखी अनुष्ठान" : "HAVAN & PUJA BOOKING"}
              title={
                lang === "hi"
                  ? "हवन एवं पूजा पैकेज — सीधी बुकिंग"
                  : "Havan & Puja Packages — Direct Booking"
              }
              subtitle={
                lang === "hi"
                  ? "स्पष्ट दक्षिणा (₹2450 से), समय, शुद्ध सामग्री और वैदिक विधि — सीधे चुनकर WhatsApp या कॉल से तिथि तय करें।"
                  : "Clear dakshina (from ₹2450), duration, included samagri, and Vedic vidhi — confirm your preferred date directly."
              }
              action={
                <Link
                  href="/havan-puja"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8B6F47]/40 hover:border-[#5A0E17] hover:bg-[#5A0E17] hover:text-[#FAF6ED] px-5 py-2.5 text-[13.5px] font-semibold text-[#5A0E17] transition-colors"
                >
                  <span>{lang === "hi" ? "सभी पैकेज तुलना करें" : "View All Details"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              }
            />
          </ScrollReveal>
          <ScrollReveal delayMs={80}>
            <HavanShowcase lang={lang} />
          </ScrollReveal>
        </div>
      </section>

      {/* 4. All Offerings at a Glance (Havan, Anushthan, Katha, Kundli & Vastu) */}
      <HomeServices lang={lang} />

      {/* 5. Dedicated Katha Spotlight (Disha Tiwari Shastri) */}
      <KathaSpotlight lang={lang} />

      {/* 6. Maa Baglamukhi Mandir + 4-Step Vedic Vidhi */}
      <TempleSignificance lang={lang} />

      {/* 6. Curated Real Moments Strip (No Fake Testimonials) */}
      <SacredHighlights lang={lang} />

      {/* 7. Validated Booking Form + Direct Contact */}
      <BookingSection lang={lang} />

      <Footer lang={lang} />
    </div>
  );
}
