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
  photoBadge: string;
  videoBadge: string;
  prevLabel: string;
  nextLabel: string;
  items: readonly PreviousWorkMedia[];
}

const BASE = "/previous_havan-katha";

function mediaUrl(filename: string): string {
  return `${BASE}/${encodeURIComponent(filename)}`;
}

export const PREVIOUS_WORK_CONTENT: Record<Lang, PreviousWorkContent> = {
  hi: {
    eyebrow: "पावन झलकियाँ",
    heading: "पूर्व में सम्पन्न हवन एवं कथा",
    photoBadge: "फ़ोटो",
    videoBadge: "वीडियो",
    prevLabel: "पिछला स्लाइड",
    nextLabel: "अगला स्लाइड",
    items: [
      {
        id: "havan-photo-1",
        type: "image",
        src: mediaUrl("havan-1.jpeg"),
        title: "माँ बगलामुखी वैदिक हवन एवं आहुति",
        tag: "हवन एवं अनुष्ठान",
        fit: "cover",
      },
      {
        id: "puja-video-1",
        type: "video",
        src: mediaUrl("WhatsApp Video 2026-12-28 at 11.16.04 AM.mp4"),
        title: "वैदिक पूजन एवं कलश स्थापना",
        tag: "पूजा पाठ",
        fit: "contain",
      },
      {
        id: "katha-video-1",
        type: "video",
        src: mediaUrl("WhatsApp Video 2026-12-28 at 11.16.05 AM(1).mp4"),
        title: "संगीतमय श्रीमद्भागवत कथा — व्यासपीठ दर्शन",
        tag: "श्रीमद्भागवत कथा",
        fit: "contain",
      },
      {
        id: "katha-video-2",
        type: "video",
        src: mediaUrl("WhatsApp Video 2026-12-28 at 11.16.05 AM(3).mp4"),
        title: "श्रीमद्भागवत कथा — पावन आयोजन झलकियाँ",
        tag: "श्रीमद्भागवत कथा",
        fit: "contain",
      },
    ],
  },
  en: {
    eyebrow: "Sacred Glimpses",
    heading: "Previous Havan & Katha",
    photoBadge: "Photo",
    videoBadge: "Video",
    prevLabel: "Previous slide",
    nextLabel: "Next slide",
    items: [
      {
        id: "havan-photo-1",
        type: "image",
        src: mediaUrl("havan-1.jpeg"),
        title: "Maa Baglamukhi Vedic Havan & Aahuti",
        tag: "Havan & Anushthan",
        fit: "cover",
      },
      {
        id: "puja-video-1",
        type: "video",
        src: mediaUrl("WhatsApp Video 2026-12-28 at 11.16.04 AM.mp4"),
        title: "Vedic Pujan & Kalash Sthapana",
        tag: "Puja Ritual",
        fit: "contain",
      },
      {
        id: "katha-video-1",
        type: "video",
        src: mediaUrl("WhatsApp Video 2026-12-28 at 11.16.05 AM(1).mp4"),
        title: "Sangeetmay Shrimad Bhagwat Katha — Vyaspeeth",
        tag: "Bhagwat Katha",
        fit: "contain",
      },
      {
        id: "katha-video-2",
        type: "video",
        src: mediaUrl("WhatsApp Video 2026-12-28 at 11.16.05 AM(3).mp4"),
        title: "Shrimad Bhagwat Katha — Event Highlights",
        tag: "Bhagwat Katha",
        fit: "contain",
      },
    ],
  },
};
