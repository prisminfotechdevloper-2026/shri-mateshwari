import type { Metadata, Viewport } from "next";
import {
  Inter,
  Montserrat,
  Noto_Serif_Devanagari,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { getLang } from "@/lib/i18n";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/constants";
import { SITE_KEYWORDS, siteStructuredData } from "@/lib/seoSchema";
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

export const viewport: Viewport = {
  themeColor: "#5A0E17",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "पंडित संजयनिवास तिवारी | माँ बगलामुखी हवन, वैदिक पूजा एवं अनुष्ठान — पिड़ावा व नलखेड़ा",
    template: "%s | पंडित संजयनिवास तिवारी",
  },
  description:
    "पिड़ावा (झालावाड़, राजस्थान) एवं माँ बगलामुखी सिद्ध क्षेत्र नलखेड़ा (म.प्र.) में पंडित संजयनिवास तिवारी द्वारा वैदिक पूजा, हवन, लाल मिर्च हवन, कुंडली मिलान, वास्तु परामर्श एवं दिशा तिवारी शास्त्री द्वारा संगीतमय श्रीमद्भागवत कथा।",
  keywords: SITE_KEYWORDS,
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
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
    locale: "hi_IN",
    alternateLocale: ["en_IN"],
    url: SITE_URL,
    siteName: "पंडित संजयनिवास तिवारी — वैदिक पूजा एवं अनुष्ठान",
    title: "पंडित संजयनिवास तिवारी | माँ बगलामुखी हवन, वैदिक पूजा एवं अनुष्ठान",
    description:
      "पिड़ावा (झालावाड़) एवं नलखेड़ा माँ बगलामुखी धाम में वैदिक पूजा, हवन (₹2450 से), लाल मिर्च हवन, कुंडली, वास्तु एवं संगीतमय श्रीमद्भागवत कथा।",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "पंडित संजयनिवास तिवारी — वैदिक पूजा एवं अनुष्ठान",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "पंडित संजयनिवास तिवारी | माँ बगलामुखी हवन, वैदिक पूजा एवं अनुष्ठान",
    description:
      "ज्योतिष, जन्मपत्रिका, विवाह एवं कुंडली मिलान, बगलामुखी हवन, श्रीमद्भागवत कथा एवं वास्तु परामर्श — पिड़ावा (झालावाड़) व नलखेड़ा।",
    images: [OG_IMAGE_URL],
  },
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
            __html: JSON.stringify(siteStructuredData).replace(/</g, "\\u003c"),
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
