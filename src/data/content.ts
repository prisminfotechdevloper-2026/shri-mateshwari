export type Lang = "hi" | "en";

export interface SiteContent {
  brandName: string;
  brandSub: string;
  phones: string[];
  whatsappNumber: string;
  email: string;
  address: string;
  heroTagline: string;
  acharyaName: string;
  acharyaRole: string;
  fatherLine: string;
  callNow: string;
  whatsappBooking: string;
}

export const siteContent: Record<Lang, SiteContent> = {
  hi: {
    brandName: "श्री मातेश्वरी जनकल्याण",
    brandSub: "ज्योतिष एवं वास्तु",
    phones: ["94145 69956", "77338 18638"],
    whatsappNumber: "919414569956",
    email: "panditji@prisminfotechsolution.com",
    address: "56 दरवाजा, पिड़ावा, जिला झालावाड़, राजस्थान - 326034",
    heroTagline: "श्रद्धा, संस्कार एवं ज्योतिषीय मार्गदर्शन का विश्वसनीय केंद्र।",
    acharyaName: "आचार्य वशिष्ठ संजयनिवास तिवारी",
    acharyaRole: "भागवताचार्य",
    fatherLine: "पिता - पंडित स्व. श्री रामनिवास तिवारी",
    callNow: "कॉल करें",
    whatsappBooking: "WhatsApp बुकिंग",
  },
  en: {
    brandName: "Shri Mateshwari Jankalyan",
    brandSub: "Jyotish & Vastu",
    phones: ["94145 69956", "77338 18638"],
    whatsappNumber: "919414569956",
    email: "panditji@prisminfotechsolution.com",
    address: "56 Darwaja, Pidawa, Dist. Jhalawar, Rajasthan - 326034",
    heroTagline:
      "A trusted center for devotion, tradition, and astrological guidance.",
    acharyaName: "Acharya Vashishtha Sanjayniwas Tiwari",
    acharyaRole: "Bhagwatacharya",
    fatherLine: "Father - Pandit Late Shri Ramniwas Tiwari",
    callNow: "Call Now",
    whatsappBooking: "WhatsApp Booking",
  },
};
