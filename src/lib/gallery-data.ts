import type { Lang } from "@/lib/i18n";

export interface PreviousWorkMedia {
  id: string;
  type: "image" | "video";
  src: string;
  title: string;
  tag: string;
  fit: "cover" | "contain";
}

export interface PreviousWorkContent {
  eyebrow: string;
  heading: string;
  viewAllLabel: string;
  photoBadge: string;
  videoBadge: string;
  prevLabel: string;
  nextLabel: string;
  items: readonly PreviousWorkMedia[];
}

export type GalleryPhotoCategory =
  | "all"
  | "mandir"
  | "havan"
  | "katha"
  | "portraits";

export type GalleryVideoCategory = "all" | "havan" | "katha";

export interface GalleryPhotoItem {
  id: string;
  category: Exclude<GalleryPhotoCategory, "all">;
  src: string;
  titleHi: string;
  titleEn: string;
  noteHi: string;
  noteEn: string;
  orientation: "landscape" | "portrait" | "square";
}

export interface GalleryVideoItem {
  id: string;
  category: Exclude<GalleryVideoCategory, "all">;
  src: string;
  duration: string;
  titleHi: string;
  titleEn: string;
  tagHi: string;
  tagEn: string;
  noteHi: string;
  noteEn: string;
}

/**
 * Home preview slider uses the exact same canonical asset URLs as /gallery
 * so visitors moving from Home to /gallery hit 100% browser cache (zero duplicate downloads).
 */
export const PREVIOUS_WORK_CONTENT: Record<Lang, PreviousWorkContent> = {
  hi: {
    eyebrow: "पावन झलकियाँ",
    heading: "पूर्व में सम्पन्न हवन एवं कथा",
    viewAllLabel: "संपूर्ण गैलरी देखें",
    photoBadge: "फ़ोटो",
    videoBadge: "वीडियो",
    prevLabel: "पिछला स्लाइड",
    nextLabel: "अगला स्लाइड",
    items: [
      {
        id: "havan-photo-1",
        type: "image",
        src: "/images/gallery/havan-1.jpeg",
        title: "माँ बगलामुखी वैदिक हवन एवं आहुति",
        tag: "हवन एवं अनुष्ठान",
        fit: "cover",
      },
      {
        id: "puja-video-1",
        type: "video",
        src: "/videos/video3.mp4",
        title: "वैदिक पूजन एवं कलश स्थापना",
        tag: "पूजा पाठ",
        fit: "contain",
      },
      {
        id: "katha-video-1",
        type: "video",
        src: "/videos/video2.mp4",
        title: "संगीतमय श्रीमद्भागवत कथा — व्यासपीठ दर्शन",
        tag: "श्रीमद्भागवत कथा",
        fit: "contain",
      },
      {
        id: "katha-video-2",
        type: "video",
        src: "/videos/video5.mp4",
        title: "श्रीमद्भागवत कथा — पावन आयोजन झलकियाँ",
        tag: "श्रीमद्भागवत कथा",
        fit: "contain",
      },
    ],
  },
  en: {
    eyebrow: "Sacred Glimpses",
    heading: "Previous Havan & Katha",
    viewAllLabel: "View Full Gallery",
    photoBadge: "Photo",
    videoBadge: "Video",
    prevLabel: "Previous slide",
    nextLabel: "Next slide",
    items: [
      {
        id: "havan-photo-1",
        type: "image",
        src: "/images/gallery/havan-1.jpeg",
        title: "Maa Baglamukhi Vedic Havan & Aahuti",
        tag: "Havan & Anushthan",
        fit: "cover",
      },
      {
        id: "puja-video-1",
        type: "video",
        src: "/videos/video3.mp4",
        title: "Vedic Pujan & Kalash Sthapana",
        tag: "Puja Ritual",
        fit: "contain",
      },
      {
        id: "katha-video-1",
        type: "video",
        src: "/videos/video2.mp4",
        title: "Sangeetmay Shrimad Bhagwat Katha — Vyaspeeth",
        tag: "Bhagwat Katha",
        fit: "contain",
      },
      {
        id: "katha-video-2",
        type: "video",
        src: "/videos/video5.mp4",
        title: "Shrimad Bhagwat Katha — Event Highlights",
        tag: "Bhagwat Katha",
        fit: "contain",
      },
    ],
  },
};

/**
 * Curated unique photos only (MD5 & visual duplicates removed):
 * - Skipped mandir/mandir-nalkheda.jpg (exact dup of gallery/baglamukhi-mandir.jpg)
 * - Skipped mandir/maa-darshan-red.jpg (re-encode of gallery/baglamukhi-red.jpg)
 * - Skipped mandir/maa-darshan-blue.jpg (re-encode of gallery/baglamukhi-blue.jpg)
 * - Skipped previous_havan-katha/havan-1.jpeg & havan-2.jpeg (exact dups of gallery/havan-1.jpeg)
 * - Skipped services/acharya.jpg & pandit-about-portrait.jpg (dups of gallery/pandit.jpeg)
 * - Skipped services/katha.jpg (exact dup of gallery/pandit2.jpeg)
 */
export const GALLERY_PHOTOS: readonly GalleryPhotoItem[] = [
  {
    id: "baglamukhi-mandir",
    category: "mandir",
    src: "/images/gallery/baglamukhi-mandir.jpg",
    titleHi: "माँ बगलामुखी सिद्धपीठ, नलखेड़ा",
    titleEn: "Maa Baglamukhi Siddhpeeth, Nalkheda",
    noteHi: "लखुंदर नदी तट पर स्थित प्राचीन माँ पीताम्बरा शक्तिपीठ।",
    noteEn: "Ancient Maa Pitambara Siddhpeeth along the Lakhundar river.",
    orientation: "landscape",
  },
  {
    id: "baglamukhi-red",
    category: "mandir",
    src: "/images/gallery/baglamukhi-red.jpg",
    titleHi: "माँ बगलामुखी — लाल श्रृंगार दर्शन",
    titleEn: "Maa Baglamukhi — Crimson Shringar",
    noteHi: "विशेष अनुष्ठान एवं पूजन दिवस के पावन गर्भगृह दर्शन।",
    noteEn: "Sacred sanctum darshan on special anushthan and puja days.",
    orientation: "portrait",
  },
  {
    id: "baglamukhi-blue",
    category: "mandir",
    src: "/images/gallery/baglamukhi-blue.jpg",
    titleHi: "माँ बगलामुखी — संध्या श्रृंगार दर्शन",
    titleEn: "Maa Baglamukhi — Evening Darshan",
    noteHi: "संध्या श्रृंगार एवं आरती के अलौकिक दर्शन।",
    noteEn: "Divine evening adornment and aarti darshan.",
    orientation: "portrait",
  },
  {
    id: "dham-mukhya-mandir",
    category: "mandir",
    src: "/images/mandir/dham-mukhya-mandir.jpg",
    titleHi: "मुख्य मंदिर शिखर एवं परिक्रमा",
    titleEn: "Main Sanctum & Parikrama",
    noteHi: "सिद्धपीठ परिसर का पीतांबर शिखर एवं श्रद्धालु दर्शन।",
    noteEn: "Golden-yellow main temple spire and devotee courtyard.",
    orientation: "landscape",
  },
  {
    id: "dham-stambh-aangan",
    category: "mandir",
    src: "/images/mandir/dham-stambh-aangan.jpg",
    titleHi: "दीप स्तंभ एवं मंदिर प्रांगण",
    titleEn: "Deep Stambh & Courtyard",
    noteHi: "मुख्य प्रवेश प्रांगण में स्थित भव्य दीप स्तंभ।",
    noteEn: "Iconic Deep Stambh standing in the main temple courtyard.",
    orientation: "landscape",
  },
  {
    id: "dham-lakhundar-river",
    category: "mandir",
    src: "/images/mandir/dham-lakhundar-river.jpg",
    titleHi: "पावन लखुंदर नदी तट",
    titleEn: "Sacred Lakhundar River Bank",
    noteHi: "सिद्धपीठ के समीप बहती पावन लखुंदर नदी का शांत दृश्य।",
    noteEn: "Serene view of the Lakhundar river beside the temple complex.",
    orientation: "landscape",
  },
  {
    id: "havan-1",
    category: "havan",
    src: "/images/gallery/havan-1.jpeg",
    titleHi: "वैदिक हवन एवं आहुति",
    titleEn: "Vedic Havan & Sacred Aahuti",
    noteHi: "प्रज्वलित हवन कुंड में शास्त्रोक्त मंत्रोच्चार के साथ आहुति।",
    noteEn: "Traditional sacred offerings performed with Vedic mantras.",
    orientation: "landscape",
  },
  {
    id: "baglamukhi-havan-samagri",
    category: "havan",
    src: "/images/gallery/baglamukhi-havan-samagri.jpg",
    titleHi: "हवन कुंड एवं जड़ी-बूटी सामग्री",
    titleEn: "Havan Kund & Sacred Samagri",
    noteHi: "संकल्पित वैदिक अनुष्ठान हेतु शुद्ध औषधि व पूजन सामग्री।",
    noteEn: "Prepared sacred herbs, grains, and Vedic ritual setup.",
    orientation: "portrait",
  },
  {
    id: "katha-stage-group",
    category: "katha",
    src: "/images/gallery/katha-stage-group.jpg",
    titleHi: "कथा मंच एवं श्रद्धालु सहभागिता",
    titleEn: "Katha Stage & Devotee Gathering",
    noteHi: "संगीतमय कथा आयोजन में यजमानों एवं श्रद्धालुओं का सम्मान।",
    noteEn: "Celebration and devotee participation during a musical Katha.",
    orientation: "landscape",
  },
  {
    id: "katha-rath-yatra",
    category: "katha",
    src: "/images/gallery/katha-rath-yatra.jpg",
    titleHi: "भव्य कलश एवं रथ शोभायात्रा",
    titleEn: "Kalash & Rath Procession",
    noteHi: "श्रीमद्भागवत कथा शुभारंभ की पारंपरिक रथ शोभायात्रा।",
    noteEn: "Opening devotional procession for Shrimad Bhagwat Katha.",
    orientation: "portrait",
  },
  {
    id: "katha-darshan-group",
    category: "katha",
    src: "/images/gallery/katha-darshan-group.jpg",
    titleHi: "दिव्य झांकी एवं सत्संग दृश्य",
    titleEn: "Divine Jhanki & Satsang",
    noteHi: "कथा महोत्सव के दौरान पावन झांकी दर्शन एवं भजन संध्या।",
    noteEn: "Sacred tableau darshan during a community Katha mahotsav.",
    orientation: "portrait",
  },
  {
    id: "katha-mahotsav-banner",
    category: "katha",
    src: "/images/gallery/pandit2.jpeg",
    titleHi: "संगीतमय श्रीमद्भागवत कथा महोत्सव",
    titleEn: "Shrimad Bhagwat Katha Mahotsav",
    noteHi: "कथावाचन आयोजन एवं व्यासपीठ कार्यक्रम की विशेष झलक।",
    noteEn: "Official event visual for Shrimad Bhagwat Katha discourse.",
    orientation: "landscape",
  },
  {
    id: "acharya-portrait",
    category: "portraits",
    src: "/images/gallery/pandit.jpeg",
    titleHi: "आचार्य वशिष्ठ संजयनिवास तिवारी जी",
    titleEn: "Acharya Vashishth Sanjayniwas Tiwari Ji",
    noteHi: "ज्योतिषाचार्य, भागवताचार्य एवं नगरपुरोहित (पिड़ावा)।",
    noteEn: "Jyotishacharya, Bhagwatacharya & Nagarpurohit (Pirawa).",
    orientation: "portrait",
  },
  {
    id: "acharya-pravachan",
    category: "portraits",
    src: "/images/gallery/pandit3.jpeg",
    titleHi: "आचार्य जी — प्रवचन एवं मार्गदर्शन",
    titleEn: "Acharya Ji — Discourse & Guidance",
    noteHi: "धार्मिक आयोजन के दौरान भक्तिमय प्रवचन एवं आध्यात्मिक संवाद।",
    noteEn: "Devotional discourse and spiritual guidance on stage.",
    orientation: "square",
  },
  {
    id: "disha-portrait",
    category: "portraits",
    src: "/images/services/disha-tiwari.jpg",
    titleHi: "दिशा तिवारी शास्त्री",
    titleEn: "Disha Tiwari Shastri",
    noteHi: "कथावाचिका — संगीतमय श्रीमद्भागवत, शिवपुराण व नानी बाई रो मायरो।",
    noteEn: "Katha Vachika — Bhagwat, Shiv Mahapuran & Nani Bai Ro Mayro.",
    orientation: "portrait",
  },
];

/**
 * Curated unique videos only (exact duplicates removed):
 * - Skipped videos/video8.mp4 (exact dup of videos/video7.mp4)
 * - Skipped previous_havan-katha/WhatsApp Video *.mp4 (exact dups of video2, video3, video5)
 */
export const GALLERY_VIDEOS: readonly GalleryVideoItem[] = [
  {
    id: "video-4",
    category: "havan",
    src: "/videos/video4.mp4",
    duration: "1:30",
    titleHi: "वैदिक हवन एवं पूर्णाहुति अनुष्ठान",
    titleEn: "Vedic Havan & Purnahuti Ritual",
    tagHi: "हवन दर्शन",
    tagEn: "Havan",
    noteHi: "यजमानों के साथ प्रज्वलित हवन कुंड में वैदिक मंत्रोच्चार एवं आहुति।",
    noteEn: "Devotees offering sacred aahuti during a traditional Vedic havan.",
  },
  {
    id: "video-5",
    category: "katha",
    src: "/videos/video5.mp4",
    duration: "1:06",
    titleHi: "श्रीमद्भागवत कथा महोत्सव झलक",
    titleEn: "Shrimad Bhagwat Katha Highlights",
    tagHi: "कथा महोत्सव",
    tagEn: "Katha",
    noteHi: "पुष्पमाला व सम्मान के साथ कथा मंच एवं आयोजन की प्रमुख झलक।",
    noteEn: "Stage moments and celebrations from Shrimad Bhagwat Katha.",
  },
  {
    id: "video-6",
    category: "havan",
    src: "/videos/video6.mp4",
    duration: "0:21",
    titleHi: "कलश पूजन एवं सामूहिक संकल्प",
    titleEn: "Kalash Pujan & Group Sankalp",
    tagHi: "पूजन विधि",
    tagEn: "Pujan",
    noteHi: "सजे हुए मंगल कलश, पुष्प और विधि-विधान से सामूहिक पूजन।",
    noteEn: "Sacred kalash worship and collective sankalp preparation.",
  },
  {
    id: "video-7",
    category: "katha",
    src: "/videos/video7.mp4",
    duration: "0:42",
    titleHi: "मंदिर सत्संग एवं भक्ति संकीर्तन",
    titleEn: "Temple Satsang & Devotional Chants",
    tagHi: "सत्संग",
    tagEn: "Satsang",
    noteHi: "मंदिर परिसर में श्रद्धालुओं के साथ भजन व आध्यात्मिक संवाद।",
    noteEn: "Community devotional gathering and chants inside the temple.",
  },
  {
    id: "video-1",
    category: "havan",
    src: "/videos/video1.mp4",
    duration: "0:47",
    titleHi: "अनुष्ठान एवं पूजन दृश्य — भाग 1",
    titleEn: "Ritual & Pujan Moment — Part 1",
    tagHi: "अनुष्ठान",
    tagEn: "Anushthan",
    noteHi: "धार्मिक आयोजन और वैदिक पूजन की वास्तविक झलक।",
    noteEn: "Authentic glimpse from a Vedic ritual gathering.",
  },
  {
    id: "video-2",
    category: "katha",
    src: "/videos/video2.mp4",
    duration: "0:49",
    titleHi: "कथा एवं पूजन दृश्य — भाग 2",
    titleEn: "Katha & Pujan Moment — Part 2",
    tagHi: "कथा झलक",
    tagEn: "Katha",
    noteHi: "श्रद्धा और विधिपूर्वक संपन्न कार्यक्रम का चलचित्र।",
    noteEn: "Video clip capturing devotional ceremony proceedings.",
  },
  {
    id: "video-3",
    category: "havan",
    src: "/videos/video3.mp4",
    duration: "1:32",
    titleHi: "हवन व मंत्रोच्चार दृश्य — भाग 3",
    titleEn: "Havan & Chanting Highlight — Part 3",
    tagHi: "विशेष झलक",
    tagEn: "Highlight",
    noteHi: "पूजन, मंत्रोच्चार एवं श्रद्धालु सहभागिता का विस्तृत दृश्य।",
    noteEn: "Extended clip of chanting, offerings, and devotee participation.",
  },
];

export const GALLERY_PAGE_COPY = {
  hi: {
    eyebrow: "पावन फ़ोटो एवं वीडियो संग्रह",
    heading: "हवन, कथा एवं दर्शन गैलरी",
    subtitle:
      "माँ बगलामुखी सिद्धपीठ नलखेड़ा के दिव्य दर्शन, वैदिक हवन-अनुष्ठान, कलश शोभायात्रा एवं संगीतमय कथा आयोजनों की वास्तविक झलकियाँ — बिना किसी दोहराव के सुव्यवस्थित संग्रह।",
    photosLabel: "पावन फ़ोटो",
    videosLabel: "वीडियो झलकियाँ",
    sectionTabs: {
      all: "सभी देखें",
      photos: "फ़ोटो गैलरी",
      videos: "वीडियो गैलरी",
    },
    photoSection: {
      eyebrow: "चित्र दीर्घा",
      heading: "पावन फ़ोटो गैलरी",
      subtitle: "किसी भी फ़ोटो पर क्लिक करके पूरा दृश्य बड़े आकार में देखें।",
      categories: [
        { id: "all" as const, label: "सभी" },
        { id: "mandir" as const, label: "मंदिर व दर्शन" },
        { id: "havan" as const, label: "हवन व पूजन" },
        { id: "katha" as const, label: "कथा एवं सत्संग" },
        { id: "portraits" as const, label: "आचार्य परिचय" },
      ],
      zoomHint: "बड़ा देखें",
      closeLabel: "बंद करें",
      prevLabel: "पिछला चित्र",
      nextLabel: "अगला चित्र",
    },
    videoSection: {
      eyebrow: "चलचित्र झलकियाँ",
      heading: "पावन वीडियो गैलरी",
      subtitle:
        "प्रत्येक वीडियो को सीधे यहाँ चलाएँ या बड़े पर्दे पर देखने के लिए विस्तार करें। एक समय में केवल एक ही वीडियो की ध्वनि चलती है।",
      categories: [
        { id: "all" as const, label: "सभी" },
        { id: "havan" as const, label: "हवन व पूजन" },
        { id: "katha" as const, label: "कथा एवं सत्संग" },
      ],
      expandLabel: "बड़ा दृश्य",
      closeLabel: "बंद करें",
      playAriaPrefix: "वीडियो चलाएँ:",
    },
    cta: {
      eyebrow: "संकल्प एवं आमंत्रण",
      heading: "अपने परिवार या ग्राम हेतु अनुष्ठान अथवा कथा आयोजन करवाएँ",
      subtitle:
        "माँ बगलामुखी विशेष हवन, वास्तु पूजन, श्रीमद्भागवत कथा या सुंदरकांड पाठ हेतु सीधे संपर्क करें।",
      primaryBtn: "पूजा या कथा बुक करें",
      whatsappBtn: "व्हाट्सऐप पर पूछें",
      whatsappMsg:
        "जय माँ बगलामुखी! मैंने वेबसाइट की गैलरी देखी। कृपया पूजा, हवन या कथा बुकिंग की जानकारी दें।",
    },
  },
  en: {
    eyebrow: "Sacred Photo & Video Archive",
    heading: "Havan, Katha & Darshan Gallery",
    subtitle:
      "Authentic glimpses of Maa Baglamukhi Siddhpeeth Nalkheda darshan, Vedic havan-anushthan, Kalash processions, and musical Katha programs — cleanly curated with zero repeats.",
    photosLabel: "Sacred Photos",
    videosLabel: "Video Clips",
    sectionTabs: {
      all: "View All",
      photos: "Photo Gallery",
      videos: "Video Gallery",
    },
    photoSection: {
      eyebrow: "Photo Showcase",
      heading: "Sacred Photo Gallery",
      subtitle: "Click any photograph to open it in crisp full-screen view.",
      categories: [
        { id: "all" as const, label: "All" },
        { id: "mandir" as const, label: "Mandir & Darshan" },
        { id: "havan" as const, label: "Havan & Puja" },
        { id: "katha" as const, label: "Katha & Satsang" },
        { id: "portraits" as const, label: "Acharya & Team" },
      ],
      zoomHint: "View full",
      closeLabel: "Close",
      prevLabel: "Previous photo",
      nextLabel: "Next photo",
    },
    videoSection: {
      eyebrow: "Motion Glimpses",
      heading: "Sacred Video Gallery",
      subtitle:
        "Play any ritual or Katha clip inline or expand to theater view. Only one video plays audio at a time.",
      categories: [
        { id: "all" as const, label: "All" },
        { id: "havan" as const, label: "Havan & Puja" },
        { id: "katha" as const, label: "Katha & Satsang" },
      ],
      expandLabel: "Expand",
      closeLabel: "Close",
      playAriaPrefix: "Play video:",
    },
    cta: {
      eyebrow: "Sankalp & Invitation",
      heading: "Host a Vedic Ritual or Katha for Your Family or Community",
      subtitle:
        "Connect directly for Maa Baglamukhi special havan, Vastu pujan, Shrimad Bhagwat Katha, or Sundarkand paath.",
      primaryBtn: "Book Puja or Katha",
      whatsappBtn: "Ask on WhatsApp",
      whatsappMsg:
        "Jai Maa Baglamukhi! I saw the gallery on your website. Please share details for booking a puja, havan, or Katha.",
    },
  },
} as const;
