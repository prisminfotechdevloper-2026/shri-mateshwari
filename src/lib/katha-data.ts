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
  detailedBio: string;
  detailedListHeading: string;
}

export interface KathaHeroSlide {
  id: string;
  desktopSrc: string;
  mobileSrc: string;
  label: string;
  alt: string;
}

export interface KathaProgramDetail {
  id: string;
  title: string;
  duration: string;
  description: string;
  highlights: readonly string[];
  whatsappMsg: string;
}

export interface KathaDayStep {
  day: string;
  time: string;
  title: string;
}

export interface KathaTeaching {
  title: string;
  description: string;
}

export interface KathaRelatedLink {
  title: string;
  description: string;
  href: string;
}

export interface KathaPageContent {
  hero: {
    eyebrow: string;
    heading: string;
    presenterLine: string;
    subtitle: string;
    primaryCta: string;
    whatsappCta: string;
    whatsappMsg: string;
    pauseLabel: string;
    playLabel: string;
    slides: readonly KathaHeroSlide[];
  };
  programs: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    highlightsTitle: string;
    bookCta: string;
    whatsappCta: string;
    allOptionsLabel: string;
    items: readonly KathaProgramDetail[];
  };
  sevenDay: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    steps: readonly KathaDayStep[];
  };
  teachingsAndHost: {
    teachingsEyebrow: string;
    teachingsHeading: string;
    teachings: readonly KathaTeaching[];
    checklistEyebrow: string;
    checklistHeading: string;
    checklist: readonly string[];
  };
  related: {
    heading: string;
    linkLabel: string;
    items: readonly KathaRelatedLink[];
  };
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
    detailedBio:
      "आचार्य वशिष्ठ संजयनिवास तिवारी जी के सान्निध्य एवं संस्कारों में शिक्षा प्राप्त दिशा तिवारी शास्त्री भावपूर्ण भजनों, सरल लोकभाषा और शास्त्रीय प्रसंगों के माध्यम से कथाओं का वाचन करती हैं। प्रत्येक आयोजन का उद्देश्य परिवार और समाज में भक्ति, संस्कार एवं सकारात्मक वातावरण का संचार करना होता है।",
    detailedListHeading: "दिशा तिवारी शास्त्री द्वारा सम्पन्न प्रमुख कथा एवं पाठ",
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
    detailedBio:
      "Guided closely by Acharya Vashishth Sanjayniwas Tiwari Ji, Disha Tiwari Shastri narrates sacred Kathas with heartfelt devotional music, clear accessible language, and scriptural discipline—fostering devotion, family values, and spiritual calm in every gathering.",
    detailedListHeading: "Featured Kathas & Paath by Disha Tiwari Shastri",
  },
};

export const KATHA_PAGE_CONTENT: Record<Lang, KathaPageContent> = {
  hi: {
    hero: {
      eyebrow: "संगीतमय कथा एवं पाठ महोत्सव",
      heading: "पावन कथा, भक्ति एवं संस्कारों का संगम",
      presenterLine:
        "दिशा तिवारी शास्त्री • आचार्य वशिष्ठ संजयनिवास तिवारी जी के मार्गदर्शन में",
      subtitle:
        "कलश यात्रा, व्यास पूजन, भावपूर्ण भजनों और शास्त्रोक्त विधि के साथ श्रीमद्भागवत, पितृ (गुप्त) भागवत, शिव महापुराण, श्रीराम कथा, नानी बाई रो मायरो, सत्यनारायण कथा एवं सुंदरकांड पाठ।",
      primaryCta: "कथा बुकिंग हेतु संपर्क",
      whatsappCta: "WhatsApp पर चर्चा करें",
      whatsappMsg:
        "नमस्कार, मुझे संगीतमय कथा एवं पाठ आयोजन की तिथि व व्यवस्था के विषय में जानकारी चाहिए।",
      pauseLabel: "रोकें",
      playLabel: "चलाएँ",
      slides: [
        {
          id: "disha",
          desktopSrc: "/images/katha-hero-disha.jpg",
          mobileSrc: "/images/disha-tiwari-portrait.jpg",
          label: "दिशा तिवारी शास्त्री",
          alt: "कथावाचिका दिशा तिवारी शास्त्री पारंपरिक पगड़ी एवं पुष्पमाला के साथ",
        },
        {
          id: "pandit",
          desktopSrc: "/images/katha-hero-pandit.jpg",
          mobileSrc: "/images/hero-raw-1.jpg",
          label: "आचार्य वशिष्ठ संजयनिवास तिवारी जी",
          alt: "आचार्य वशिष्ठ संजयनिवास तिवारी जी वैदिक हवन अनुष्ठान करते हुए",
        },
      ],
    },
    programs: {
      eyebrow: "प्रमुख कथा आयोजन",
      heading: "संगीतमय कथा एवं पाठ की सम्पूर्ण जानकारी",
      subtitle:
        "किसी भी कथा या पाठ पर क्लिक करें और उसकी अवधि, प्रमुख विशेषताएँ व बुकिंग जानकारी नीचे देखें।",
      highlightsTitle: "आयोजन की प्रमुख विशेषताएँ",
      bookCta: "बुकिंग फ़ॉर्म भरें",
      whatsappCta: "WhatsApp पर पूछें",
      allOptionsLabel: "सभी कथाएँ देखें",
      items: [
        {
          id: "bhagwat",
          title: "श्रीमद्भागवत कथा महोत्सव",
          duration: "7 दिवसीय संगीतमय विधान",
          description:
            "कलश यात्रा, व्यास पूजन, मधुर भजन, झांकी व दैनिक संध्या आरती के साथ शास्त्रसम्मत सात दिवसीय भागवत कथा महोत्सव।",
          highlights: [
            "कलश यात्रा समन्वय एवं व्यास पूजन",
            "मधुर भजन, कथा प्रसंग एवं उत्सव झांकियाँ",
            "दैनिक संध्या आरती, प्रसाद व अंतिम दिन पूर्णाहुति",
          ],
          whatsappMsg:
            "नमस्कार, मुझे संगीतमय श्रीमद्भागवत कथा महोत्सव की जानकारी चाहिए।",
        },
        {
          id: "pitru-bhagwat",
          title: "पितृ (गुप्त) भागवत कथा",
          duration: "7 दिवसीय / पारिवारिक संकल्प",
          description:
            "पितरों की शांति, सद्गति एवं पारिवारिक मंगल कामना हेतु विशेष श्रद्धा एवं नियमपूर्वक सम्पन्न की जाने वाली पितृ भागवत कथा।",
          highlights: [
            "पितृ स्मरण, संकल्प एवं पारंपरिक विधान",
            "एकाग्रचित्त शांत कथा वाचन व दैनिक पाठ",
            "तर्पण मार्गदर्शन एवं अंतिम दिवस पूर्णाहुति",
          ],
          whatsappMsg:
            "नमस्कार, मुझे पितृ (गुप्त) भागवत कथा के आयोजन की जानकारी चाहिए।",
        },
        {
          id: "shiv",
          title: "शिव महापुराण कथा",
          duration: "7 दिवसीय / संक्षिप्त पाठ",
          description:
            "महादेव चरित्र, शिव महिमा, रुद्राभिषेक एवं शांति विधान के साथ भावपूर्ण कथा आयोजन — गाँव व शहर दोनों स्थानों पर उपलब्ध।",
          highlights: [
            "शिव महिमा व जीवनोपयोगी प्रसंग वाचन",
            "रुद्राभिषेक एवं पूजन विधि मार्गदर्शन",
            "संगीतमय भजन, आरती व शांति समापन",
          ],
          whatsappMsg:
            "नमस्कार, मुझे शिव महापुराण कथा के आयोजन की जानकारी चाहिए।",
        },
        {
          id: "ram",
          title: "श्रीराम कथा",
          duration: "3 / 7 / 9 दिवसीय",
          description:
            "मर्यादा पुरुषोत्तम श्रीराम के आदर्श, भक्ति और पारिवारिक संस्कारों पर केंद्रित संगीतमय राम कथा।",
          highlights: [
            "चौपाई गायन व मधुर भजन मंडल समन्वय",
            "शुभ मुहूर्त एवं दिवस संख्या का लचीला चयन",
            "सरल, भावपूर्ण लोकभाषा में प्रस्तुति",
          ],
          whatsappMsg:
            "नमस्कार, मुझे श्रीराम कथा आयोजन की जानकारी चाहिए।",
        },
        {
          id: "mayro",
          title: "नानी बाई रो मायरो",
          duration: "1 से 3 दिवसीय आयोजन",
          description:
            "भक्त नरसी जी की अनन्य भक्ति और श्रीकृष्ण कृपा के भावपूर्ण प्रसंगों पर आधारित संगीतमय मायरो प्रस्तुति।",
          highlights: [
            "संगीतमय भावपूर्ण प्रसंग एवं कीर्तन",
            "पारिवारिक व सामाजिक उत्सवों हेतु उपयुक्त",
            "सरल व्यवस्था व WhatsApp द्वारा समन्वय",
          ],
          whatsappMsg:
            "नमस्कार, मुझे नानी बाई रो मायरो आयोजन की जानकारी चाहिए।",
        },
        {
          id: "satyanarayan",
          title: "श्री सत्यनारायण कथा",
          duration: "एक दिवसीय मांगलिक पूजन",
          description:
            "मांगलिक अवसरों, गृह प्रवेश, व्यापार शुभारंभ व पारिवारिक सुख-शांति हेतु पारंपरिक सत्यनारायण पूजन, कथा एवं प्रसाद व्यवस्था।",
          highlights: [
            "गणपति, कलश व नवग्रह पूजन सहित कथा",
            "शुभ मुहूर्त अनुसार सुगम पारिवारिक आयोजन",
            "आरती एवं पंचामृत/प्रसाद वितरण मार्गदर्शन",
          ],
          whatsappMsg:
            "नमस्कार, मुझे श्री सत्यनारायण कथा एवं पूजन की जानकारी चाहिए।",
        },
        {
          id: "sundarkand",
          title: "सुंदरकांड पाठ",
          duration: "संगीतमय संध्या / विशेष पाठ",
          description:
            "श्री हनुमान जी की आराधना, सकारात्मक ऊर्जा एवं पारिवारिक मंगल कामना हेतु संगीतमय सुंदरकांड पाठ का आयोजन।",
          highlights: [
            "सस्वर चौपाई पाठ एवं भक्तिमय संकीर्तन",
            "घर, मंदिर एवं सामूहिक अवसरों हेतु उपयुक्त",
            "हनुमान आरती व प्रसाद सहित समापन",
          ],
          whatsappMsg:
            "नमस्कार, मुझे संगीतमय सुंदरकांड पाठ आयोजन की जानकारी चाहिए।",
        },
      ],
    },
    sevenDay: {
      eyebrow: "भागवत कथा क्रम",
      heading: "सात दिवसीय श्रीमद्भागवत कथा प्रवाह",
      subtitle:
        "पारंपरिक सात दिवसीय भागवत कथा का क्रमिक दैनिक विवरण — प्रत्येक दिन का प्रसंग श्रद्धा और उत्साह के साथ आयोजित होता है।",
      steps: [
        {
          day: "दिन 1",
          time: "प्रातः / दोपहर",
          title: "कलश यात्रा, भागवत महात्म्य व व्यास पूजन",
        },
        {
          day: "दिन 2–3",
          time: "दैनिक सत्र",
          title: "कपिल चरित्र, सती प्रसंग, ध्रुव व प्रह्लाद कथा",
        },
        {
          day: "दिन 4",
          time: "उत्सव दिवस",
          title: "श्रीकृष्ण जन्मोत्सव, बाल लीला व नंद महोत्सव",
        },
        {
          day: "दिन 5–6",
          time: "भक्ति प्रसंग",
          title: "गोवर्धन पूजा, रास लीला, उद्धव गोपी संवाद व रुक्मिणी विवाह",
        },
        {
          day: "दिन 7",
          time: "पूर्णाहुति",
          title: "सुदामा चरित्र, शुकदेव विदाई, हवन व पूर्णाहुति",
        },
      ],
    },
    teachingsAndHost: {
      teachingsEyebrow: "कथा का सार",
      teachingsHeading: "प्रमुख आध्यात्मिक संदेश",
      teachings: [
        {
          title: "भक्ति व कर्म का संतुलन",
          description:
            "रोज़मर्रा के दायित्वों के साथ ईश्वर स्मरण जीवन को स्थिरता और सकारात्मकता देता है।",
        },
        {
          title: "पारिवारिक समरसता",
          description:
            "कथा के प्रसंग बड़ों के सम्मान, सेवा और परिवार में स्वस्थ संवाद को मज़बूत करते हैं।",
        },
        {
          title: "सत्संग व संयम",
          description:
            "भ्रम व चिंता के स्थान पर धैर्य, दान और सत्य आचरण का मार्ग जीवन को सरल बनाता है।",
        },
      ],
      checklistEyebrow: "आयोजक मार्गदर्शिका",
      checklistHeading: "कथा आयोजन से पूर्व मुख्य तैयारी",
      checklist: [
        "कथा स्थल का स्थान (गाँव/शहर), संभावित माह और दिनों की संख्या तय करें।",
        "मुख्य यजमान का पूरा नाम, गोत्र और कलश यात्रा के लिए श्रद्धालुओं की अनुमानित संख्या नोट करें।",
        "व्यास पीठ, माइक/साउंड, आसन, जल व दैनिक आरती की मूल व्यवस्था रखें।",
        "भंडारा या प्रसाद वितरण करना हो तो अंतिम दिन की सूची पहले से साझा करें।",
      ],
    },
    related: {
      heading: "संबंधित वैदिक सेवाएँ एवं जानकारी",
      linkLabel: "देखें",
      items: [
        {
          title: "हवन, पूजा एवं दस महाविद्या",
          description: "कथा समापन हवन, दोष निवारण एवं विशेष अनुष्ठान विकल्प।",
          href: "/havan-puja",
        },
        {
          title: "आचार्य जी एवं सिद्धपीठ परिचय",
          description: "25+ वर्षों का अनुभव, दिशा तिवारी शास्त्री एवं नलखेड़ा इतिहास।",
          href: "/about",
        },
        {
          title: "कथा तिथि व बुकिंग संपर्क",
          description: "एकीकृत बुकिंग फ़ॉर्म भरें या सीधे WhatsApp पर चर्चा करें।",
          href: "/contact#booking",
        },
      ],
    },
  },
  en: {
    hero: {
      eyebrow: "Musical Katha & Paath Festival",
      heading: "Sacred Katha, Devotion & Timeless Values",
      presenterLine:
        "Disha Tiwari Shastri • Under the guidance of Acharya Vashishth Sanjayniwas Tiwari Ji",
      subtitle:
        "Traditional Shrimad Bhagwat, Pitru (Gupt) Bhagwat, Shiv Mahapuran, Shri Ram Katha, Nani Bai Ro Mayro, Satyanarayan Katha & Sundarkand Paath with Kalash Yatra, devotional music, and shastric vidhi.",
      primaryCta: "Book a Katha",
      whatsappCta: "Discuss on WhatsApp",
      whatsappMsg:
        "Namaskar, I would like details about dates and arrangements for organizing a musical Katha or Paath.",
      pauseLabel: "Pause",
      playLabel: "Play",
      slides: [
        {
          id: "disha",
          desktopSrc: "/images/katha-hero-disha.jpg",
          mobileSrc: "/images/disha-tiwari-portrait.jpg",
          label: "Disha Tiwari Shastri",
          alt: "Katha Vachika Disha Tiwari Shastri in traditional orange turban and garlands",
        },
        {
          id: "pandit",
          desktopSrc: "/images/katha-hero-pandit.jpg",
          mobileSrc: "/images/hero-raw-1.jpg",
          label: "Acharya Vashishth Sanjayniwas Tiwari Ji",
          alt: "Acharya Vashishth Sanjayniwas Tiwari Ji performing sacred Vedic Havan",
        },
      ],
    },
    programs: {
      eyebrow: "Featured Programs",
      heading: "Complete Katha & Paath Offerings",
      subtitle:
        "Click any Katha or Paath below to view its duration, highlights, and booking details.",
      highlightsTitle: "Program Highlights",
      bookCta: "Open Booking Form",
      whatsappCta: "Ask on WhatsApp",
      allOptionsLabel: "All Kathas",
      items: [
        {
          id: "bhagwat",
          title: "Shrimad Bhagwat Katha Mahotsav",
          duration: "7-Day Musical Recital",
          description:
            "Shastric seven-day Bhagwat recital featuring Kalash Yatra, Vyas Poojan, devotional bhajans, tableaux, and evening Aarti.",
          highlights: [
            "Kalash yatra coordination & Vyas poojan",
            "Devotional bhajans, episodes & celebration tableaux",
            "Daily evening Aarti, prasad & Day 7 purnahuti",
          ],
          whatsappMsg:
            "Namaskar, I would like details on organizing Shrimad Bhagwat Katha Mahotsav.",
        },
        {
          id: "pitru-bhagwat",
          title: "Pitru (Gupt) Bhagwat Katha",
          duration: "7-Day / Family Sankalp",
          description:
            "Dedicated Bhagwat Katha conducted with reverence and discipline for ancestral peace and family harmony.",
          highlights: [
            "Ancestral remembrance & traditional sankalp",
            "Calm, focused daily recitation & reflection",
            "Tarpan guidance & concluding purnahuti",
          ],
          whatsappMsg:
            "Namaskar, I would like details about Pitru (Gupt) Bhagwat Katha.",
        },
        {
          id: "shiv",
          title: "Shiv Mahapuran Katha",
          duration: "7-Day / Concise Recital",
          description:
            "Devotional narration of Lord Shiva's grace with Rudrabhishek guidance and peace rituals — available in cities and villages.",
          highlights: [
            "Shiva discourse & spiritual reflections",
            "Rudrabhishek & worship vidhi guidance",
            "Musical bhajans, Aarti & peaceful conclusion",
          ],
          whatsappMsg:
            "Namaskar, I would like details on organizing Shiv Mahapuran Katha.",
        },
        {
          id: "ram",
          title: "Shri Ram Katha",
          duration: "3 / 7 / 9 Days",
          description:
            "Musical Ram Katha centered on righteousness, devotion, and enduring family values.",
          highlights: [
            "Chaupai singing & devotional music coordination",
            "Flexible 3, 7, or 9-day muhurat planning",
            "Warm, accessible devotional narration",
          ],
          whatsappMsg:
            "Namaskar, I would like details on organizing Shri Ram Katha.",
        },
        {
          id: "mayro",
          title: "Nani Bai Ro Mayro",
          duration: "1 to 3-Day Event",
          description:
            "Heartfelt musical narration celebrating devotee Narsi Mehta's unwavering faith and Lord Shri Krishna's grace.",
          highlights: [
            "Musical devotional episodes & kirtan",
            "Ideal for family & community gatherings",
            "Smooth coordination via WhatsApp",
          ],
          whatsappMsg:
            "Namaskar, I would like details on Nani Bai Ro Mayro.",
        },
        {
          id: "satyanarayan",
          title: "Shri Satyanarayan Katha",
          duration: "1-Day Auspicious Puja",
          description:
            "Traditional Satyanarayan puja, Katha, and prasad guidance for auspicious milestones, griha pravesh, and family peace.",
          highlights: [
            "Ganpati, Kalash & Navgraha puja included",
            "Scheduled smoothly per auspicious muhurat",
            "Aarti & prasad distribution guidance",
          ],
          whatsappMsg:
            "Namaskar, I would like details on Shri Satyanarayan Katha & puja.",
        },
        {
          id: "sundarkand",
          title: "Sundarkand Paath",
          duration: "Musical Evening / Special Paath",
          description:
            "Devotional musical recitation of Shri Sundarkand honoring Lord Hanuman for calm, courage, and auspiciousness.",
          highlights: [
            "Melodic chaupai recitation & sankirtan",
            "Suitable for homes, temples & group events",
            "Concluding Hanuman Aarti & prasad",
          ],
          whatsappMsg:
            "Namaskar, I would like details on musical Sundarkand Paath.",
        },
      ],
    },
    sevenDay: {
      eyebrow: "Bhagwat Flow",
      heading: "Seven-Day Shrimad Bhagwat Katha Schedule",
      subtitle:
        "Traditional day-by-day progression of a seven-day Bhagwat Katha — each day brings timeless devotional episodes.",
      steps: [
        {
          day: "Day 1",
          time: "Morning / Afternoon",
          title: "Kalash Yatra, Mahatmya & Vyas Poojan",
        },
        {
          day: "Day 2–3",
          time: "Daily Sessions",
          title: "Kapil, Sati, Dhruv & Prahlad Episodes",
        },
        {
          day: "Day 4",
          time: "Celebration Day",
          title: "Krishna Janmotsav, Bal Leela & Nand Utsav",
        },
        {
          day: "Day 5–6",
          time: "Devotion Episodes",
          title: "Govardhan Puja, Raas Leela & Rukmini Vivah",
        },
        {
          day: "Day 7",
          time: "Purnahuti",
          title: "Sudama Charitra, Shukdev Vidai, Havan & Purnahuti",
        },
      ],
    },
    teachingsAndHost: {
      teachingsEyebrow: "Core Essence",
      teachingsHeading: "Key Spiritual Teachings",
      teachings: [
        {
          title: "Balance of Bhakti & Duty",
          description:
            "Steady devotion alongside daily responsibilities brings clarity and calm.",
        },
        {
          title: "Family Harmony",
          description:
            "Episodes reinforce respect, service, and healthy dialogue across generations.",
        },
        {
          title: "Satsang & Restraint",
          description:
            "Patience, charity, and truthfulness over worry or hesitation.",
        },
      ],
      checklistEyebrow: "Host Guide",
      checklistHeading: "Preparation Checklist for Organizers",
      checklist: [
        "Decide venue location (village/city), preferred month, and number of days.",
        "Note main yajman name, gotra, and approximate Kalash Yatra participants.",
        "Keep Vyas peeth, sound setup, seating, water, and Aarti essentials ready.",
        "Share prasad or bhandara plans in advance for Day 7 coordination.",
      ],
    },
    related: {
      heading: "Related Vedic Services & Information",
      linkLabel: "Explore",
      items: [
        {
          title: "Havan, Puja & Das Mahavidya",
          description: "Concluding Havan tiers, dosha nivaran, and special anushthans.",
          href: "/havan-puja",
        },
        {
          title: "About Acharya Ji & Nalkheda Dham",
          description: "25+ years of experience, Disha Tiwari Shastri & temple history.",
          href: "/about",
        },
        {
          title: "Booking & Schedule Inquiry",
          description: "Submit the unified booking form or message directly on WhatsApp.",
          href: "/contact#booking",
        },
      ],
    },
  },
};
