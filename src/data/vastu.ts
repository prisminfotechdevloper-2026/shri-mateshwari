import type { Lang } from "@/lib/i18n";

export interface DirectionZone {
  code: string;
  nameHi: string;
  nameEn: string;
  elementHi: string;
  elementEn: string;
  idealHi: string;
  idealEn: string;
  tipHi: string;
  tipEn: string;
}

export const vastuZones: DirectionZone[] = [
  {
    code: "NE",
    nameHi: "ईशान कोण (उत्तर-पूर्व)",
    nameEn: "Ishanya (North-East)",
    elementHi: "जल तत्व",
    elementEn: "Water Element",
    idealHi: "पूजा घर, ध्यान कक्ष, बोरिंग / जल स्रोत",
    idealEn: "Pooja room, meditation space, borewell / water",
    tipHi: "यहाँ भारी सामान व कचरा न रखें; स्वच्छता व प्रकाश बनाए रखें।",
    tipEn: "Keep clutter-free, bright, and free of heavy storage.",
  },
  {
    code: "E",
    nameHi: "पूर्व दिशा",
    nameEn: "East Direction",
    elementHi: "सूर्य व प्राण ऊर्जा",
    elementEn: "Solar & Prana Energy",
    idealHi: "मुख्य द्वार, खिड़कियाँ, अध्ययन कक्ष",
    idealEn: "Main entrance, windows, study area",
    tipHi: "प्रातः की धूप का मार्ग खुला रखें ताकि घर में सकारात्मकता आए।",
    tipEn: "Keep morning sunlight unobstructed for vitality.",
  },
  {
    code: "SE",
    nameHi: "आग्नेय कोण (दक्षिण-पूर्व)",
    nameEn: "Agneya (South-East)",
    elementHi: "अग्नि तत्व",
    elementEn: "Fire Element",
    idealHi: "रसोई घर, गैस चूल्हा, इन्वर्टर / मीटर",
    idealEn: "Kitchen, stove, electrical panels",
    tipHi: "चूल्हे का मुख पूर्व की ओर रखें और जल स्रोत से उचित दूरी बनाए रखें।",
    tipEn: "Face stove east and maintain proper separation from water.",
  },
  {
    code: "N",
    nameHi: "उत्तर दिशा",
    nameEn: "North Direction",
    elementHi: "कुबेर व व्यापार प्रवाह",
    elementEn: "Wealth & Flow",
    idealHi: "तिजोरी, अकाउंट डेस्क, बालकनी",
    idealEn: "Locker, accounting desk, open balcony",
    tipHi: "तिजोरी का मुख उत्तर या पूर्व की ओर खुलने वाला रखें।",
    tipEn: "Allow lockers to open toward north or east.",
  },
  {
    code: "SW",
    nameHi: "नैऋत्य कोण (दक्षिण-पश्चिम)",
    nameEn: "Nairutya (South-West)",
    elementHi: "पृथ्वी तत्व",
    elementEn: "Earth Element",
    idealHi: "मास्टर बेडरूम, भारी अलमारी, स्थिरता",
    idealEn: "Master bedroom, heavy wardrobes, stability",
    tipHi: "सबसे ऊँचा व भारी हिस्सा नैऋत्य में रखना संतुलन देता है।",
    tipEn: "Heavier, taller mass here anchors the structure.",
  },
  {
    code: "W",
    nameHi: "पश्चिम दिशा",
    nameEn: "West Direction",
    elementHi: "वरुण व संचय",
    elementEn: "Storage & Restraint",
    idealHi: "भोजन कक्ष, बच्चों का कक्ष, स्टोर",
    idealEn: "Dining room, kids' room, storage",
    tipHi: "सीढ़ियाँ व ऊपरी टंकी पश्चिम या दक्षिण-पश्चिम में अनुकूल रहती हैं।",
    tipEn: "Stairs and overhead tanks suit west or south-west.",
  },
];

export const nonDemolitionRemedies: Record<Lang, string[]> = {
  hi: [
    "बिना तोड़फोड़ के दिशा संतुलन — रंग, प्रकाश और स्थान परिवर्तन को प्राथमिकता।",
    "यंत्र स्थापना व संकल्प — वास्तु यंत्र, स्वस्तिक व पंचधातु उपायों का उचित स्थान।",
    "मुख्य द्वार व देहरी शुद्धि — तोरण, रंगोली और सात्विक ऊर्जा का संरक्षण।",
    "ऑनलाइन नक्शा/वीडियो समीक्षा — दूरस्थ शहरों के लिए कॉल व WhatsApp पर परामर्श।",
  ],
  en: [
    "Non-demolition balance first — color, lighting, and layout adjustments.",
    "Yantra placement & sankalpa — proper positioning of Vastu yantras.",
    "Threshold purity — toran, rangoli, and calm household energy.",
    "Remote plan & video review — consultation via call and WhatsApp.",
  ],
};
