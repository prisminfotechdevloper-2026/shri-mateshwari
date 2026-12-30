export type GalleryCategory = "all" | "mandir" | "katha" | "portraits";

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, "all">;
  src: string;
  fallback: string;
  titleHi: string;
  titleEn: string;
  noteHi?: string;
  noteEn?: string;
}

export interface VideoItem {
  id: string;
  src: string;
  duration: string;
  titleHi: string;
  titleEn: string;
  tagHi: string;
  tagEn: string;
  noteHi: string;
  noteEn: string;
}

// Curated unique photographs only (pandit.jpeg omitted as exact duplicate of services/acharya.jpg)
export const galleryItems: GalleryItem[] = [
  {
    id: "baglamukhi-mandir",
    category: "mandir",
    src: "/images/gallery/baglamukhi-mandir.jpg",
    fallback: "/images/logo.png",
    titleHi: "माँ बगलामुखी मंदिर, नलखेड़ा",
    titleEn: "Maa Baglamukhi Mandir, Nalkheda",
    noteHi: "लखुंदर नदी के तट पर स्थित प्रमुख शक्तिपीठ",
    noteEn: "Sacred Shakti site along the Lakhundar river",
  },
  {
    id: "baglamukhi-havan-samagri",
    category: "mandir",
    src: "/images/gallery/baglamukhi-havan-samagri.jpg",
    fallback: "/images/gallery/baglamukhi-mandir.jpg",
    titleHi: "हवन कुंड एवं पूजन सामग्री",
    titleEn: "Havan Kund & Samagri Setup",
    noteHi: "51 औषधि व संकल्पित वैदिक अनुष्ठान तैयारी",
    noteEn: "Prepared sacred herbs and Vedic havan setup",
  },
  {
    id: "baglamukhi-red",
    category: "mandir",
    src: "/images/gallery/baglamukhi-red.jpg",
    fallback: "/images/gallery/baglamukhi-mandir.jpg",
    titleHi: "माँ बगलामुखी — लाल श्रृंगार",
    titleEn: "Maa Baglamukhi — Crimson Shringar",
    noteHi: "विशेष पूजन व अनुष्ठान दिवस दर्शन",
    noteEn: "Darshan during special ritual observances",
  },
  {
    id: "baglamukhi-blue",
    category: "mandir",
    src: "/images/gallery/baglamukhi-blue.jpg",
    fallback: "/images/gallery/baglamukhi-mandir.jpg",
    titleHi: "माँ बगलामुखी — संध्या दर्शन",
    titleEn: "Maa Baglamukhi — Evening Darshan",
    noteHi: "संध्या श्रृंगार व आरती दर्शन",
    noteEn: "Evening adornment and aarti darshan",
  },
  {
    id: "katha-stage-group",
    category: "katha",
    src: "/images/gallery/katha-stage-group.jpg",
    fallback: "/images/services/katha.jpg",
    titleHi: "कथा मंच एवं व्यास पीठ",
    titleEn: "Katha Stage & Vyas Peeth",
    noteHi: "संगीतमय प्रवचन व श्रद्धालु समन्वय",
    noteEn: "Musical discourse and devotee gathering",
  },
  {
    id: "katha-rath-yatra",
    category: "katha",
    src: "/images/gallery/katha-rath-yatra.jpg",
    fallback: "/images/services/katha.jpg",
    titleHi: "कलश एवं रथ यात्रा",
    titleEn: "Kalash & Rath Yatra",
    noteHi: "श्रीमद्भागवत कथा शुभारंभ शोभायात्रा",
    noteEn: "Opening procession for Shrimad Bhagwat Katha",
  },
  {
    id: "katha-darshan-group",
    category: "katha",
    src: "/images/gallery/katha-darshan-group.jpg",
    fallback: "/images/services/katha.jpg",
    titleHi: "संगीतमय कथा एवं सत्संग",
    titleEn: "Musical Katha & Satsang",
    noteHi: "पारिवारिक व ग्राम स्तरीय धार्मिक आयोजन",
    noteEn: "Devotional community and family recital",
  },
  {
    id: "katha-mahotsav-poster",
    category: "katha",
    src: "/images/gallery/pandit2.jpeg",
    fallback: "/images/gallery/katha-stage-group.jpg",
    titleHi: "भागवत कथा महोत्सव आमंत्रण दृश्य",
    titleEn: "Bhagwat Katha Mahotsav Visual",
    noteHi: "कथावाचन एवं आयोजन झलक",
    noteEn: "Official Katha recital artwork & stage glimpse",
  },
  {
    id: "acharya-portrait",
    category: "portraits",
    src: "/images/services/acharya.jpg",
    fallback: "/images/logo.png",
    titleHi: "आचार्य वशिष्ठ संजयनिवास तिवारी",
    titleEn: "Pandit Sanjayniwas Tiwari",
    noteHi: "नगरपुरोहित • वैदिक पूजा एवं अनुष्ठान",
    noteEn: "Vedic Puja, Havan & Anushthan",
  },
  {
    id: "acharya-pravachan",
    category: "portraits",
    src: "/images/gallery/pandit3.jpeg",
    fallback: "/images/services/acharya.jpg",
    titleHi: "आचार्य जी — प्रवचन एवं मार्गदर्शन",
    titleEn: "Acharya Ji — Discourse & Guidance",
    noteHi: "धार्मिक आयोजन एवं आध्यात्मिक संवाद",
    noteEn: "Captured during a devotional discourse",
  },
  {
    id: "disha-portrait",
    category: "portraits",
    src: "/images/services/disha-tiwari.jpg",
    fallback: "/images/services/katha.jpg",
    titleHi: "दिशा तिवारी शास्त्री",
    titleEn: "Disha Tiwari Shastri",
    noteHi: "कथावाचिका • श्रीमद्भागवत एवं शिव कथा",
    noteEn: "Katha Vachika • Bhagwat & Shiv Katha",
  },
];

export const galleryVideos: VideoItem[] = [
  {
    id: "video-4",
    src: "/videos/video4.mp4",
    duration: "1:30",
    titleHi: "वैदिक हवन एवं पूर्णाहुति अनुष्ठान",
    titleEn: "Vedic Havan & Purnahuti Ritual",
    tagHi: "हवन दर्शन",
    tagEn: "Havan",
    noteHi: "यजमानों के साथ प्रज्वलित हवन कुंड में वैदिक मंत्रोच्चार एवं आहुति।",
    noteEn: "Devotees offering sacred ahuti during a traditional Vedic havan.",
  },
  {
    id: "video-5",
    src: "/videos/video5.mp4",
    duration: "1:06",
    titleHi: "श्रीमद्भागवत कथा महोत्सव झलक",
    titleEn: "Shrimad Bhagwat Katha Highlights",
    tagHi: "कथा महोत्सव",
    tagEn: "Katha",
    noteHi: "पुष्पमाला व सम्मान के साथ कथा मंच एवं आयोजन की प्रमुख झलक।",
    noteEn: "Stage moments and celebrations from the Shrimad Bhagwat Katha.",
  },
  {
    id: "video-6",
    src: "/videos/video6.mp4",
    duration: "0:21",
    titleHi: "कलश पूजन एवं सामूहिक संकल्प",
    titleEn: "Kalash Pujan & Group Sankalpa",
    tagHi: "पूजन विधि",
    tagEn: "Pujan",
    noteHi: "सजे हुए मंगल कलश, पुष्प और विधि-विधान से सामूहिक पूजन।",
    noteEn: "Sacred kalash worship and collective sankalpa preparation.",
  },
  {
    id: "video-7",
    src: "/videos/video7.mp4",
    duration: "0:42",
    titleHi: "मंदिर सत्संग एवं भक्ति संकीर्तन",
    titleEn: "Temple Satsang & Devotional Chants",
    tagHi: "सत्संग",
    tagEn: "Satsang",
    noteHi: "शिव मंदिर परिसर में श्रद्धालुओं के साथ भजन व आध्यात्मिक संवाद।",
    noteEn: "Community devotional gathering and chants inside the temple.",
  },
  {
    id: "video-1",
    src: "/videos/video1.mp4",
    duration: "0:47",
    titleHi: "अनुष्ठान एवं पूजन दृश्य — भाग 1",
    titleEn: "Ritual & Poojan Moment — Part 1",
    tagHi: "अनुष्ठान",
    tagEn: "Anushthan",
    noteHi: "धार्मिक आयोजन और वैदिक पूजन की वास्तविक झलक।",
    noteEn: "Authentic glimpse from a Vedic ritual gathering.",
  },
  {
    id: "video-2",
    src: "/videos/video2.mp4",
    duration: "0:49",
    titleHi: "अनुष्ठान एवं पूजन दृश्य — भाग 2",
    titleEn: "Ritual & Poojan Moment — Part 2",
    tagHi: "अनुष्ठान",
    tagEn: "Anushthan",
    noteHi: "श्रद्धा और विधिपूर्वक संपन्न कार्यक्रम का चलचित्र।",
    noteEn: "Video clip capturing devotional ceremony proceedings.",
  },
  {
    id: "video-3",
    src: "/videos/video3.mp4",
    duration: "1:32",
    titleHi: "अनुष्ठान एवं पूजन दृश्य — भाग 3",
    titleEn: "Ritual & Poojan Moment — Part 3",
    tagHi: "विशेष झलक",
    tagEn: "Highlight",
    noteHi: "पूजन, मंत्रोच्चार एवं श्रद्धालु सहभागिता का विस्तृत दृश्य।",
    noteEn: "Extended clip of chanting, offerings, and devotee participation.",
  },
];

export const homeMomentsPreview: GalleryItem[] = [
  galleryItems[0],
  galleryItems[1],
  galleryItems[4],
  galleryItems[5],
];

export const kathaGalleryPreview: GalleryItem[] = [
  galleryItems[4],
  galleryItems[5],
  galleryItems[6],
  galleryItems[10],
];

export const galleryCategoryTabs: { id: GalleryCategory; hi: string; en: string }[] = [
  { id: "all", hi: "सभी", en: "All" },
  { id: "mandir", hi: "मंदिर व हवन", en: "Mandir & Havan" },
  { id: "katha", hi: "भागवत कथा", en: "Katha" },
  { id: "portraits", hi: "आचार्य परिचय", en: "Portraits" },
];
