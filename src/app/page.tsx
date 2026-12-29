import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import HeroSection from "@/components/sections/home/HeroSection";
import HomeServices from "@/components/sections/home/HomeServices";
import HavanShowcase from "@/components/sections/home/HavanShowcase";
import TempleSignificance from "@/components/sections/home/TempleSignificance";
import AboutSection from "@/components/sections/home/AboutSection";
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
          absolute: "पंडित संजय तिवारी | वैदिक पूजा एवं अनुष्ठान",
        },
        description:
          "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु — माँ बगलामुखी हवन, वैदिक पूजा, अनुष्ठान, कुंडली परामर्श एवं श्रीमद्भागवत कथा।",
      }
    : {
        title: {
          absolute: "Pandit Sanjay Tiwari | Vedic Puja & Anushthan",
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

      {/* 2. Signature Vedic Services (4 Editorial Cards) */}
      <HomeServices lang={lang} />

      {/* 3. Maa Baglamukhi Mandir + 4-Step Vedic Vidhi */}
      <TempleSignificance lang={lang} />

      {/* 4. Interactive Havan Packages Explorer */}
      <section className="w-full bg-[#FAF6ED] py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 space-y-6 sm:space-y-7">
          <ScrollReveal>
            <SectionHeading
              eyebrow={lang === "hi" ? "माँ बगलामुखी अनुष्ठान" : "HAVAN PACKAGES"}
              title={
                lang === "hi"
                  ? "हवन एवं अनुष्ठान पैकेज"
                  : "Sacred Havan & Anushthan Packages"
              }
              subtitle={
                lang === "hi"
                  ? "दक्षिणा, समय और वैदिक विधि के अनुसार चार स्पष्ट विकल्प — अपनी आवश्यकता अनुसार चुनें।"
                  : "Choose from four transparent ritual packages with clear duration, samagri, and Vedic vidhi."
              }
            />
          </ScrollReveal>
          <ScrollReveal delayMs={80}>
            <HavanShowcase lang={lang} />
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Deep Maroon Editorial About Section */}
      <AboutSection lang={lang} />

      {/* 6. Curated Real Moments Strip (No Fake Testimonials) */}
      <SacredHighlights lang={lang} />

      {/* 7. Validated Booking Form + Direct Contact */}
      <BookingSection lang={lang} />

      <Footer lang={lang} />
    </div>
  );
}
