import { getLang } from "@/lib/i18n";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { DishaOverviewSection } from "@/components/sections/about/DishaOverviewSection";
import { ServicesSection } from "@/components/sections/services/ServicesSection";
import { PreviousWorkSection } from "@/components/sections/gallery/PreviousWorkSection";

/**
 * Home Page (Server Component) — modular editorial order:
 * Hero -> Pandit Ji About -> Disha Katha Overview -> Das Mahavidyas & Vedic Havan/Puja -> Previous Havan & Katha Gallery.
 */
export default async function HomePage() {
  const lang = await getLang();

  return (
    <main id="main-content" className="flex-1">
      <HeroSection lang={lang} />
      <AboutSection lang={lang} />
      <DishaOverviewSection lang={lang} />
      <ServicesSection lang={lang} />
      <PreviousWorkSection lang={lang} />
    </main>
  );
}
