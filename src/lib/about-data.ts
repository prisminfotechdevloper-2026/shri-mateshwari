import type { Lang } from "@/lib/i18n";

export interface AboutHighlight {
  id: "kundli" | "havan" | "mahavidya";
  title: string;
  description: string;
}

export interface AboutContent {
  eyebrow: string;
  name: string;
  role: string;
  lineage: string;
  mobileLabel: string;
  greeting: string;
  paragraphs: readonly string[];
  highlights: readonly AboutHighlight[];
  primaryCta: string;
  whatsappMsg: string;
  portraitLocation: string;
  portraitAlt: string;
  detailedFactsTitle: string;
  detailedFacts: readonly { label: string; value: string }[];
  detailedNote: string;
}

export const ABOUT_CONTENT: Record<Lang, AboutContent> = {
  hi: {
    eyebrow: "परिचय",
    name: "आचार्य वशिष्ठ संजयनिवास तिवारी जी",
    role: "ज्योतिषाचार्य, भागवताचार्य एवं नगरपुरोहित (पिड़ावा)",
    lineage: "सुपुत्र — स्व. पंडित श्री रामनिवास तिवारी जी • श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु",
    mobileLabel: "मोबाइल",
    greeting: "नमस्कार, जय माँ बगलामुखी।",
    paragraphs: [
      "मैं, आचार्य वशिष्ठ संजयनिवास तिवारी, विगत 25 से अधिक वर्षों से वैदिक परम्परा के अनुसार सनातन धर्म के पूजन-पाठ, हवन एवं विविध अनुष्ठानों का संचालन कर रहा हूँ। माँ बगलामुखी सिद्धपीठ, नलखेड़ा एवं पिड़ावा (झालावाड़) में विधि-विधान से माँ बगलामुखी की आराधना, मिर्ची हवन एवं विशिष्ट अनुष्ठान श्रद्धा और शास्त्रीय विधि से सम्पन्न कराता हूँ।",
      "ज्योतिष के माध्यम से हस्तलिखित जन्मपत्रिका निर्माण व कुंडली का सूक्ष्म विश्लेषण कर स्वास्थ्य, धन, संपत्ति, विवाह, शिक्षा, संतान एवं वाहन आदि विषयों पर उचित मार्गदर्शन प्रदान करता हूँ। साथ ही, वास्तु पूजन, नवग्रह शांति, संगीतमय फेरे, देव स्थापना तथा दस महाविद्या की उपासना एवं पूजन भी विधिपूर्वक सम्पन्न कराता हूँ।",
    ],
    highlights: [
      {
        id: "kundli",
        title: "ज्योतिष एवं दोष निवारण",
        description:
          "कुंडली के आधार पर जीवन की समस्याओं का विश्लेषण और उचित वैदिक उपाय।",
      },
      {
        id: "havan",
        title: "विशेष हवन एवं अनुष्ठान",
        description:
          "माँ बगलामुखी सहित विभिन्न वैदिक हवन व अनुष्ठान, शास्त्रीय विधि से सम्पन्न।",
      },
      {
        id: "mahavidya",
        title: "दस महाविद्या पूजन",
        description:
          "दस महाविद्या की विधिपूर्वक उपासना एवं विशेष पूजन, संकल्पानुसार सम्पन्न।",
      },
    ],
    primaryCta: "परामर्श लें",
    whatsappMsg:
      "नमस्कार आचार्य वशिष्ठ संजयनिवास तिवारी जी, मुझे ज्योतिष परामर्श व अनुष्ठान के संबंध में मार्गदर्शन चाहिए।",
    portraitLocation: "माँ बगलामुखी सिद्धपीठ, नलखेड़ा",
    portraitAlt:
      "आचार्य वशिष्ठ संजयनिवास तिवारी जी — ज्योतिषाचार्य एवं भागवताचार्य, पारंपरिक पगड़ी और अंगवस्त्र में",
    detailedFactsTitle: "परंपरा, अनुभव एवं प्रमुख कार्यक्षेत्र",
    detailedFacts: [
      { label: "वैदिक अनुभव", value: "25+ वर्षों से सतत शास्त्रोक्त सेवा" },
      { label: "संस्था", value: "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु" },
      { label: "मुख्य केंद्र", value: "56 दरवाजा, पिड़ावा (झालावाड़, राज.) 326034" },
      { label: "सिद्धपीठ सेवा", value: "माँ बगलामुखी सिद्धपीठ, नलखेड़ा (म.प्र.)" },
    ],
    detailedNote:
      "हस्तलिखित जन्मपत्रिका, वर-कन्या मिलान, मिर्ची हवन व सिद्ध यंत्र, महामृत्युंजय एवं नवचंडी अनुष्ठान, रुद्राभिषेक, मंगल भात पूजा, वास्तु नक्शा समाधान, नवीन मंदिर देव स्थापना तथा संगीतमय फेरे — प्रत्येक अनुष्ठान श्रद्धा और पूर्ण वैदिक विधि से सम्पन्न कराया जाता है।",
  },
  en: {
    eyebrow: "About",
    name: "Acharya Vashishth Sanjayniwas Tiwari Ji",
    role: "Jyotishacharya, Bhagwatacharya & Nagarpurohit (Pirawa)",
    lineage: "Son of Late Pandit Shri Ramniwas Tiwari Ji • Shri Mateshwari Jankalyan Jyotish evam Vastu",
    mobileLabel: "Mobile",
    greeting: "Namaskar, Jai Maa Baglamukhi.",
    paragraphs: [
      "I, Acharya Vashishth Sanjayniwas Tiwari, have over 25 years of experience conducting traditional Sanatan Vedic pujas, havans, and sacred anushthans according to shastric vidhi. At Maa Baglamukhi Siddhpeeth, Nalkheda and Pirawa (Jhalawar), Maa Baglamukhi worship, Mirchi Havan, and special anushthans are performed with devotion and scriptural discipline.",
      "Through handwritten Janampatrika preparation and detailed Kundli analysis, I offer thoughtful guidance on health, wealth, marriage, education, family, property, and vehicles, alongside Vastu pujan, Navgraha shanti, musical wedding rituals (Sangeetmay Phere), temple deity consecration, and Das Mahavidya upasana.",
    ],
    highlights: [
      {
        id: "kundli",
        title: "Astrology & Remedies",
        description:
          "Detailed Kundli reading with sincere guidance and traditional Vedic remedies.",
      },
      {
        id: "havan",
        title: "Special Havan & Anushthan",
        description:
          "Maa Baglamukhi and Vedic havans performed faithfully as per shastric vidhi.",
      },
      {
        id: "mahavidya",
        title: "Das Mahavidya Pujan",
        description:
          "Traditional Das Mahavidya upasana and personalized sankalp pujan.",
      },
    ],
    primaryCta: "Seek Guidance",
    whatsappMsg:
      "Namaskar Acharya Vashishth Sanjayniwas Tiwari Ji, I would like guidance regarding Kundli consultation and rituals.",
    portraitLocation: "Maa Baglamukhi Siddhpeeth, Nalkheda",
    portraitAlt:
      "Acharya Vashishth Sanjayniwas Tiwari Ji — Jyotishacharya and Bhagwatacharya in traditional turban and shawl",
    detailedFactsTitle: "Lineage, Experience & Core Practice",
    detailedFacts: [
      { label: "Vedic Experience", value: "25+ Years of Shastric Service" },
      { label: "Institution", value: "Shri Mateshwari Jankalyan Jyotish evam Vastu" },
      { label: "Main Center", value: "56 Darwaza, Pirawa, Jhalawar (Raj.) 326034" },
      { label: "Siddhpeeth Seva", value: "Maa Baglamukhi Siddhpeeth, Nalkheda (M.P.)" },
    ],
    detailedNote:
      "Handwritten Janampatrika, matchmaking, Mirchi Havan & Siddh Yantra, Mahamrityunjay & Navchandi anushthan, Rudrabhishek, Mangal Bhat puja, Vastu floor planning, temple deity consecration, and musical Sangeetmay Phere — each ritual is conducted faithfully as per Vedic vidhi.",
  },
};
