import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import { CONTACT_NUMBERS, SITE_URL } from "@/lib/constants";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { DishaOverviewSection } from "@/components/sections/about/DishaOverviewSection";
import { ServicesSection } from "@/components/sections/services/ServicesSection";
import { PreviousWorkSection } from "@/components/sections/gallery/PreviousWorkSection";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        alternates: { canonical: "/" },
        title: "पंडित संजयनिवास तिवारी | माँ बगलामुखी हवन, पूजा एवं कथा",
        description:
          "आचार्य वशिष्ठ संजयनिवास तिवारी जी (25+ वर्ष अनुभव) — माँ बगलामुखी सिद्धपीठ, नलखेड़ा एवं श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु, पिड़ावा (झालावाड़)।",
      }
    : {
        alternates: { canonical: "/" },
        title: "Pandit Sanjayniwas Tiwari | Maa Baglamukhi Havan, Puja & Katha",
        description:
          "Acharya Vashishth Sanjayniwas Tiwari Ji (25+ years experience) — Maa Baglamukhi Siddhpeeth, Nalkheda & Pirawa (Jhalawar). Vedic havan, puja, astrology, and musical Katha.",
      };
}

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Shri Mateshwari Jankalyan Jyotish evam Vastu — Pandit Sanjayniwas Tiwari",
  alternateName: "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु",
  url: SITE_URL,
  image: `${SITE_URL}/images/og-share.jpg`,
  telephone: [CONTACT_NUMBERS.primaryTel, CONTACT_NUMBERS.secondaryTel],
  address: {
    "@type": "PostalAddress",
    streetAddress: "56 Darwaza, Pirawa",
    addressLocality: "Pirawa",
    addressRegion: "Rajasthan",
    postalCode: "326034",
    addressCountry: "IN",
  },
  areaServed: [
    "Nalkheda, Madhya Pradesh",
    "Pirawa, Jhalawar, Rajasthan",
    "Agar Malwa, Madhya Pradesh",
    "Ujjain, Madhya Pradesh",
    "Indore, Madhya Pradesh",
  ],
  knowsAbout: [
    "Maa Baglamukhi Special Havan",
    "Mirchi Havan",
    "Das Mahavidya Pujan",
    "Vastu Shanti",
    "Janampatrika & Kundli Analysis",
    "Shrimad Bhagwat Katha",
    "Shiv Mahapuran Katha",
    "Sundarkand Paath",
  ],
};

/**
 * Home Page (Server Component) — modular editorial order:
 * Hero -> Pandit Ji About -> Disha Katha Overview -> Das Mahavidyas & Vedic Havan/Puja -> Previous Havan & Katha Gallery.
 */
export default async function HomePage() {
  const lang = await getLang();

  return (
    <main id="main-content" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <HeroSection lang={lang} />
      <AboutSection lang={lang} />
      <DishaOverviewSection lang={lang} />
      <ServicesSection lang={lang} />
      <PreviousWorkSection lang={lang} />
    </main>
  );
}
