export const SITE_URL = "https://shri-mateshwari.vercel.app";
export const LOGO_PATH = "/images/logo.png";
export const LOGO_GOLD_PATH = "/images/logo-gold.png";
export const OG_IMAGE_URL = `${SITE_URL}/images/og-share.jpg`;
export const HERO_PANDIT_PATH = "/images/hero-pandit-havan.jpg";
export const HERO_KATHA_PATH = "/images/hero-katha-temple.jpg";

export const BRAND_DISPLAY = {
  hi: {
    name: "पंडित संजयनिवास तिवारी",
    descriptor: "वैदिक पूजा एवं अनुष्ठान",
    orgSub: "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु",
    cta: "पूजा बुक करें",
  },
  en: {
    name: "Pandit Sanjayniwas Tiwari",
    descriptor: "VEDIC PUJA & ANUSHTHAN",
    orgSub: "Shri Mateshwari Jankalyan Jyotish & Vastu",
    cta: "Book Puja",
  },
} as const;

export interface HeaderNavItem {
  href: string;
  labelHi: string;
  labelEn: string;
}

export const NAV_ITEMS: HeaderNavItem[] = [
  { href: "/", labelHi: "होम", labelEn: "Home" },
  { href: "/about", labelHi: "परिचय", labelEn: "About" },
  { href: "/havan-puja", labelHi: "हवन व पूजा", labelEn: "Havan & Puja" },
  { href: "/katha", labelHi: "कथा", labelEn: "Katha" },
  { href: "/gallery", labelHi: "गैलरी", labelEn: "Gallery" },
  { href: "/contact", labelHi: "संपर्क", labelEn: "Contact" },
];

export const OFFICE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "56 Darwaja Pidawa Jhalawar Rajasthan 326034"
)}`;

export const NALKHEDA_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Maa Baglamukhi Mandir Nalkheda Agar Malwa Madhya Pradesh"
)}`;

export const NALKHEDA_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  "Maa Baglamukhi Mandir Nalkheda Madhya Pradesh"
)}&output=embed`;
