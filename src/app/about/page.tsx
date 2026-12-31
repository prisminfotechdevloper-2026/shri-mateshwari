import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { DishaOverviewSection } from "@/components/sections/about/DishaOverviewSection";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "परिचय — आचार्य वशिष्ठ संजयनिवास तिवारी जी",
        description:
          "माँ बगलामुखी सिद्धपीठ, नलखेड़ा के ज्योतिषाचार्य एवं भागवताचार्य आचार्य वशिष्ठ संजयनिवास तिवारी जी का परिचय — वैदिक पूजा, हवन, अनुष्ठान एवं दस महाविद्या पूजन।",
      }
    : {
        title: "About — Acharya Vashishth Sanjayniwas Tiwari Ji",
        description:
          "Meet Acharya Vashishth Sanjayniwas Tiwari Ji, Jyotishacharya & Bhagwatacharya at Maa Baglamukhi Siddhpeeth, Nalkheda — Vedic Puja, Havan, Anushthan & Das Mahavidya Pujan.",
      };
}

/**
 * Dedicated About Page (Server Component).
 */
export default async function AboutPage() {
  const lang = await getLang();

  return (
    <main id="main-content" className="flex-1">
      <AboutSection lang={lang} asPage />
      <DishaOverviewSection lang={lang} />
    </main>
  );
}
