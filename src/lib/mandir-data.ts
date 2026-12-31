import type { Lang } from "@/lib/i18n";

export interface MandirSlide {
  id: string;
  number: string;
  image: string;
  fit: "cover" | "contain";
  eyebrow: string;
  title: string;
  detail: string;
  highlightNote: string;
  alt: string;
}

export interface MandirHistoryContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  prevLabel: string;
  nextLabel: string;
  pauseLabel: string;
  playLabel: string;
  slides: readonly MandirSlide[];
}

export const MANDIR_HISTORY_CONTENT: Record<Lang, MandirHistoryContent> = {
  hi: {
    eyebrow: "पावन इतिहास एवं महिमा",
    heading: "माँ बगलामुखी सिद्धपीठ, नलखेड़ा",
    subtitle:
      "अष्टम महाविद्या माँ पीताम्बरा बगलामुखी के इस प्राचीन सिद्धपीठ का दिव्य इतिहास, गर्भगृह दर्शन एवं परंपरागत महत्व — प्रत्येक चित्र के साथ संक्षिप्त विवरण देखें।",
    prevLabel: "पिछला चित्र",
    nextLabel: "अगला चित्र",
    pauseLabel: "स्लाइड रोकें",
    playLabel: "स्लाइड चलाएँ",
    slides: [
      {
        id: "singhmukhi-dham",
        number: "01",
        image: "/images/mandir/mandir-nalkheda.jpg",
        fit: "cover",
        eyebrow: "सिद्धपीठ परिचय व स्थापना परंपरा",
        title: "सिंहमुखी द्वार एवं महाभारतकालीन मान्यता",
        detail:
          "मध्य प्रदेश के आगर मालवा जिले में स्थित माँ बगलामुखी सिद्धपीठ, नलखेड़ा को देश के प्रमुख प्राचीन शक्ति स्थलों में माना जाता है। परंपरागत मान्यता के अनुसार महाभारत काल में भगवान श्रीकृष्ण के मार्गदर्शन पर धर्मराज युधिष्ठिर ने धर्म व विजय की कामना से इस पावन भूमि पर माँ बगलामुखी की आराधना और अनुष्ठान किया था।",
        highlightNote: "आगर मालवा (म.प्र.) • विश्वप्रसिद्ध सिद्धपीठ",
        alt: "माँ बगलामुखी मंदिर नलखेड़ा का सिंहमुखी प्रवेश द्वार, मुख्य शिखर एवं दीपस्तंभ",
      },
      {
        id: "garbhagriha-red",
        number: "02",
        image: "/images/mandir/maa-darshan-red.jpg",
        fit: "contain",
        eyebrow: "गर्भगृह दिव्य दर्शन",
        title: "त्रिमूखी माँ बगलामुखी का पावन स्वरूप",
        detail:
          "सिद्धपीठ के मुख्य गर्भगृह में माँ बगलामुखी तीन दिव्य स्वरूपों (त्रिमूखी) के रूप में विराजमान हैं। परंपरा में इन तीनों मुखों को माँ महालक्ष्मी, माँ महासरस्वती एवं माँ महाकाली के संयुक्त तेजोमय स्वरूप के रूप में श्रद्धा से पूजा जाता है।",
        highlightNote: "महालक्ष्मी • महासरस्वती • महाकाली",
        alt: "माँ बगलामुखी नलखेड़ा गर्भगृह में लाल चुनरी एवं मुकुट के साथ त्रिमूखी दिव्य दर्शन",
      },
      {
        id: "garbhagriha-blue",
        number: "03",
        image: "/images/mandir/maa-darshan-blue.jpg",
        fit: "contain",
        eyebrow: "पीताम्बरा उपासना एवं भैरव दर्शन",
        title: "अष्टम महाविद्या साधना एवं रक्षा परंपरा",
        detail:
          "दस महाविद्याओं में अष्टम महाविद्या माँ बगलामुखी (पीताम्बरा देवी) को स्तम्भन शक्ति, वाक् संयम, सत्य की रक्षा एवं बाधाओं के निवारण हेतु आराधित किया जाता है। गर्भगृह के समीप ही श्री भैरव जी की भी स्थापना है, जिनके दर्शन के साथ पूजा परंपरा पूर्ण मानी जाती है।",
        highlightNote: "ॐ ह्लीं बगलामुखी देव्यै नमः",
        alt: "माँ बगलामुखी गर्भगृह दर्शन और समीप स्थित श्री भैरव जी का पावन स्थान",
      },
      {
        id: "mukhya-mandap",
        number: "04",
        image: "/images/mandir/dham-mukhya-mandir.jpg",
        fit: "cover",
        eyebrow: "मुख्य मंदिर प्रांगण",
        title: "श्रद्धा, हवन एवं दर्शन परंपरा",
        detail:
          "पीत एवं रक्त वर्ण के पावन रंगों से सुसज्जित मुख्य मंदिर मंडप में प्रतिदिन देश-विदेश से श्रद्धालु दर्शन, वैदिक हवन और विशेष अनुष्ठान के लिए पधारते हैं। मंदिर परिसर में निरंतर मंत्रोच्चार, घंटियों की ध्वनि और सकारात्मक आध्यात्मिक वातावरण अनुभव होता है।",
        highlightNote: "नित्य दर्शन एवं शास्त्रोक्त हवन व्यवस्था",
        alt: "माँ बगलामुखी मंदिर नलखेड़ा का पीले और लाल रंग का मुख्य मंडप एवं श्रद्धालु",
      },
      {
        id: "deepstambh-aangan",
        number: "05",
        image: "/images/mandir/dham-stambh-aangan.jpg",
        fit: "cover",
        eyebrow: "सिद्धपीठ स्थापत्य",
        title: "पावन दीपस्तंभ एवं मंदिर आंगन",
        detail:
          "मंदिर प्रांगण का भव्य बहुस्तरीय दीपस्तंभ और सिंह प्रतिमाएँ सिद्धपीठ की विशेष पहचान हैं। नवरात्रि, माँ बगलामुखी जयंती एवं विशेष पर्वों पर जब यह दीपस्तंभ प्रज्वलित होता है, तब संपूर्ण परिसर दिव्य आभा और श्रद्धा से आलोकित हो उठता है।",
        highlightNote: "नवरात्रि एवं बगलामुखी जयंती महोत्सव",
        alt: "नलखेड़ा माँ बगलामुखी सिद्धपीठ आंगन का भव्य दीपस्तंभ और सिंह प्रतिमाएँ",
      },
      {
        id: "lakhundar-river",
        number: "06",
        image: "/images/mandir/dham-lakhundar-river.jpg",
        fit: "cover",
        eyebrow: "पावन प्राकृतिक परिदृश्य",
        title: "पुण्यसलिला लखुंदर नदी का शांत तट",
        detail:
          "माँ बगलामुखी सिद्धपीठ पावन लखुंदर नदी के तट पर स्थित है। जल की शांत धारा, हरियाली एवं एकांत प्राकृतिक परिवेश साधकों और श्रद्धालुओं को ध्यान, मंत्र जाप और आत्मिक शांति की अनुभूति प्रदान करते हैं।",
        highlightNote: "लखुंदर नदी तट • शांत साधना स्थल",
        alt: "माँ बगलामुखी धाम नलखेड़ा के समीप बहती पावन लखुंदर नदी का दृश्य",
      },
    ],
  },
  en: {
    eyebrow: "Sacred Heritage & History",
    heading: "Maa Baglamukhi Siddhpeeth, Nalkheda",
    subtitle:
      "Explore the traditional heritage, sanctum darshan, and spiritual significance of the eighth Mahavidya, Maa Pitambara Baglamukhi — image and story move together.",
    prevLabel: "Previous slide",
    nextLabel: "Next slide",
    pauseLabel: "Pause slideshow",
    playLabel: "Play slideshow",
    slides: [
      {
        id: "singhmukhi-dham",
        number: "01",
        image: "/images/mandir/mandir-nalkheda.jpg",
        fit: "cover",
        eyebrow: "Siddhpeeth Heritage",
        title: "Singhmukhi Gate & Mahabharata Era Tradition",
        detail:
          "Located in Agar Malwa district of Madhya Pradesh, Maa Baglamukhi Siddhpeeth at Nalkheda is revered among India's ancient Shakti Peeth traditions. According to regional lore, during the Mahabharata era, Yudhishthir worshipped Maa Baglamukhi here under the guidance of Lord Shri Krishna.",
        highlightNote: "Agar Malwa (M.P.) • Ancient Siddhpeeth",
        alt: "Singhmukhi entrance gate, shikhara and deepstambh of Maa Baglamukhi temple Nalkheda",
      },
      {
        id: "garbhagriha-red",
        number: "02",
        image: "/images/mandir/maa-darshan-red.jpg",
        fit: "contain",
        eyebrow: "Sanctum Darshan",
        title: "Trimukhi Maa Baglamukhi Divine Form",
        detail:
          "Inside the inner sanctum, Maa Baglamukhi is worshipped in a radiant three-faced (Trimukhi) form. Devotees revere the three faces as a unified embodiment of Maa Mahalakshmi, Maa Mahasaraswati, and Maa Mahakali.",
        highlightNote: "Mahalakshmi • Mahasaraswati • Mahakali",
        alt: "Trimukhi Maa Baglamukhi sanctum darshan adorned in crimson veil and silver crowns",
      },
      {
        id: "garbhagriha-blue",
        number: "03",
        image: "/images/mandir/maa-darshan-blue.jpg",
        fit: "contain",
        eyebrow: "Pitambara Tradition",
        title: "Eighth Mahavidya Worship & Shri Bhairav",
        detail:
          "Revered as the eighth Mahavidya, Maa Baglamukhi (Pitambara Devi) is sought for calm focus, inner strength, protection, and clarity amidst obstacles. Beside the main sanctum stands the shrine of Shri Bhairav Ji, completing the traditional darshan.",
        highlightNote: "Om Hleem Baglamukhi Devyai Namah",
        alt: "Maa Baglamukhi sanctum darshan in blue attire alongside Shri Bhairav Ji shrine",
      },
      {
        id: "mukhya-mandap",
        number: "04",
        image: "/images/mandir/dham-mukhya-mandir.jpg",
        fit: "cover",
        eyebrow: "Main Temple Mandap",
        title: "Daily Darshan, Havan & Devotion",
        detail:
          "Adorned in sacred yellow and crimson tones, the main mandap welcomes devotees from across India for daily darshan, Vedic havans, and sankalp anushthans amid continuous chanting and temple bells.",
        highlightNote: "Daily Darshan & Shastric Havan",
        alt: "Yellow and red main temple pavilion of Maa Baglamukhi Dham Nalkheda",
      },
      {
        id: "deepstambh-aangan",
        number: "05",
        image: "/images/mandir/dham-stambh-aangan.jpg",
        fit: "cover",
        eyebrow: "Sacred Architecture",
        title: "The Iconic Deepstambh Courtyard",
        detail:
          "The tall multi-tiered Deepstambh and guardian lion sculptures anchor the Siddhpeeth courtyard. During Navratri and Baglamukhi Jayanti, the illuminated lamp tower fills the entire temple with serene spiritual glow.",
        highlightNote: "Navratri & Baglamukhi Jayanti Festivals",
        alt: "Iconic Deepstambh lamp tower and guardian lions inside Nalkheda Siddhpeeth courtyard",
      },
      {
        id: "lakhundar-river",
        number: "06",
        image: "/images/mandir/dham-lakhundar-river.jpg",
        fit: "cover",
        eyebrow: "Tranquil Surroundings",
        title: "Banks of the Sacred Lakhundar River",
        detail:
          "Resting peacefully along the banks of the Lakhundar River, the temple complex enjoys a calm, natural setting valued by seekers for quiet meditation, mantra jaap, and reflection.",
        highlightNote: "Lakhundar Riverbank • Peaceful Sadhana",
        alt: "Sacred Lakhundar River flowing beside Maa Baglamukhi Dham Nalkheda",
      },
    ],
  },
};
