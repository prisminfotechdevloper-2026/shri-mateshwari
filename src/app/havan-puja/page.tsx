import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import { ServicesSection } from "@/components/sections/services/ServicesSection";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "वैदिक हवन, पूजा एवं दस महाविद्या अनुष्ठान",
        alternates: { canonical: "/havan-puja" },
        description:
          "माँ बगलामुखी सिद्धपीठ, नलखेड़ा में विशेष हवन, वैदिक पूजा, दोष निवारण, ज्योतिषीय परामर्श एवं दस महाविद्या साधना।",
      }
    : {
        title: "Vedic Havan, Puja & Das Mahavidya Anushthan",
        alternates: { canonical: "/havan-puja" },
        description:
          "Special Havan, Vedic Puja, Dosha Nivaran, Kundli Consultation & Das Mahavidya Sadhana at Maa Baglamukhi Siddhpeeth, Nalkheda.",
      };
}

/**
 * Dedicated Havan, Puja & 10 Mahavidya Page (Server Component).
 */
export default async function HavanPujaPage() {
  const lang = await getLang();

  return (
    <main id="main-content" className="flex-1">
      <ServicesSection lang={lang} asPage />
    </main>
  );
}
