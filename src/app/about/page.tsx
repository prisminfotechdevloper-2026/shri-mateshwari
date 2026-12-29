import Link from "next/link";
import { ArrowRight, BookOpen, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import { siteContent } from "@/data/content";
import { aboutFaqs } from "@/data/about";
import { BRAND_DISPLAY, LOGO_PATH } from "@/lib/constants";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import PageHeader from "@/components/ui/PageHeader";
import ProfileShowcase from "@/components/ui/ProfileShowcase";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Accordion from "@/components/ui/Accordion";
import Footer from "@/components/layout/Footer";

const ABOUT_COPY = {
  hi: {
    panditWaMsg: "नमस्ते आचार्य जी, मुझे पूजा, हवन, कुंडली या वास्तु परामर्श के बारे में जानकारी चाहिए।",
    dishaWaMsg: "नमस्ते, मुझे दिशा तिवारी शास्त्री जी के साथ श्रीमद्भागवत कथा या भजन आयोजन की जानकारी चाहिए।",
    headerEyebrow: "हमारा परिचय",
    headerTitle: "वैदिक परंपरा एवं कथा मंच का परिचय",
    headerSub: "पीढ़ीगत वैदिक ज्ञान, शुद्ध संकल्प एवं संगीतमय कथा वाचन के माध्यम से श्रद्धापूर्ण मार्गदर्शन।",
    pandit: {
      badge: "नगरपुरोहित • 25+ वर्ष अनुभव",
      role: "भागवताचार्य, ज्योतिषाचार्य एवं वैदिक हवन विशेषज्ञ — पिड़ावा व नलखेड़ा शक्तिपीठ",
      dropCap: "न",
      paragraphs: [
        "मस्कार, जय माँ बगलामुखी। मैं आचार्य वशिष्ठ संजयनिवास तिवारी, पिता पंडित स्व. श्री रामनिवास तिवारी की वैदिक परंपरा को आगे बढ़ाते हुए पिछले 25+ वर्षों से पिड़ावा (झालावाड़, राजस्थान) एवं माँ बगलामुखी सिद्ध क्षेत्र नलखेड़ा (म.प्र.) में विधि-विधान से पूजा, हवन और अनुष्ठान संपन्न कराता हूँ।",
        "मेरे द्वारा जन्मपत्रिका निर्माण (हस्तलिखित एवं डिजिटल), विवाह एवं कुंडली मिलान, गृह प्रवेश, वास्तु परामर्श, नवग्रह शांति, मांगलिक एवं कालसर्प दोष निवारण की सेवाएँ सरल और स्पष्ट भाषा में प्रदान की जाती हैं।",
        "आवश्यकता और संकल्प के अनुसार सामान्य हवन से लेकर विशेष, महाविशेष बगलामुखी अनुष्ठान और 51 प्रकार की औषधियों से युक्त लाल मिर्च हवन की पूर्ण व्यवस्था उपलब्ध है — प्रत्यक्ष रूप से एवं ऑनलाइन संकल्प द्वारा।",
      ],
      highlights: [
        { num: "01", title: "ज्योतिष एवं दोष निवारण", desc: "कुंडली, विवाह मिलान, वास्तु, नवग्रह व कालसर्प शांति परामर्श।" },
        { num: "02", title: "विशेष हवन अनुष्ठान", desc: "सामान्य, विशेष, महाविशेष व 51 औषधि युक्त लाल मिर्च हवन।" },
        { num: "03", title: "शास्त्रसम्मत परंपरा", desc: "शुद्ध उच्चारण व व्यक्तिगत ध्यान के साथ प्रत्यक्ष व ऑनलाइन सेवा।" },
      ],
      captionSub: "पिड़ावा • माँ बगलामुखी धाम",
      primaryLabel: "पंडित जी से बात करें",
      captionLabel: "पंडित जी को WhatsApp करें",
    },
    disha: {
      badge: "कथावाचिका • भजन एवं प्रवचन",
      name: "दिशा तिवारी शास्त्री",
      role: "श्रीमद्भागवत कथा, शिव महापुराण एवं नानी बाई रो मायरो वाचन",
      dropCap: "भा",
      paragraphs: [
        "व, संगीत और शास्त्रसम्मत व्याख्या के सुंदर संगम के साथ दिशा तिवारी शास्त्री परिवारों व धार्मिक समितियों के लिए कथा महोत्सवों का वाचन करती हैं। उनकी सरल और मधुर शैली हर आयु वर्ग के श्रद्धालुओं को जीवन मूल्यों से सहज रूप में जोड़ती है।",
        "श्रीमद्भागवत कथा महोत्सव, शिव महापुराण, श्रीराम कथा, नानी बाई रो मायरो एवं श्री सत्यनारायण कथा के दौरान कलश यात्रा, व्यास पूजन, भजन संध्या और दैनिक आरती का पूरा समन्वय आचार्य जी के मार्गदर्शन में संपन्न किया जाता है।",
      ],
      highlights: [
        { num: "01", title: "संगीतमय भागवत कथा", desc: "कलश यात्रा, व्यास पूजन, झांकी व दैनिक संध्या आरती।" },
        { num: "02", title: "शिव, राम व मायरा कथा", desc: "शिव महापुराण, श्रीराम कथा, मायरो व सत्यनारायण कथा।" },
        { num: "03", title: "ग्राम व शहर दोनों में सेवा", desc: "पिड़ावा, झालावाड़ व बाहर की तिथियों हेतु सुगम समन्वय।" },
      ],
      captionSub: "कथावाचिका • संगीतमय मंच",
      primaryLabel: "भागवत कथा पेज देखें",
      secondaryLabel: "तिथि पर चर्चा करें",
      captionLabel: "भागवत कथा पेज खोलें",
    },
    stepsEyebrow: "सरल प्रक्रिया",
    stepsTitle: "परामर्श से अनुष्ठान तक",
    steps: [
      { num: "01", title: "आवश्यकता व गोत्र साझा करें", desc: "कॉल या WhatsApp पर अपना नाम, स्थान व अपेक्षित पूजा, हवन या कथा बताएं।" },
      { num: "02", title: "मुहूर्त व विधि पुष्टि", desc: "पंचांग अनुसार शुभ तिथि, समय और आवश्यक सामग्री की स्पष्ट जानकारी प्राप्त करें।" },
      { num: "03", title: "श्रद्धापूर्वक अनुष्ठान", desc: "निर्धारित स्थल पर या परामर्श अनुसार वैदिक विधि व मंत्रोच्चार के साथ संपन्न।" },
    ],
    faqTitle: "सामान्य प्रश्न",
    ctaTitle: "अपनी पूजा या कथा आयोजन पर चर्चा करें",
    ctaBody: "सेवाओं की विस्तृत जानकारी देखें या सीधे संपर्क करके शुभ मुहूर्त की पुष्टि करें।",
    ctaContact: "संपर्क करें",
    ctaHavan: "हवन व पूजा देखें",
  },
  en: {
    panditWaMsg: "Namaste Acharya Ji, I would like information about puja, havan, Kundli, or Vastu guidance.",
    dishaWaMsg: "Namaste, I would like details about booking a Katha recital with Disha Tiwari Shastri.",
    headerEyebrow: "OUR TRADITION & TEAM",
    headerTitle: "Meet the Acharya & Katha Vachika",
    headerSub: "Generational Vedic ritual expertise paired with devotional musical Katha recitals.",
    pandit: {
      badge: "25+ YEARS EXPERIENCE",
      role: "Bhagwatacharya, Astrologer & Vedic Havan Specialist — Pidawa & Nalkheda",
      dropCap: "N",
      paragraphs: [
        "amaste, Jai Maa Baglamukhi. Continuing the generational Vedic lineage of Late Pandit Shri Ramniwas Tiwari, I have served families for over 25 years across Pidawa (Jhalawar, Rajasthan) and Maa Baglamukhi Dham in Nalkheda (Madhya Pradesh).",
        "My practice covers handwritten and digital Janampatrika, marriage matching, Griha Pravesh, practical Vastu guidance, Navagraha Shanti, Manglik and Kaalsarp remedies — explained clearly without unnecessary fear.",
        "From routine peace havans to Vishesh, Mahavishesh, and traditional 51-herb Lal Mirch anushthans, every observance is performed with proper sankalpa, authentic samagri, and devotion.",
      ],
      highlights: [
        { num: "01", title: "Astrology & Remedies", desc: "Kundli, marriage matching, Vastu, Navagraha & dosha shanti." },
        { num: "02", title: "Specialized Havans", desc: "Samanya, Vishesh, Mahavishesh & 51-herb Lal Mirch havan." },
        { num: "03", title: "Authentic Lineage", desc: "Vedic pronunciation with in-person and online sankalpa." },
      ],
      captionSub: "Pidawa • Maa Baglamukhi Dham",
      primaryLabel: "Speak with Pandit Ji",
      captionLabel: "WhatsApp Pandit Ji",
    },
    disha: {
      badge: "KATHA VACHIKA",
      name: "Disha Tiwari Shastri",
      role: "Musical Recitals of Shrimad Bhagwat, Shiv Mahapuran & Mayro",
      dropCap: "W",
      paragraphs: [
        "ith a graceful blend of devotion, music, and authentic scriptural storytelling, Disha Tiwari Shastri narrates Katha mahotsavs for families and community gatherings.",
        "Guided by Acharya Vashishtha Sanjayniwas Tiwari, every Shrimad Bhagwat, Shiv Mahapuran, Shriram Katha, Nani Bai Ro Mayro, and Satyanarayan event coordinates Kalash Yatra, Vyas Poojan, bhajans, and daily Aarti.",
      ],
      highlights: [
        { num: "01", title: "Musical Bhagwat Katha", desc: "Kalash Yatra, Vyas Poojan, tableaux & evening Aarti." },
        { num: "02", title: "Shiv, Ram & Mayra", desc: "Shiv Mahapuran, Shriram Katha, Mayro & Satyanarayan." },
        { num: "03", title: "Rural & City Events", desc: "Serving Pidawa, Jhalawar & outstation gatherings." },
      ],
      captionSub: "Katha Vachika • Musical Stage",
      primaryLabel: "Explore Katha Page",
      secondaryLabel: "Discuss Dates",
      captionLabel: "Open Katha Page",
    },
    stepsEyebrow: "HOW IT WORKS",
    stepsTitle: "From Enquiry to Ritual",
    steps: [
      { num: "01", title: "Share Details & Gotra", desc: "Reach out with your name, location, and the ritual or Katha you wish to discuss." },
      { num: "02", title: "Confirm Muhurat & Vidhi", desc: "Receive Panchang-aligned dates, timings, and clear preparation guidance." },
      { num: "03", title: "Performed with Devotion", desc: "Conducted with sincere Vedic chanting, sankalpa, and personal attention." },
    ],
    faqTitle: "Frequently Asked Questions",
    ctaTitle: "Ready to Discuss Your Ritual or Katha?",
    ctaBody: "Explore our services or send an enquiry to confirm dates and details.",
    ctaContact: "Contact Us",
    ctaHavan: "Explore Havan & Puja",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "hi"
    ? {
        title: "हमारे बारे में",
        description: "आचार्य वशिष्ठ संजयनिवास तिवारी एवं कथावाचिका दिशा तिवारी शास्त्री का परिचय — वैदिक पूजा, हवन, अनुष्ठान व भागवत कथा।",
      }
    : {
        title: "About Us",
        description: "Meet Acharya Vashishtha Sanjayniwas Tiwari and Katha Vachika Disha Tiwari Shastri — Vedic rituals, havan, and Bhagwat Katha.",
      };
}

export default async function AboutPage() {
  const lang = await getLang();
  const brand = BRAND_DISPLAY[lang];
  const t = siteContent[lang];
  const copy = ABOUT_COPY[lang];

  const panditWhatsappUrl = buildWhatsAppUrl(t.whatsappNumber, copy.panditWaMsg);
  const dishaWhatsappUrl = buildWhatsAppUrl(t.whatsappNumber, copy.dishaWaMsg);

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAF6ED]">
      <PageHeader
        eyebrow={copy.headerEyebrow}
        title={copy.headerTitle}
        subtitle={copy.headerSub}
      />

      <ProfileShowcase
        badge={copy.pandit.badge}
        meta={t.fatherLine}
        name={t.acharyaName}
        role={copy.pandit.role}
        dropCap={copy.pandit.dropCap}
        paragraphs={copy.pandit.paragraphs}
        highlights={copy.pandit.highlights}
        imageSrc="/images/services/acharya.jpg"
        imageFallback={LOGO_PATH}
        imageAlt={t.acharyaName}
        captionTitle={brand.name}
        captionSubtitle={copy.pandit.captionSub}
        imageSide="right"
        surface="ivory"
        primaryCta={{
          label: copy.pandit.primaryLabel,
          href: panditWhatsappUrl,
          external: true,
          variant: "maroon",
          icon: WhatsAppIcon,
        }}
        secondaryCta={{
          label: t.phones[0],
          href: buildTelHref(t.phones[0]),
          icon: Phone,
        }}
        captionAction={{
          href: panditWhatsappUrl,
          label: copy.pandit.captionLabel,
          external: true,
        }}
      />

      <ProfileShowcase
        badge={copy.disha.badge}
        name={copy.disha.name}
        role={copy.disha.role}
        dropCap={copy.disha.dropCap}
        paragraphs={copy.disha.paragraphs}
        highlights={copy.disha.highlights}
        imageSrc="/images/services/disha-tiwari.jpg"
        imageFallback="/images/services/katha.jpg"
        imageAlt={copy.disha.name}
        captionTitle={copy.disha.name}
        captionSubtitle={copy.disha.captionSub}
        imageSide="left"
        surface="white"
        primaryCta={{
          label: copy.disha.primaryLabel,
          href: "/katha",
          variant: "gold",
          icon: BookOpen,
        }}
        secondaryCta={{
          label: copy.disha.secondaryLabel,
          href: dishaWhatsappUrl,
          external: true,
        }}
        captionAction={{
          href: "/katha",
          label: copy.disha.captionLabel,
          icon: BookOpen,
        }}
      />

      <section className="w-full bg-[#FAF6ED] py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 space-y-6 sm:space-y-7">
          <ScrollReveal>
            <SectionHeading eyebrow={copy.stepsEyebrow} title={copy.stepsTitle} />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {copy.steps.map((step, idx) => (
              <ScrollReveal key={step.num} delayMs={idx * 80}>
                <div className="h-full rounded-[20px] bg-[#FFFFFF] border border-[#8B6F47]/20 p-6 space-y-3 transition-colors hover:border-[#D4AF37]/65">
                  <span className="font-heading text-[26px] font-semibold text-[#D4AF37] leading-none block">
                    {step.num}
                  </span>
                  <h3 className="font-heading text-[21px] font-semibold text-[#5A0E17]">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-[1.62] text-[#44403C]">
                    {step.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FFFFFF] border-t border-[#8B6F47]/15 py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          <ScrollReveal className="lg:col-span-7 space-y-6">
            <SectionHeading eyebrow="FAQ" title={copy.faqTitle} />
            <Accordion items={aboutFaqs[lang]} defaultOpenId="faq-1" />
          </ScrollReveal>

          <ScrollReveal
            delayMs={80}
            className="lg:col-span-5 rounded-[24px] bg-gradient-to-br from-[#3A080C] via-[#2B0609] to-[#1A0406] text-[#FAF6ED] border border-[#D4AF37]/35 p-6 sm:p-8 space-y-4 shadow-[0_20px_48px_rgba(26,4,6,0.22)]"
          >
            <p className="font-eyebrow text-[11px] font-semibold text-[#D4AF37]">
              {brand.descriptor}
            </p>
            <h3 className="font-heading text-[24px] font-semibold leading-snug">
              {copy.ctaTitle}
            </h3>
            <p className="text-[15px] leading-[1.65] text-[#FAF6ED]/80">
              {copy.ctaBody}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[14px] font-semibold px-6 py-3 transition-colors"
              >
                {copy.ctaContact}
              </Link>
              <Link
                href="/havan-puja"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#FAF6ED] hover:text-[#D4AF37] px-3 py-2 transition-colors"
              >
                <span>{copy.ctaHavan}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}
