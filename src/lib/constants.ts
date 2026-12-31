export const SITE_URL = "https://shri-mateshwari.vercel.app";
export const LOGO_GOLD_PATH = "/images/logo-gold.png";
export const HERO_HAVAN_IMAGE = "/images/hero-forest-havan.jpg";
export const HERO_HAVAN_IMAGE_2 = "/images/hero-forest-havan-2.jpg";
export const HERO_MOBILE_IMAGE = "/images/hero-raw-1.jpg";
export const HERO_MOBILE_IMAGE_2 = "/images/hero-raw-2.jpg";
export const ABOUT_PORTRAIT_IMAGE = "/images/pandit-about-portrait.jpg";
export const DISHA_PORTRAIT_IMAGE = "/images/disha-tiwari-portrait.jpg";

export interface HeroSlide {
  id: string;
  desktopSrc: string;
  mobileSrc: string;
  mobileObjectClass: string;
  altHi: string;
  altEn: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "havan-yellow",
    desktopSrc: HERO_HAVAN_IMAGE,
    mobileSrc: HERO_MOBILE_IMAGE,
    mobileObjectClass: "object-[48%_top] sm:object-top",
    altHi:
      "पंडित संजयनिवास तिवारी जी पीले अंगवस्त्र में वैदिक मंत्रोच्चार के साथ माँ बगलामुखी हवन करते हुए",
    altEn:
      "Pandit Sanjayniwas Tiwari Ji performing Maa Baglamukhi Vedic Havan in yellow angavastram",
  },
  {
    id: "havan-pink",
    desktopSrc: HERO_HAVAN_IMAGE_2,
    mobileSrc: HERO_MOBILE_IMAGE_2,
    mobileObjectClass: "object-[0%_top]",
    altHi:
      "पंडित संजयनिवास तिवारी जी पारंपरिक वेषभूषा में पवित्र हवन कुंड में आहुति देते हुए",
    altEn:
      "Pandit Sanjayniwas Tiwari Ji offering sacred aahuti into the havan kund during Vedic ritual",
  },
];

export const CONTACT_NUMBERS = {
  primaryDisplay: "+91 94145 69956",
  primaryTel: "+919414569956",
  secondaryDisplay: "+91 77338 18638",
  secondaryTel: "+917733818638",
  whatsappDigits: "919414569956",
};

export const SANSTHA_INFO = {
  hi: {
    name: "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु",
    address: "56 दरवाजा, पिड़ावा, जिला — झालावाड़ (राज.) 326034",
    siddhpeeth: "माँ बगलामुखी सिद्धपीठ, नलखेड़ा",
  },
  en: {
    name: "Shri Mateshwari Jankalyan Jyotish evam Vastu",
    address: "56 Darwaza, Pirawa, Dist. Jhalawar (Raj.) 326034",
    siddhpeeth: "Maa Baglamukhi Siddhpeeth, Nalkheda",
  },
} as const;

export const BRAND_DISPLAY = {
  hi: {
    name: "पंडित संजयनिवास तिवारी",
    descriptor: "वैदिक पूजा एवं अनुष्ठान",
    cta: "पूजा बुक करें",
  },
  en: {
    name: "Pandit Sanjayniwas Tiwari",
    descriptor: "VEDIC PUJA & ANUSHTHAN",
    cta: "Book Puja",
  },
} as const;

export interface NavItem {
  href: string;
  labelHi: string;
  labelEn: string;
  hasDropdown?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", labelHi: "होम", labelEn: "Home" },
  { href: "/about", labelHi: "परिचय", labelEn: "About" },
  {
    href: "/havan-puja",
    labelHi: "हवन व पूजा",
    labelEn: "Havan & Puja",
    hasDropdown: true,
  },
  { href: "/katha", labelHi: "कथा", labelEn: "Katha" },
  { href: "/gallery", labelHi: "गैलरी", labelEn: "Gallery" },
  { href: "/contact", labelHi: "संपर्क", labelEn: "Contact" },
];

export const HAVAN_SUBMENU_ITEMS = [
  {
    href: "/havan-puja",
    labelHi: "माँ बगलामुखी हवन व पूजा",
    labelEn: "Maa Baglamukhi Havan & Puja",
  },
  {
    href: "/havan-puja#mahavidya",
    labelHi: "दस महाविद्या साधना",
    labelEn: "Das Mahavidya Sadhana",
  },
  {
    href: "/contact#booking",
    labelHi: "संकल्प बुकिंग हेतु संपर्क",
    labelEn: "Book Sankalp Ritual",
  },
] as const;
