import type { Lang } from "@/lib/i18n";

export interface KathaItem {
  id: string;
  title: string;
  shortDesc: string;
}

export interface DishaKathaContent {
  eyebrow: string;
  name: string;
  roleLine: string;
  overview: string;
  kathaListTitle: string;
  kathas: readonly KathaItem[];
  detailsCta: string;
  whatsappCta: string;
  whatsappMsg: string;
  portraitAlt: string;
  pageTitle: string;
  pageSubtitle: string;
}

export const DISHA_KATHA_CONTENT: Record<Lang, DishaKathaContent> = {
  hi: {
    eyebrow: "कथा एवं पाठ सेवा",
    name: "दिशा तिवारी शास्त्री",
    roleLine: "सुपुत्री — आचार्य वशिष्ठ संजयनिवास तिवारी जी • कथावाचिका",
    overview:
      "पंडित जी के मार्गदर्शन में श्रद्धा और संगीतमय भाव के साथ पारंपरिक कथा एवं पाठ सेवाओं का आयोजन किया जाता है।",
    kathaListTitle: "प्रमुख कथा एवं पाठ",
    kathas: [
      {
        id: "bhagwat",
        title: "संगीतमय श्रीमद्भागवत कथा",
        shortDesc: "भक्ति, ज्ञान और वैराग्य से परिपूर्ण पारंपरिक सात दिवसीय भागवत कथा।",
      },
      {
        id: "pitru-bhagwat",
        title: "पितृ (गुप्त) भागवत कथा",
        shortDesc: "पितरों की शांति, सद्गति एवं पारिवारिक मंगल कामना हेतु विशेष भागवत कथा।",
      },
      {
        id: "shiv-mahapuran",
        title: "शिव महापुराण कथा",
        shortDesc: "भगवान शिव की महिमा, उपासना और आध्यात्मिक मार्गदर्शन पर आधारित कथा।",
      },
      {
        id: "ram-katha",
        title: "श्रीराम कथा",
        shortDesc: "प्रभु श्रीराम के आदर्श, मर्यादा और जीवन मूल्यों का संगीतमय वर्णन।",
      },
      {
        id: "nani-bai-ro-mayro",
        title: "नानी बाई रो मायरो",
        shortDesc: "भक्त नरसी जी की अनन्य भक्ति और श्रीकृष्ण कृपा की भावपूर्ण प्रस्तुति।",
      },
      {
        id: "satyanarayan",
        title: "श्री सत्यनारायण कथा",
        shortDesc: "परिवार में सुख-शांति एवं मंगल कामना हेतु पारंपरिक पूजन व कथा।",
      },
      {
        id: "sundarkand",
        title: "सुंदरकांड पाठ",
        shortDesc: "श्री हनुमान जी की आराधना एवं संगीतमय सुंदरकांड पाठ का आयोजन।",
      },
    ],
    detailsCta: "कथा विवरण देखें",
    whatsappCta: "कथा बुकिंग संपर्क",
    whatsappMsg:
      "नमस्कार, मुझे दिशा तिवारी शास्त्री जी की कथा एवं सुंदरकांड पाठ सेवाओं की जानकारी चाहिए।",
    portraitAlt:
      "दिशा तिवारी शास्त्री — संगीतमय कथा एवं सुंदरकांड पाठ सेवा",
    pageTitle: "संगीतमय कथा एवं पाठ सेवाएं",
    pageSubtitle:
      "आचार्य वशिष्ठ संजयनिवास तिवारी जी के मार्गदर्शन में दिशा तिवारी शास्त्री द्वारा श्रद्धापूर्वक सम्पन्न वैदिक कथाएं एवं पाठ।",
  },
  en: {
    eyebrow: "Katha & Paath Services",
    name: "Disha Tiwari Shastri",
    roleLine: "Daughter of Acharya Vashishth Sanjayniwas Tiwari Ji • Katha Vachika",
    overview:
      "Under Pandit Ji's guidance, devotional and musical Katha and Paath services are organized with traditional vidhi.",
    kathaListTitle: "Featured Katha & Paath",
    kathas: [
      {
        id: "bhagwat",
        title: "Sangeetmay Shrimad Bhagwat Katha",
        shortDesc: "Traditional devotional seven-day Bhagwat Katha with bhajans and discourse.",
      },
      {
        id: "pitru-bhagwat",
        title: "Pitru (Gupt) Bhagwat Katha",
        shortDesc: "Dedicated Bhagwat Katha performed for ancestral peace and family blessings.",
      },
      {
        id: "shiv-mahapuran",
        title: "Shiv Mahapuran Katha",
        shortDesc: "Sacred narration exploring devotion, wisdom, and grace of Lord Shiva.",
      },
      {
        id: "ram-katha",
        title: "Shri Ram Katha",
        shortDesc: "Musical recitation sharing the timeless ideals and values of Shri Ram.",
      },
      {
        id: "nani-bai-ro-mayro",
        title: "Nani Bai Ro Mayro",
        shortDesc: "Heartfelt devotional narration celebrating Narsi Mehta's faith and grace.",
      },
      {
        id: "satyanarayan",
        title: "Shri Satyanarayan Katha",
        shortDesc: "Traditional family puja and Katha performed for peace and auspiciousness.",
      },
      {
        id: "sundarkand",
        title: "Sundarkand Paath",
        shortDesc: "Devotional musical recitation of Shri Sundarkand seeking blessings and calm.",
      },
    ],
    detailsCta: "View Katha Details",
    whatsappCta: "Inquire on WhatsApp",
    whatsappMsg:
      "Namaskar, I would like information about Disha Tiwari Shastri Ji's Katha and Sundarkand Paath services.",
    portraitAlt: "Disha Tiwari Shastri — Devotional Katha and Sundarkand Paath",
    pageTitle: "Musical Katha & Paath Services",
    pageSubtitle:
      "Traditional devotional Kathas and Paath conducted with warmth and vidhi by Disha Tiwari Shastri under Acharya Ji's guidance.",
  },
};
