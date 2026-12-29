import type { Lang } from "@/lib/i18n";

export interface KathaProgram {
  id: string;
  titleHi: string;
  titleEn: string;
  durationHi: string;
  durationEn: string;
  descHi: string;
  descEn: string;
  highlightsHi: string[];
  highlightsEn: string[];
}

export const kathaOptions: Record<Lang, string[]> = {
  hi: [
    "श्रीमद्भागवत कथा (दिशा तिवारी शास्त्री)",
    "शिव महापुराण कथा",
    "श्रीराम कथा",
    "नानी बाई रो मायरो",
    "श्री सत्यनारायण कथा",
  ],
  en: [
    "Shrimad Bhagwat Katha (Disha Tiwari Shastri)",
    "Shiv Mahapuran Katha",
    "Shriram Katha",
    "Nani Bai Ro Mayro",
    "Shri Satyanarayan Katha",
  ],
};

export const kathaPrograms: KathaProgram[] = [
  {
    id: "bhagwat",
    titleHi: "श्रीमद्भागवत कथा महोत्सव",
    titleEn: "Shrimad Bhagwat Katha Mahotsav",
    durationHi: "7 दिवसीय संगीतमय विधान",
    durationEn: "7-Day Musical Recital",
    descHi:
      "कलश यात्रा, व्यास पूजन, मधुर भजन, झांकी व दैनिक संध्या आरती के साथ शास्त्रसम्मत भागवत कथा।",
    descEn:
      "Shastric Bhagwat recital with Kalash Yatra, Vyas Poojan, devotional bhajans, tableaux, and evening Aarti.",
    highlightsHi: ["कलश यात्रा समन्वय", "दैनिक आरती व प्रसाद", "पारिवारिक संकल्प"],
    highlightsEn: ["Kalash yatra setup", "Daily Aarti & prasad", "Family sankalpa"],
  },
  {
    id: "shiv",
    titleHi: "शिव महापुराण कथा",
    titleEn: "Shiv Mahapuran Katha",
    durationHi: "7 दिवसीय / संक्षिप्त पाठ",
    durationEn: "7-Day / Concise Recital",
    descHi:
      "महादेव चरित्र, रुद्राभिषेक व शांति विधान के साथ भावपूर्ण कथा आयोजन।",
    descEn:
      "Devotional narration of Lord Shiva's leelas with Rudrabhishek and peace rituals.",
    highlightsHi: ["शिव महिमा प्रवचन", "रुद्राभिषेक मार्गदर्शन", "ग्राम व शहर सेवा"],
    highlightsEn: ["Shiva discourse", "Rudrabhishek guidance", "Rural & city service"],
  },
  {
    id: "ram",
    titleHi: "श्रीराम कथा एवं सुंदरकांड",
    titleEn: "Shriram Katha & Sundarkand",
    durationHi: "3 / 7 / 9 दिवसीय",
    durationEn: "3 / 7 / 9 Days",
    descHi:
      "मर्यादा, भक्ति और पारिवारिक संस्कारों पर केंद्रित संगीतमय राम कथा।",
    descEn:
      "Musical Ram Katha centered on dharma, devotion, and family values.",
    highlightsHi: ["चौपाई व भजन मंडल", "शुभ मुहूर्त नियोजन", "स्पष्ट बुकिंग"],
    highlightsEn: ["Chaupai & bhajans", "Muhurat planning", "Simple booking"],
  },
  {
    id: "mayro-satyanarayan",
    titleHi: "नानी बाई रो मायरो एवं सत्यनारायण कथा",
    titleEn: "Nani Bai Ro Mayro & Satyanarayan Katha",
    durationHi: "1 से 3 दिवसीय आयोजन",
    durationEn: "1 to 3-Day Event",
    descHi:
      "मांगलिक अवसरों, गृह शांति व विशेष उत्सवों के लिए पारंपरिक कथा एवं प्रसाद व्यवस्था।",
    descEn:
      "Traditional Katha and prasad coordination for auspicious family milestones.",
    highlightsHi: ["संगीतमय प्रसंग", "संपूर्ण विधि समन्वय", "WhatsApp पर पुष्टि"],
    highlightsEn: ["Musical episodes", "Complete ritual sync", "WhatsApp confirmation"],
  },
];

export const sevenDayFlow = [
  {
    day: "Day 1",
    time: "प्रातः / दोपहर",
    hi: "कलश यात्रा, भागवत महात्म्य व व्यास पूजन",
    en: "Kalash Yatra, Mahatmya & Vyas Poojan",
  },
  {
    day: "Day 2–3",
    time: "दैनिक सत्र",
    hi: "कपिल चरित्र, सती प्रसंग, ध्रुव व प्रह्लाद कथा",
    en: "Kapil, Sati, Dhruv & Prahlad Episodes",
  },
  {
    day: "Day 4",
    time: "उत्सव दिवस",
    hi: "श्रीकृष्ण जन्मोत्सव, बाल लीला व नंद महोत्सव",
    en: "Krishna Janmotsav & Nand Utsav",
  },
  {
    day: "Day 5–6",
    time: "भक्ति प्रसंग",
    hi: "गोवर्धन पूजा, रास लीला, उद्धव गोपी संवाद व रुक्मिणी विवाह",
    en: "Govardhan, Raas & Rukmini Vivah",
  },
  {
    day: "Day 7",
    time: "पूर्णाहुति",
    hi: "सुदामा चरित्र, शुकदेव विदाई, हवन व पूर्णाहुति",
    en: "Sudama Charitra, Havan & Purnahuti",
  },
];

export const coreTeachings = [
  {
    titleHi: "भक्ति व कर्म का संतुलन",
    titleEn: "Balance of Bhakti & Duty",
    descHi: "रोज़मर्रा के दायित्वों के साथ ईश्वर स्मरण जीवन को स्थिरता देता है।",
    descEn: "Steady devotion alongside daily responsibilities brings clarity.",
  },
  {
    titleHi: "पारिवारिक समरसता",
    titleEn: "Family Harmony",
    descHi: "कथा के प्रसंग बड़ों के सम्मान, सेवा और संवाद को मज़बूत करते हैं।",
    descEn: "Episodes reinforce respect, service, and healthy dialogue.",
  },
  {
    titleHi: "सत्संग व संयम",
    titleEn: "Satsang & Restraint",
    descHi: "भ्रम व चिंता के स्थान पर धैर्य, दान और सत्य आचरण का मार्ग।",
    descEn: "Patience, charity, and truthfulness over fear or anxiety.",
  },
];

export const hostChecklist: Record<Lang, string[]> = {
  hi: [
    "कथा स्थल का स्थान (गाँव/शहर), संभावित माह और दिनों की संख्या तय करें।",
    "मुख्य यजमान का पूरा नाम, गोत्र और कलश यात्रा के लिए महिलाओं/श्रद्धालुओं की संख्या नोट करें।",
    "व्यास पीठ, माइक/साउंड, आसन, जल व दैनिक आरती की मूल व्यवस्था रखें।",
    "भंडारा या प्रसाद वितरण करना हो तो अंतिम दिन की सूची पहले से साझा करें।",
  ],
  en: [
    "Decide venue location (village/city), preferred month, and number of days.",
    "Note main yajman name, gotra, and approximate Kalash Yatra participants.",
    "Keep Vyas peeth, sound setup, seating, water, and Aarti essentials ready.",
    "Share prasad or bhandara plans in advance for Day 7 coordination.",
  ],
};

export const addOnRituals = [
  {
    titleHi: "हवन व पूर्णाहुति",
    titleEn: "Havan & Purnahuti",
    descHi: "कथा समापन पर 4-स्तरीय हवन विकल्पों के साथ शांति विधान।",
    descEn: "Peace rituals with 4-tier Havan options at Katha conclusion.",
    href: "/havan-puja#havan-tiers",
  },
  {
    titleHi: "दोष निवारण परामर्श",
    titleEn: "Dosha Consultation",
    descHi: "ग्रह शांति व वैदिक उपायों के लिए आचार्य जी से मार्गदर्शन।",
    descEn: "Guidance from Acharya Ji for planetary balance and Vedic remedies.",
    href: "/dosha-nivaran",
  },
  {
    titleHi: "वास्तु व गृह प्रवेश",
    titleEn: "Vastu & Griha Pravesh",
    descHi: "नए स्थल या मंदिर आयोजन के लिए दिशा संतुलन।",
    descEn: "Directional alignment for a new home or temple event.",
    href: "/vastu",
  },
];
