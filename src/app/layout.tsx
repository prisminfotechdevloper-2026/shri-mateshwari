import type { Metadata, Viewport } from "next";
import {
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { getLang } from "@/lib/i18n";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { SITE_URL } from "@/lib/constants";

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-noto-serif-devanagari",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#183D32",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "पंडित संजयनिवास तिवारी | माँ बगलामुखी हवन, पूजा एवं कथा",
    template: "%s | पंडित संजयनिवास तिवारी",
  },
  description:
    "आचार्य वशिष्ठ संजयनिवास तिवारी जी (25+ वर्ष अनुभव) — माँ बगलामुखी सिद्धपीठ, नलखेड़ा एवं श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु, पिड़ावा (झालावाड़)। वैदिक हवन, मिर्ची हवन, दस महाविद्या पूजन, हस्तलिखित जन्मपत्रिका, वास्तु एवं संगीतमय कथा।",
  keywords: [
    "Pandit Sanjayniwas Tiwari",
    "Acharya Vashishth Sanjayniwas Tiwari",
    "Maa Baglamukhi Havan Nalkheda",
    "Baglamukhi Pandit Nalkheda",
    "Mirchi Havan Nalkheda",
    "Das Mahavidya Pujan Nalkheda",
    "Pirawa Jhalawar Pandit",
    "Shri Mateshwari Jankalyan Jyotish evam Vastu",
    "Disha Tiwari Shastri Katha",
    "Shrimad Bhagwat Katha",
    "माँ बगलामुखी हवन नलखेड़ा",
    "पंडित संजयनिवास तिवारी",
    "पिड़ावा झालावाड़ ज्योतिष",
  ],
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: SITE_URL,
    siteName: "पंडित संजयनिवास तिवारी",
    title: "पंडित संजयनिवास तिवारी | माँ बगलामुखी हवन, पूजा एवं कथा",
    description:
      "माँ बगलामुखी सिद्धपीठ, नलखेड़ा एवं पिड़ावा (झालावाड़) — 25+ वर्षों से शास्त्रोक्त वैदिक हवन, पूजा, दस महाविद्या साधना एवं संगीतमय कथा।",
    images: [{ url: "/images/og-share.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "पंडित संजयनिवास तिवारी | माँ बगलामुखी हवन, पूजा एवं कथा",
    description:
      "माँ बगलामुखी सिद्धपीठ, नलखेड़ा एवं पिड़ावा — वैदिक हवन, पूजा, अनुष्ठान एवं संगीतमय कथा।",
    images: ["/images/og-share.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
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
      className={`${notoSerifDevanagari.variable} ${plusJakarta.variable}`}
    >
      {lang === "hi" && (
        <head>
          <link
            rel="preload"
            href="/fonts/noto-sans-devanagari.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
          <link
            rel="preload"
            href="/fonts/noto-serif-devanagari.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        </head>
      )}
      <body className="flex min-h-screen w-full flex-col overflow-x-clip bg-canvas pb-[72px] text-ink antialiased lg:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2.5 focus:text-[14px] focus:font-semibold focus:text-on-primary focus:shadow-lg"
        >
          {lang === "hi" ? "मुख्य सामग्री पर जाएँ" : "Skip to main content"}
        </a>
        <Navbar lang={lang} />
        {children}
        <Footer lang={lang} />
        <MobileBottomNav lang={lang} />
      </body>
    </html>
  );
}
