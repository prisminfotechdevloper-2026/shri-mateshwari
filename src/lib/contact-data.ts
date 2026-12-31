import type { Lang } from "@/lib/i18n";

export interface RouteDistance {
  place: string;
  distance: string;
  note: string;
}

export interface InquiryCategory {
  id: "havan" | "puja" | "katha" | "astrology";
  label: string;
  services: readonly string[];
  modes: readonly string[];
  showDate: boolean;
  detailsPlaceholder: string;
}

export interface ContactPageContent {
  hero: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    ctaForm: string;
    ctaRoutes: string;
    imageAlt: string;
  };
  infoCards: {
    phoneTitle: string;
    phonePrimaryNote: string;
    phoneSecondaryNote: string;
    pirawaTitle: string;
    siddhpeethTitle: string;
    siddhpeethAddress: string;
    siddhpeethNote: string;
    mapLabel: string;
  };
  form: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categoryLabel: string;
    categories: readonly InquiryCategory[];
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    modeLabel: string;
    dateLabel: string;
    cityLabel: string;
    cityPlaceholder: string;
    detailsLabel: string;
    submitLabel: string;
    errors: {
      name: string;
      phone: string;
    };
    successTitle: string;
    successNote: string;
    reopenLabel: string;
  };
  routes: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    byRoadTitle: string;
    byRoadDesc: string;
    byTrainTitle: string;
    byTrainDesc: string;
    byAirTitle: string;
    byAirDesc: string;
    tableHeading: string;
    colPlace: string;
    colDistance: string;
    colNote: string;
    distances: readonly RouteDistance[];
    stationsHeading: string;
    stations: readonly RouteDistance[];
    airportNote: string;
  };
}

export const GOOGLE_MAPS_NALKHEDA_URL =
  "https://www.google.com/maps/search/?api=1&query=Maa+Baglamukhi+Temple+Nalkheda+Madhya+Pradesh";
export const GOOGLE_MAPS_PIRAWA_URL =
  "https://www.google.com/maps/search/?api=1&query=56+Darwaza+Pirawa+Jhalawar+Rajasthan+326034";

export const CONTACT_CONTENT: Record<Lang, ContactPageContent> = {
  hi: {
    hero: {
      eyebrow: "संपर्क एवं बुकिंग",
      heading: "पूजा, हवन एवं कथा हेतु संपर्क करें",
      subtitle:
        "माँ बगलामुखी सिद्धपीठ, नलखेड़ा एवं श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु, पिड़ावा (झालावाड़) — प्रत्यक्ष व ऑनलाइन संकल्प सेवा एवं मार्गदर्शन उपलब्ध।",
      ctaForm: "बुकिंग व संदेश फ़ॉर्म",
      ctaRoutes: "मंदिर पहुँचने का मार्ग",
      imageAlt:
        "माँ बगलामुखी सिद्धपीठ, नलखेड़ा का सिंहमुखी प्रवेश द्वार, मुख्य शिखर एवं दीपस्तंभ",
    },
    infoCards: {
      phoneTitle: "सीधा संपर्क एवं WhatsApp",
      phonePrimaryNote: "प्राथमिक एवं WhatsApp नंबर",
      phoneSecondaryNote: "वैकल्पिक संपर्क नंबर",
      pirawaTitle: "पिड़ावा मुख्य केंद्र",
      siddhpeethTitle: "माँ बगलामुखी सिद्धपीठ",
      siddhpeethAddress: "माँ बगलामुखी मंदिर, नलखेड़ा, जिला — आगर मालवा (म.प्र.)",
      siddhpeethNote: "लखुंदर नदी तट • नित्य दर्शन एवं हवन व्यवस्था",
      mapLabel: "Google Maps पर देखें",
    },
    form: {
      eyebrow: "एकीकृत बुकिंग एवं संपर्क फ़ॉर्म",
      title: "श्रेणी चुनें और अपना अनुरोध भेजें",
      subtitle:
        "हवन, पूजा, कथा या ज्योतिषीय परामर्श — नीचे श्रेणी चुनते ही संबंधित विकल्प खुल जाएंगे और आपका विवरण सीधे WhatsApp पर तैयार हो जाएगा।",
      categoryLabel: "1. सेवा श्रेणी चुनें",
      categories: [
        {
          id: "havan",
          label: "हवन व अनुष्ठान",
          services: [
            "माँ बगलामुखी विशेष हवन",
            "मिर्ची हवन एवं सिद्ध यंत्र",
            "सामान्य वैदिक हवन (₹2,100)",
            "विशेष हवन (₹4,551)",
            "महाविशेष हवन (₹11,100)",
            "मंत्र जाप अनुष्ठान (₹15,551)",
            "महाअनुष्ठान एवं पूर्णाहुति",
            "दस महाविद्या साधना एवं पूजन",
            "महामृत्युंजय जाप एवं अनुष्ठान",
            "दुर्गा सप्तशती एवं नवचंडी अनुष्ठान",
            "नवीन मंदिर देव स्थापना",
          ],
          modes: [
            "नलखेड़ा सिद्धपीठ (प्रत्यक्ष)",
            "पिड़ावा केंद्र (झालावाड़)",
            "ऑनलाइन संकल्प सेवा",
            "स्थल / घर पर",
          ],
          showDate: true,
          detailsPlaceholder: "गोत्र, परिवार सदस्यों की संख्या या विशेष संकल्प विवरण...",
        },
        {
          id: "puja",
          label: "वैदिक पूजा व दोष निवारण",
          services: [
            "वास्तु पूजन एवं वास्तु शांति",
            "नवग्रह शांति पूजा",
            "मंगल दोष निवारण पूजा",
            "मंगल भात पूजा",
            "कालसर्प दोष निवारण पूजा",
            "पितृ दोष निवारण पूजा",
            "गृह शांति पूजा",
            "श्री रुद्राभिषेक एवं नक्षत्र शांति",
            "श्री सूक्त एवं पुरुष सूक्त पाठ",
            "संगीतमय फेरे एवं विवाह कार्य",
          ],
          modes: [
            "नलखेड़ा सिद्धपीठ (प्रत्यक्ष)",
            "पिड़ावा केंद्र (झालावाड़)",
            "घर / स्थल पर",
            "ऑनलाइन संकल्प सेवा",
          ],
          showDate: true,
          detailsPlaceholder: "भवन/पूजा संबंधी विशेष विवरण या प्रश्न...",
        },
        {
          id: "katha",
          label: "कथा एवं सुंदरकांड",
          services: [
            "संगीतमय श्रीमद्भागवत कथा",
            "पितृ (गुप्त) भागवत कथा",
            "शिव महापुराण कथा",
            "श्रीराम कथा",
            "नानी बाई रो मायरो",
            "श्री सत्यनारायण कथा",
            "सुंदरकांड पाठ",
          ],
          modes: [
            "आयोजन स्थल पर (प्रत्यक्ष)",
            "पिड़ावा / नलखेड़ा क्षेत्र",
            "दिशा तिवारी शास्त्री जी से चर्चा",
          ],
          showDate: true,
          detailsPlaceholder: "आयोजन स्थान, संभावित दिन या व्यवस्था संबंधी विवरण...",
        },
        {
          id: "astrology",
          label: "ज्योतिष / सामान्य परामर्श",
          services: [
            "जन्म कुंडली विश्लेषण",
            "हस्तलिखित जन्मपत्रिका निर्माण",
            "वर-कन्या मिलान एवं विवाह विलंब",
            "वास्तु द्वारा नक्शा एवं समाधान",
            "हस्तरेखा अध्ययन",
            "मुखाकृति अध्ययन (Face Reading)",
            "राशि अनुसार रत्न एवं सिद्ध यंत्र",
            "सामान्य जानकारी एवं कॉलबैक",
          ],
          modes: [
            "फ़ोन कॉल / WhatsApp परामर्श",
            "वीडियो कॉल परामर्श",
            "पिड़ावा केंद्र (प्रत्यक्ष भेंट)",
          ],
          showDate: false,
          detailsPlaceholder: "अपना प्रश्न, जन्म तिथि/समय/स्थान या सामान्य संदेश लिखें...",
        },
      ],
      fullNameLabel: "पूर्ण नाम",
      fullNamePlaceholder: "अपना पूरा नाम लिखें",
      phoneLabel: "मोबाइल नंबर",
      phonePlaceholder: "10 अंकों का मोबाइल नंबर",
      serviceLabel: "2. विशिष्ट सेवा / विषय चुनें",
      modeLabel: "उपयुक्त माध्यम",
      dateLabel: "संभावित तिथि (वैकल्पिक)",
      cityLabel: "शहर / स्थान (वैकल्पिक)",
      cityPlaceholder: "जैसे: इंदौर, उज्जैन, कोटा",
      detailsLabel: "संदेश / अतिरिक्त विवरण (वैकल्पिक)",
      submitLabel: "WhatsApp पर अनुरोध भेजें",
      errors: {
        name: "कृपया अपना पूर्ण नाम दर्ज करें।",
        phone: "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
      },
      successTitle: "आपका अनुरोध WhatsApp पर तैयार है",
      successNote:
        "यह पुष्टि नहीं है — आचार्य जी से संवाद और स्वीकृति के बाद ही तिथि व बुकिंग पक्की मानी जाएगी।",
      reopenLabel: "WhatsApp पुनः खोलें",
    },
    routes: {
      eyebrow: "यात्रा मार्गदर्शन",
      heading: "माँ बगलामुखी मंदिर, नलखेड़ा तक पहुँचने का मार्ग",
      subtitle:
        "नलखेड़ा (जिला आगर मालवा, मध्य प्रदेश) सड़क, रेल एवं वायु मार्ग से प्रमुख शहरों से सुगमतापूर्वक जुड़ा है।",
      byRoadTitle: "सड़क मार्ग (By Road)",
      byRoadDesc:
        "उज्जैन, आगर मालवा, इंदौर, भोपाल, पिड़ावा, झालावाड़ एवं कोटा से नियमित बस एवं निजी टैक्सी सेवाएँ उपलब्ध हैं।",
      byTrainTitle: "रेल मार्ग (By Train)",
      byTrainDesc:
        "प्रमुख रेलवे जंक्शन उज्जैन (UJN — ~100 किमी) है, जहाँ देशभर से ट्रेनें आती हैं। नज़दीकी छोटे स्टेशन शाजापुर (~58 किमी) व बेरछा (~60 किमी) हैं।",
      byAirTitle: "वायु मार्ग (By Air)",
      byAirDesc:
        "नज़दीकी हवाई अड्डा देवी अहिल्याबाई होलकर अंतरराष्ट्रीय विमानतल, इंदौर (IDR — ~156 किमी) है। एयरपोर्ट से सीधी कैब उपलब्ध रहती है।",
      tableHeading: "प्रमुख शहरों से लगभग दूरी",
      colPlace: "शहर / स्थान",
      colDistance: "लगभग दूरी",
      colNote: "संभावित समय / मार्ग",
      distances: [
        { place: "आगर मालवा (म.प्र.)", distance: "~35 किमी", note: "45–50 मिनट (सड़क मार्ग)" },
        { place: "पिड़ावा (झालावाड़, राज.)", distance: "~65–75 किमी", note: "मुख्य क्षेत्रीय मार्ग से" },
        { place: "उज्जैन (म.प्र.)", distance: "~100 किमी", note: "2–2.5 घंटे (आगर होते हुए)" },
        { place: "झालावाड़ (राज.)", distance: "~115–125 किमी", note: "पिड़ावा / सोयत मार्ग से" },
        { place: "इंदौर (म.प्र.)", distance: "~150–160 किमी", note: "3–3.5 घंटे (उज्जैन होते हुए)" },
        { place: "भोपाल (म.प्र.)", distance: "~180–210 किमी", note: "4–4.5 घंटे (सड़क मार्ग)" },
        { place: "कोटा (राज.)", distance: "~270 किमी", note: "5–6 घंटे (झालावाड़ होते हुए)" },
      ],
      stationsHeading: "नज़दीकी रेलवे स्टेशन एवं एयरपोर्ट",
      stations: [
        { place: "शाजापुर रेलवे स्टेशन (SFY)", distance: "~58 किमी", note: "छोटा स्टेशन (सीमित ठहराव)" },
        { place: "बेरछा रेलवे स्टेशन (SBA)", distance: "~60 किमी", note: "छोटा स्टेशन (सीमित ठहराव)" },
        { place: "उज्जैन जंक्शन (UJN)", distance: "~100 किमी", note: "प्रमुख जंक्शन (सर्वाधिक उपयुक्त)" },
        { place: "इंदौर एयरपोर्ट (IDR)", distance: "~156 किमी", note: "नज़दीकी अंतरराष्ट्रीय विमानतल" },
      ],
      airportNote:
        "* दर्शाई गई दूरियाँ व समय अनुमानित हैं; यातायात व मार्ग के अनुसार भिन्न हो सकते हैं।",
    },
  },
  en: {
    hero: {
      eyebrow: "Contact & Booking",
      heading: "Connect for Puja, Havan & Katha",
      subtitle:
        "Maa Baglamukhi Siddhpeeth, Nalkheda & Shri Mateshwari Jankalyan Jyotish evam Vastu, Pirawa (Jhalawar) — in-person and online sankalp services available.",
      ctaForm: "Booking & Message Form",
      ctaRoutes: "How to Reach Temple",
      imageAlt:
        "Singhmukhi entrance gate, main shikhara and deepstambh of Maa Baglamukhi Temple Nalkheda",
    },
    infoCards: {
      phoneTitle: "Direct Phone & WhatsApp",
      phonePrimaryNote: "Primary & WhatsApp Number",
      phoneSecondaryNote: "Alternate Contact Number",
      pirawaTitle: "Pirawa Main Center",
      siddhpeethTitle: "Maa Baglamukhi Siddhpeeth",
      siddhpeethAddress: "Maa Baglamukhi Temple, Nalkheda, Dist. Agar Malwa (M.P.)",
      siddhpeethNote: "Banks of Lakhundar River • Daily darshan & havan",
      mapLabel: "Open in Google Maps",
    },
    form: {
      eyebrow: "Unified Booking & Contact Form",
      title: "Select a Category & Send Your Request",
      subtitle:
        "Havan, Puja, Katha, or Jyotish guidance — choosing a category shows exact relevant options and prepares your request on WhatsApp.",
      categoryLabel: "1. Choose Service Category",
      categories: [
        {
          id: "havan",
          label: "Havan & Anushthan",
          services: [
            "Maa Baglamukhi Special Havan",
            "Mirchi Havan & Siddh Yantra",
            "General Vedic Havan (₹2,100)",
            "Special Havan (₹4,551)",
            "Maha Vishesh Havan (₹11,100)",
            "Mantra Jaap Anushthan (₹15,551)",
            "Maha Anushthan & Purnahuti",
            "Das Mahavidya Sadhana & Pujan",
            "Mahamrityunjay Jaap & Anushthan",
            "Durga Saptashati & Navchandi",
            "Temple Deity Consecration",
          ],
          modes: [
            "Nalkheda Siddhpeeth (In-person)",
            "Pirawa Center (Jhalawar)",
            "Online Sankalp Service",
            "On-site / At Home",
          ],
          showDate: true,
          detailsPlaceholder: "Gotra, family members, or specific sankalp notes...",
        },
        {
          id: "puja",
          label: "Vedic Puja & Dosha Nivaran",
          services: [
            "Vastu Pujan & Vastu Shanti",
            "Navgraha Shanti Puja",
            "Mangal Dosha Nivaran Puja",
            "Mangal Bhat Puja",
            "Kaalsarp Dosha Nivaran Puja",
            "Pitra Dosha Nivaran Puja",
            "Griha Shanti Puja",
            "Shri Rudrabhishek & Nakshatra Shanti",
            "Shri Sukta & Purush Sukta Paath",
            "Sangeetmay Phere & Wedding Rituals",
          ],
          modes: [
            "Nalkheda Siddhpeeth (In-person)",
            "Pirawa Center (Jhalawar)",
            "At Home / On-site",
            "Online Sankalp Service",
          ],
          showDate: true,
          detailsPlaceholder: "Any specific property, family, or ritual question...",
        },
        {
          id: "katha",
          label: "Katha & Sundarkand",
          services: [
            "Sangeetmay Shrimad Bhagwat Katha",
            "Pitru (Gupt) Bhagwat Katha",
            "Shiv Mahapuran Katha",
            "Shri Ram Katha",
            "Nani Bai Ro Mayro",
            "Shri Satyanarayan Katha",
            "Sundarkand Paath",
          ],
          modes: [
            "At Event Venue (In-person)",
            "Pirawa / Nalkheda Region",
            "Discuss with Disha Tiwari Shastri Ji",
          ],
          showDate: true,
          detailsPlaceholder: "Venue city, approximate days, or arrangement notes...",
        },
        {
          id: "astrology",
          label: "Astrology / General Query",
          services: [
            "Janam Kundli Analysis",
            "Handwritten Janampatrika",
            "Matchmaking & Marriage Guidance",
            "Vastu Floor Plan & Solutions",
            "Palmistry (Hastrekha Study)",
            "Face Reading (Mukhakriti)",
            "Gemstones & Siddh Yantra Advice",
            "General Inquiry & Callback",
          ],
          modes: [
            "Phone Call / WhatsApp Consultation",
            "Video Call Consultation",
            "Pirawa Center (In-person Visit)",
          ],
          showDate: false,
          detailsPlaceholder: "Write your question, birth details, or general message...",
        },
      ],
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "Enter your full name",
      phoneLabel: "Mobile Number",
      phonePlaceholder: "10-digit mobile number",
      serviceLabel: "2. Select Specific Service / Topic",
      modeLabel: "Preferred Mode",
      dateLabel: "Preferred Date (Optional)",
      cityLabel: "City / Location (Optional)",
      cityPlaceholder: "e.g. Indore, Ujjain, Kota",
      detailsLabel: "Message / Additional Details (Optional)",
      submitLabel: "Send Request on WhatsApp",
      errors: {
        name: "Please enter your full name.",
        phone: "Please enter a valid 10-digit mobile number.",
      },
      successTitle: "Your request is ready on WhatsApp",
      successNote:
        "This does not confirm a booking — dates are finalized only after Acharya Ji confirms.",
      reopenLabel: "Open WhatsApp Again",
    },
    routes: {
      eyebrow: "Travel Guide",
      heading: "How to Reach Maa Baglamukhi Temple, Nalkheda",
      subtitle:
        "Nalkheda (Agar Malwa district, Madhya Pradesh) is conveniently connected by road, rail, and air from major cities.",
      byRoadTitle: "By Road",
      byRoadDesc:
        "Regular buses and private taxis operate from Ujjain, Agar Malwa, Indore, Bhopal, Pirawa, Jhalawar, and Kota.",
      byTrainTitle: "By Train",
      byTrainDesc:
        "The recommended major junction is Ujjain Junction (UJN — ~100 km) with nationwide connectivity. Closer smaller stations are Shajapur (~58 km) and Berchha (~60 km).",
      byAirTitle: "By Air",
      byAirDesc:
        "Nearest airport is Devi Ahilyabai Holkar International Airport, Indore (IDR — ~156 km), with direct cabs and buses to Nalkheda.",
      tableHeading: "Approximate Distances from Major Cities",
      colPlace: "City / Town",
      colDistance: "Approx. Distance",
      colNote: "Est. Time / Route",
      distances: [
        { place: "Agar Malwa (M.P.)", distance: "~35 km", note: "45–50 min by road" },
        { place: "Pirawa (Jhalawar, Raj.)", distance: "~65–75 km", note: "Regional road route" },
        { place: "Ujjain (M.P.)", distance: "~100 km", note: "2–2.5 hrs via Agar" },
        { place: "Jhalawar (Raj.)", distance: "~115–125 km", note: "Via Pirawa / Soyat" },
        { place: "Indore (M.P.)", distance: "~150–160 km", note: "3–3.5 hrs via Ujjain" },
        { place: "Bhopal (M.P.)", distance: "~180–210 km", note: "4–4.5 hrs by road" },
        { place: "Kota (Raj.)", distance: "~270 km", note: "5–6 hrs via Jhalawar" },
      ],
      stationsHeading: "Nearest Railway Stations & Airport",
      stations: [
        { place: "Shajapur Railway Station (SFY)", distance: "~58 km", note: "Smaller station (limited halts)" },
        { place: "Berchha Railway Station (SBA)", distance: "~60 km", note: "Smaller station (limited halts)" },
        { place: "Ujjain Junction (UJN)", distance: "~100 km", note: "Major junction (recommended)" },
        { place: "Indore Airport (IDR)", distance: "~156 km", note: "Nearest international airport" },
      ],
      airportNote:
        "* Distances and travel times are approximate and vary by route and traffic conditions.",
    },
  },
};
