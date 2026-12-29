export interface AccordionItem {
  id: string;
  title: string;
  detail: string;
}

export const aboutFaqs = {
  hi: [
    {
      id: "faq-1",
      title: "क्या बाहर के शहर या राज्य से भी बुकिंग हो सकती है?",
      detail:
        "हाँ, परामर्श ऑनलाइन/फोन पर और अनुष्ठान व कथा के लिए यात्रा/तिथि की उपलब्धता WhatsApp पर पुष्टि की जाती है।",
    },
    {
      id: "faq-2",
      title: "हवन वर्गों में दक्षिणा और समय कैसे तय होते हैं?",
      detail:
        "सामान्य (₹2450), विशेष बगलामुखी (₹5600), महाविशेष (₹11500) और स्पेशल लाल मिर्च हवन (₹21000) के अनुसार विधि व अवधि निर्धारित रहती है।",
    },
    {
      id: "faq-3",
      title: "वास्तु परामर्श में क्या बिना तोड़फोड़ उपाय मिलते हैं?",
      detail:
        "जी हाँ, दिशा संतुलन, रंग, स्थान परिवर्तन और वैदिक उपायों को प्राथमिकता दी जाती है।",
    },
  ],
  en: [
    {
      id: "faq-1",
      title: "Can families outside Rajasthan book rituals or Katha?",
      detail:
        "Yes. Consultations can be done remotely, while Havan/Katha travel dates are confirmed on WhatsApp.",
    },
    {
      id: "faq-2",
      title: "How are Havan tiers, durations, and offerings structured?",
      detail:
        "Each tier—Samanya (₹2450), Vishesh (₹5600), Mahavishesh (₹11500), and Lal Mirchi Havan (₹21000)—has defined scope and duration.",
    },
    {
      id: "faq-3",
      title: "Do Vastu consultations include non-demolition remedies?",
      detail:
        "Yes, directional alignment, placement adjustments, and Vedic remedies are prioritized first.",
    },
  ],
} satisfies Record<"hi" | "en", AccordionItem[]>;
