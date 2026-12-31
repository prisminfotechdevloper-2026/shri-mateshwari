import type { Metadata, Viewport } from "next";
import {
  Noto_Sans_Devanagari,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { getLang } from "@/lib/i18n";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["600", "700"],
  variable: "--font-noto-serif-devanagari",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-noto-sans-devanagari",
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
  title: {
    default: "पंडित संजयनिवास तिवारी | वैदिक पूजा, हवन एवं अनुष्ठान",
    template: "%s | पंडित संजयनिवास तिवारी",
  },
  description:
    "पंडित संजयनिवास तिवारी — वैदिक पूजा, हवन, अनुष्ठान, कुंडली परामर्श एवं संगीतमय श्रीमद्भागवत कथा।",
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
      className={`${notoSerifDevanagari.variable} ${notoSansDevanagari.variable} ${plusJakarta.variable}`}
    >
      <body className="flex min-h-screen w-full flex-col overflow-x-clip bg-canvas pb-[72px] text-ink antialiased lg:pb-0">
        <Navbar lang={lang} />
        {children}
        <Footer lang={lang} />
        <MobileBottomNav lang={lang} />
      </body>
    </html>
  );
}
