import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { DishaOverviewSection } from "@/components/sections/about/DishaOverviewSection";
import { MandirHistorySection } from "@/components/sections/about/MandirHistorySection";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "परिचय — आचार्य संजयनिवास तिवारी, दिशा तिवारी शास्त्री एवं नलखेड़ा सिद्धपीठ",
        alternates: { canonical: "/about" },
        description:
          "आचार्य वशिष्ठ संजयनिवास तिवारी जी (25+ वर्ष अनुभव), कथावाचिका दिशा तिवारी शास्त्री एवं माँ बगलामुखी सिद्धपीठ, नलखेड़ा का पावन इतिहास व दर्शन।",
      }
    : {
        title: "About — Acharya Sanjayniwas Tiwari, Disha Tiwari & Nalkheda Siddhpeeth",
        alternates: { canonical: "/about" },
        description:
          "Detailed introduction to Acharya Vashishth Sanjayniwas Tiwari Ji (25+ years experience), Disha Tiwari Shastri, and the sacred history of Maa Baglamukhi Siddhpeeth, Nalkheda.",
      };
}

/**
 * Dedicated About Page (Server Component) — 3 cohesive sections:
 * 1. Detailed Pandit Ji Biography & Credentials
 * 2. Detailed Disha Tiwari Shastri Katha Introduction
 * 3. Maa Baglamukhi Siddhpeeth, Nalkheda — Single-Stage Sliding History Showcase
 */
export default async function AboutPage() {
  const lang = await getLang();

  return (
    <main id="main-content" className="flex-1">
      <AboutSection lang={lang} asPage detailed />
      <DishaOverviewSection lang={lang} detailed />
      <MandirHistorySection lang={lang} />
    </main>
  );
}
