import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import PageHeader from "@/components/ui/PageHeader";
import GalleryFilterGrid from "@/components/sections/gallery/GalleryFilterGrid";
import Footer from "@/components/layout/Footer";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "गैलरी — फोटो एवं वीडियो संग्रह",
        description:
          "माँ बगलामुखी मंदिर नलखेड़ा दर्शन, वैदिक हवन अनुष्ठान और संगीतमय भागवत कथा के वास्तविक फोटो एवं वीडियो झलकियाँ।",
      }
    : {
        title: "Gallery — Photos & Videos",
        description:
          "Authentic photographs and video reels from Maa Baglamukhi Mandir, Vedic havan rituals, and musical Katha recitals.",
      };
}

export default async function GalleryPage() {
  const lang = await getLang();

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAF6ED]">
      <PageHeader
        eyebrow={lang === "hi" ? "फोटो एवं वीडियो संग्रह" : "MEDIA GALLERY"}
        title={
          lang === "hi"
            ? "मंदिर, हवन एवं कथा झलकियाँ"
            : "Sacred Moments — Photos & Videos"
        }
        subtitle={
          lang === "hi"
            ? "नलखेड़ा शक्तिपीठ दर्शन, वैदिक हवन तैयारी और संगीतमय कथा आयोजनों के वास्तविक चित्र एवं चलचित्र — अलग-अलग व्यवस्थित संग्रह।"
            : "Authentic photographs and video reels from Maa Baglamukhi Mandir, havan rituals, and Katha gatherings — neatly organized into separate sections."
        }
      />
      <GalleryFilterGrid lang={lang} />
      <Footer lang={lang} />
    </div>
  );
}
