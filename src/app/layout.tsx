import type { Metadata } from "next";
import {
  Inter,
  Montserrat,
  Noto_Serif_Devanagari,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { getLang } from "@/lib/i18n";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/constants";
import SitePreloader from "@/components/layout/SitePreloader";
import TopHeader from "@/components/layout/TopHeader";
import BottomNav from "@/components/layout/BottomNav";
import FloatingActions from "@/components/layout/FloatingActions";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif-devanagari",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "पंडित संजय तिवारी | वैदिक पूजा एवं अनुष्ठान",
    template: "%s | पंडित संजय तिवारी",
  },
  description:
    "ज्योतिष, जन्मपत्रिका, विवाह एवं कुंडली मिलान, पूजा-हवन अनुष्ठान, श्रीमद्भागवत कथा एवं वास्तु परामर्श - पिड़ावा, जिला झालावाड़, राजस्थान।",
  icons: {
    icon: [
      { url: "/icon.png?v=2", type: "image/png" },
      { url: "/favicon.ico?v=2", type: "image/x-icon" },
    ],
    apple: [{ url: "/apple-icon.png?v=2", type: "image/png" }],
    shortcut: ["/favicon.ico?v=2"],
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "पंडित संजय तिवारी | वैदिक पूजा एवं अनुष्ठान",
    description:
      "ज्योतिष, जन्मपत्रिका, विवाह एवं कुंडली मिलान, पूजा-हवन अनुष्ठान, श्रीमद्भागवत कथा एवं वास्तु परामर्श - पिड़ावा, जिला झालावाड़, राजस्थान।",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "पंडित संजय तिवारी — वैदिक पूजा एवं अनुष्ठान",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "पंडित संजय तिवारी | वैदिक पूजा एवं अनुष्ठान",
    description:
      "ज्योतिष, जन्मपत्रिका, विवाह एवं कुंडली मिलान, पूजा-हवन अनुष्ठान, श्रीमद्भागवत कथा एवं वास्तु परामर्श - पिड़ावा, जिला झालावाड़, राजस्थान।",
    images: [OG_IMAGE_URL],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.png`,
      },
      image: OG_IMAGE_URL,
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु",
      url: SITE_URL,
      image: OG_IMAGE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      telephone: ["+919414569956", "+917733818638"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "56 दरवाजा, पिड़ावा",
        addressLocality: "झालावाड़",
        addressRegion: "राजस्थान",
        postalCode: "326034",
        addressCountry: "IN",
      },
      openingHours: "Mo-Su 07:00-21:00",
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = await getLang();

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${inter.variable} ${notoSerifDevanagari.variable} ${montserrat.variable}`}
    >
      <body className="min-h-screen w-full overflow-x-hidden bg-[#FAF6ED] text-[#44403C] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SitePreloader lang={lang} />
        <TopHeader lang={lang} />
        <main className="w-full overflow-x-hidden">{children}</main>
        <FloatingActions lang={lang} />
        <BottomNav lang={lang} />
      </body>
    </html>
  );
}
