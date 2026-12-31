import type { Lang } from "@/lib/i18n";

export type RitualIconKey =
  | "flame"
  | "shield"
  | "scale"
  | "landmark"
  | "coins"
  | "briefcase"
  | "home"
  | "book"
  | "compass"
  | "sun"
  | "orbit"
  | "hand"
  | "smile"
  | "lotus"
  | "graduation"
  | "crown"
  | "star";

export interface RitualDetailItem {
  id: string;
  title: string;
  subtitle: string;
  icon: RitualIconKey;
  description: string;
  highlights: readonly string[];
  mode: string;
  featured?: boolean;
  whatsappMsg: string;
}

export interface RitualTabGroup {
  id: "havan" | "puja" | "astrology";
  tabLabel: string;
  heading: string;
  items: readonly RitualDetailItem[];
}

export interface RitualCategory {
  number: string;
  label: string;
  price: string;
  herbsNote: string;
}

export interface ServicesContent {
  eyebrow: string;
  heading: string;
  intro: string;
  badgeText: string;
  tabGroups: readonly RitualTabGroup[];
  mahavidya: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    featuredBadge: string;
    items: readonly RitualDetailItem[];
  };
  categories: {
    number: string;
    heading: string;
    items: readonly RitualCategory[];
    herbsHeading: string;
    herbsSubtitle: string;
    herbs: readonly string[];
    herbsFootnote: string;
    closingNote: string;
  };
  detailLabels: {
    highlightsTitle: string;
    modeTitle: string;
    ctaWhatsapp: string;
    ctaCall: string;
    selectHint: string;
  };
  primaryCta: string;
  whatsappLabel: string;
  generalWhatsappMsg: string;
}

export const SERVICES_CONTENT: Record<Lang, ServicesContent> = {
  hi: {
    eyebrow: "शास्त्रोक्त सेवाएँ",
    heading: "बगलामुखी हवन, पूजा एवं विशेष अनुष्ठान",
    intro:
      "आचार्य वशिष्ठ संजयनिवास तिवारी जी के सान्निध्य में माँ बगलामुखी सिद्धपीठ, नलखेड़ा में श्रद्धा एवं शास्त्रोक्त वैदिक विधि-विधान से विभिन्न हवन, पूजा, मंत्र जाप एवं धार्मिक अनुष्ठान संपन्न कराए जाते हैं।",
    badgeText: "ऑनलाइन एवं नलखेड़ा सिद्धपीठ — दोनों माध्यमों से उपलब्ध",
    tabGroups: [
      {
        id: "havan",
        tabLabel: "विशेष हवन व अनुष्ठान",
        heading: "विशेष हवन एवं अनुष्ठान",
        items: [
          {
            id: "baglamukhi-havan",
            title: "माँ बगलामुखी विशेष हवन",
            subtitle: "संकल्प अनुसार • शास्त्रोक्त विधि",
            icon: "flame",
            featured: true,
            description:
              "माँ बगलामुखी सिद्धपीठ, नलखेड़ा की परंपरा अनुसार पीताम्बरा आराधना, वैदिक मंत्र जाप एवं विशेष आहुति के साथ सम्पन्न किया जाने वाला मुख्य हवन।",
            highlights: [
              "गणेश-अम्बिका एवं कलश पूजन से शुभारंभ",
              "वैदिक मंत्रोच्चार के साथ पीले द्रव्यों से आहुति",
              "यजमान के संकल्प अनुसार पूर्णाहुति व आशीर्वाद",
            ],
            mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे माँ बगलामुखी विशेष हवन की विधि और बुकिंग जानकारी चाहिए।",
          },
          {
            id: "shatru-badha",
            title: "शत्रु बाधा निवारण हवन",
            subtitle: "संकल्प अनुसार • विशेष आहुति",
            icon: "shield",
            description:
              "जीवन, कार्यक्षेत्र या मानसिक शांति को प्रभावित करने वाली बाधाओं से सुरक्षा और आत्मबल की कामना हेतु किया जाने वाला शास्त्रोक्त हवन।",
            highlights: [
              "व्यक्तिगत संकल्प एवं रक्षा पाठ",
              "शास्त्रोक्त स्तम्भन मंत्र जाप व हवन",
              "पूर्ण शांति एवं शुद्धि हेतु पूर्णाहुति",
            ],
            mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे शत्रु बाधा निवारण हवन की जानकारी चाहिए।",
          },
          {
            id: "court-vijay",
            title: "कोर्ट-कचहरी विजय अनुष्ठान",
            subtitle: "न्यायालयीन विषय • विशेष जाप",
            icon: "scale",
            description:
              "न्यायालयीन एवं कानूनी विवादों में सत्य, न्याय और अनुकूलता की कामना के साथ श्रद्धापूर्वक सम्पन्न किया जाने वाला माँ बगलामुखी अनुष्ठान।",
            highlights: [
              "वाद एवं परिस्थिति अनुसार संकल्प",
              "विधिपूर्वक अनुष्ठान एवं मंत्र संपुट जाप",
              "विशेष आहुति व पूर्णाहुति संपन्नता",
            ],
            mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे कोर्ट-कचहरी एवं न्यायालयीन विजय हेतु अनुष्ठान की जानकारी चाहिए।",
          },
          {
            id: "rajnitik-unnati",
            title: "राजनीतिक उन्नति अनुष्ठान",
            subtitle: "नेतृत्व व प्रतिष्ठा • संकल्पित",
            icon: "landmark",
            description:
              "सार्वजनिक जीवन, पद-प्रतिष्ठा एवं नेतृत्व क्षमता में सकारात्मकता व सफलता की कामना हेतु आयोजित विशेष वैदिक अनुष्ठान।",
            highlights: [
              "जन्म पत्रिका एवं मुहूर्त विचार",
              "विशिष्ट मंत्र जाप एवं हवन व्यवस्था",
              "व्यक्तिगत गोपनीय संकल्प द्वारा संपन्नता",
            ],
            mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे राजनीतिक उन्नति हेतु विशेष अनुष्ठान की जानकारी चाहिए।",
          },
          {
            id: "karj-mukti",
            title: "कर्ज मुक्ति हेतु हवन",
            subtitle: "आर्थिक स्थिरता • वैदिक उपाय",
            icon: "coins",
            description:
              "आर्थिक दबाव, ऋण और वित्तीय बाधाओं से राहत तथा जीवन में स्थिरता व सकारात्मक ऊर्जा की कामना हेतु विशेष हवन।",
            highlights: [
              "ऋण मोचक व श्री सूक्त वैदिक पाठ",
              "शास्त्रोक्त द्रव्यों द्वारा हवन आहुति",
              "परिवार की सुख-समृद्धि हेतु संकल्प",
            ],
            mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे कर्ज मुक्ति हेतु हवन की जानकारी चाहिए।",
          },
          {
            id: "lakshmi-prapti",
            title: "लक्ष्मी प्राप्ति एवं धन-समृद्धि",
            subtitle: "श्री सूक्त व कनकधारा • अनुष्ठान",
            icon: "lotus",
            description:
              "धन-धान्य, सौभाग्य, ऐश्वर्य और घर-परिवार में स्थायी सुख-समृद्धि की कामना हेतु सम्पन्न विशेष लक्ष्मी अनुष्ठान।",
            highlights: [
              "माँ लक्ष्मी एवं कुबेर वैदिक आवाहन",
              "श्री सूक्त एवं विशेष मंत्रों द्वारा आहुति",
              "संकल्पित पूजन सामग्री व आशीर्वाद",
            ],
            mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे लक्ष्मी प्राप्ति एवं धन-समृद्धि अनुष्ठान की जानकारी चाहिए।",
          },
          {
            id: "vyapar-unnati",
            title: "व्यापार एवं व्यवसाय उन्नति हवन",
            subtitle: "कारोबार प्रगति • विशेष पूजन",
            icon: "briefcase",
            description:
              "नए अथवा चल रहे व्यापार में आ रही रुकावटों के निवारण, स्थिरता और निरंतर उन्नति की कामना हेतु वैदिक हवन।",
            highlights: [
              "प्रतिष्ठान व शुभ मुहूर्त अनुसार संकल्प",
              "गणपति, नवग्रह एवं लक्ष्मी पूजन",
              "व्यापारिक बाधा शांति हेतु विशेष आहुति",
            ],
            mode: "सिद्धपीठ, स्थल पर या ऑनलाइन",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे व्यापार एवं व्यवसाय उन्नति हेतु हवन की जानकारी चाहिए।",
          },
          {
            id: "parivarik-shanti",
            title: "पारिवारिक सुख-शांति हवन",
            subtitle: "गृह सौहार्द • शांति पाठ",
            icon: "home",
            description:
              "परिवार में आपसी सद्भाव, स्वास्थ्य, सकारात्मक वातावरण और मानसिक शांति बनाए रखने के लिए किया जाने वाला पारंपरिक हवन।",
            highlights: [
              "समस्त परिवार के नाम से संकल्प",
              "शांति पाठ, नवग्रह एवं कुलदेवता स्मरण",
              "हवन, आरती एवं प्रसाद आशीर्वाद",
            ],
            mode: "सिद्धपीठ, घर पर या ऑनलाइन",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे पारिवारिक सुख-शांति हवन की जानकारी चाहिए।",
          },
          {
            id: "mantra-jaap",
            title: "विशेष मंत्र जाप एवं महाअनुष्ठान",
            subtitle: "बहु-दिवसीय • विद्वान ब्राह्मणों द्वारा",
            icon: "book",
            description:
              "आवश्यकता और संकल्प के अनुरूप निर्धारित संख्या में वैदिक मंत्र जाप, संपुट पाठ एवं पूर्णाहुति सहित महाअनुष्ठान।",
            highlights: [
              "शास्त्रोक्त संख्यानुसार नियमबद्ध जप",
              "दशांश हवन, तर्पण एवं मार्जन विधि",
              "पूर्ण अनुष्ठान व पूर्णाहुति व्यवस्था",
            ],
            mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे विशेष मंत्र जाप एवं महाअनुष्ठान की जानकारी चाहिए।",
          },
          {
            id: "mirchi-havan",
            title: "मिर्ची हवन एवं सिद्ध यंत्र",
            subtitle: "बगलामुखी सिद्ध यंत्र • विशेष विधान",
            icon: "flame",
            description:
              "माँ पीताम्बरा की परंपरा अनुसार लाल मिर्ची, समस्त औषधीय जड़ी-बूटियों एवं अभिमंत्रित बगलामुखी सिद्ध यंत्र के साथ विशेष हवन।",
            highlights: [
              "लाल मिर्ची व विशेष जड़ी-बूटियों से आहुति",
              "बगलामुखी सिद्ध यंत्र पूजन व अभिमंत्रण",
              "संकल्प अनुसार रक्षा व शांति पूर्णाहुति",
            ],
            mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे मिर्ची हवन एवं बगलामुखी सिद्ध यंत्र की जानकारी चाहिए।",
          },
          {
            id: "mahamrityunjay",
            title: "महामृत्युंजय जाप एवं अनुष्ठान",
            subtitle: "आरोग्य व दीर्घायु • वैदिक जप",
            icon: "sun",
            description:
              "स्वास्थ्य, दीर्घायु, मानसिक शक्ति एवं अनिष्ट शांति की कामना हेतु सवा लाख अथवा संकल्प अनुसार महामृत्युंजय मंत्र जाप।",
            highlights: [
              "शास्त्रोक्त संकल्प व शिव अभिषेक",
              "नियमबद्ध महामृत्युंजय मंत्र जाप",
              "दशांश हवन, तर्पण व पूर्णाहुति",
            ],
            mode: "नलखेड़ा सिद्धपीठ, पिड़ावा व ऑनलाइन",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे महामृत्युंजय जाप एवं अनुष्ठान की जानकारी चाहिए।",
          },
          {
            id: "durga-navchandi",
            title: "दुर्गा सप्तशती एवं नवचंडी अनुष्ठान",
            subtitle: "शक्ति आराधना • पाठ व हवन",
            icon: "lotus",
            description:
              "बाधा निवारण, आत्मबल एवं परिवार की रक्षा हेतु दुर्गा सप्तशती पाठ, चंडी पाठ एवं नवचंडी महाअनुष्ठान।",
            highlights: [
              "घट स्थापना एवं संकल्पित सप्तशती पाठ",
              "नवचंडी हवन एवं कन्या पूजन मार्गदर्शन",
              "पूर्णाहुति एवं प्रसाद आशीर्वाद",
            ],
            mode: "नलखेड़ा सिद्धपीठ, पिड़ावा व ऑनलाइन",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे दुर्गा सप्तशती एवं नवचंडी अनुष्ठान की जानकारी चाहिए।",
          },
          {
            id: "mandir-sthapana",
            title: "नवीन मंदिर देव स्थापना",
            subtitle: "वेद आचार्यों द्वारा • प्राण-प्रतिष्ठा",
            icon: "landmark",
            description:
              "नवीन मंदिर में देव प्रतिमा स्थापना, वास्तु शुद्धि एवं शास्त्रोक्त प्राण-प्रतिष्ठा अनुष्ठान योग्य वेदाचार्यों द्वारा सम्पन्न।",
            highlights: [
              "भूमि, मंदिर वास्तु एवं जलाधिवास/अन्नाधिवास",
              "वैदिक मंत्रोच्चार सहित प्राण-प्रतिष्ठा विधान",
              "शिखर ध्वजा, हवन एवं पूर्णाहुति आयोजन",
            ],
            mode: "स्थल पर (समस्त भारत में उपलब्ध)",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे नवीन मंदिर देव स्थापना एवं प्राण-प्रतिष्ठा की जानकारी चाहिए।",
          },
        ],
      },
      {
        id: "puja",
        tabLabel: "वैदिक पूजा व दोष निवारण",
        heading: "वैदिक पूजा एवं दोष निवारण",
        items: [
          {
            id: "vastu-shanti",
            title: "वास्तु पूजन एवं वास्तु शांति",
            subtitle: "घर व प्रतिष्ठान • वास्तु शुद्धि",
            icon: "compass",
            description:
              "नए भवन, गृह प्रवेश अथवा निर्मित परिसर में सकारात्मक ऊर्जा, संतुलन और वास्तु दोष शांति हेतु शास्त्रोक्त पूजन।",
            highlights: [
              "वास्तु पुरुष मंडल स्थापना व पूजन",
              "द्वार, कलश एवं दिशा शुद्धि हवन",
              "गृह व कार्यस्थल में मंगल आशीर्वाद",
            ],
            mode: "स्थल पर एवं ऑनलाइन मार्गदर्शन",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे वास्तु पूजन एवं वास्तु शांति की जानकारी चाहिए।",
          },
          {
            id: "navgraha-shanti",
            title: "नवग्रह शांति पूजा",
            subtitle: "ग्रह संतुलन • वैदिक जप व हवन",
            icon: "sun",
            description:
              "कुंडली में नवग्रहों के प्रतिकूल प्रभाव की शांति और जीवन के विभिन्न क्षेत्रों में संतुलन हेतु पारंपरिक पूजन।",
            highlights: [
              "नवग्रह मंडल स्थापना व पंचोपचार पूजन",
              "संबंधित ग्रह के वैदिक मंत्रों का जाप",
              "समिधाओं एवं घृत द्वारा विशेष आहुति",
            ],
            mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे नवग्रह शांति पूजा की जानकारी चाहिए।",
          },
          {
            id: "mangal-dosh",
            title: "मंगल दोष निवारण पूजा",
            subtitle: "विवाह व जीवन • शास्त्रीय शांति",
            icon: "flame",
            description:
              "विवाह में विलंब या दांपत्य सामंजस्य से जुड़े मंगल दोष की शांति हेतु विधि-विधान से सम्पन्न की जाने वाली पूजा।",
            highlights: [
              "कुंडली अनुसार मंगल स्थिति परीक्षण",
              "विधिपूर्वक अभिषेक एवं मंगल शांति जप",
              "हवन एवं संकल्पित पूर्णाहुति",
            ],
            mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे मंगल दोष निवारण पूजा की जानकारी चाहिए।",
          },
          {
            id: "kaalsarp-dosh",
            title: "कालसर्प दोष निवारण पूजा",
            subtitle: "रुद्राभिषेक व शांति • विधिपूर्वक",
            icon: "orbit",
            description:
              "जन्म कुंडली में कालसर्प योग से जुड़े संघर्षों और रुकावटों की शांति हेतु पारंपरिक वैदिक पूजन एवं अभिषेक।",
            highlights: [
              "कुंडली परीक्षण व शुभ तिथि चयन",
              "नाग-नागिन पूजन, जप एवं रुद्राभिषेक",
              "शांति हवन एवं पूर्णाहुति विधि",
            ],
            mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे कालसर्प दोष निवारण पूजा की जानकारी चाहिए।",
          },
          {
            id: "pitra-dosh",
            title: "पितृ दोष निवारण पूजा",
            subtitle: "पूर्वज कृपा • तर्पण व शांति",
            icon: "lotus",
            description:
              "वंश, परिवार की उन्नति और पितरों की प्रसन्नता एवं शांति के लिए श्रद्धापूर्वक सम्पन्न वैदिक पूजन एवं तर्पण।",
            highlights: [
              "पितृ स्थिति व तिथि अनुसार विधान",
              "तर्पण, नारायण बलि/पिंड स्मरण मार्गदर्शन",
              "शांति पाठ व ब्राह्मण सेवा परामर्श",
            ],
            mode: "नलखेड़ा सिद्धपीठ व व्यक्तिगत मार्गदर्शन",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे पितृ दोष निवारण पूजा की जानकारी चाहिए।",
          },
          {
            id: "griha-shanti",
            title: "गृह शांति पूजा",
            subtitle: "सकारात्मकता • परिवार कल्याण",
            icon: "home",
            description:
              "घर में शांति, सुख-सौहार्द और नकारात्मक ऊर्जा की निवृत्ति हेतु पारिवारिक संकल्प के साथ सम्पन्न पूजन व हवन।",
            highlights: [
              "स्वस्तिवाचन, कलश एवं गणेश पूजन",
              "गृह शुद्धि, रक्षा पाठ व हवन आहुति",
              "आरती व परिवार मंगल कामना",
            ],
            mode: "घर पर या ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे गृह शांति पूजा की जानकारी चाहिए।",
          },
          {
            id: "rudrabhishek",
            title: "श्री रुद्राभिषेक एवं नक्षत्र शांति",
            subtitle: "शिव आराधना • वैदिक अभिषेक",
            icon: "lotus",
            description:
              "भगवान शिव के रुद्राष्टाध्यायी मंत्रों से अभिषेक एवं जन्म नक्षत्र दोष शांति हेतु पारंपरिक वैदिक पूजन।",
            highlights: [
              "पार्थिव/शिवलिंग पूजन व पंचामृत अभिषेक",
              "रुद्राष्टाध्यायी व नक्षत्र शांति पाठ",
              "बिल्वपत्र अर्पण, हवन व आरती",
            ],
            mode: "पिड़ावा, नलखेड़ा व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे श्री रुद्राभिषेक एवं नक्षत्र शांति पूजा की जानकारी चाहिए।",
          },
          {
            id: "mangal-bhat",
            title: "मंगल भात पूजा",
            subtitle: "मंगल शांति • विशेष भात पूजन",
            icon: "flame",
            description:
              "कुंडली में मंगल दोष की शांति, विवाह अनुकूलता एवं पारिवारिक सौहार्द हेतु परंपरागत मंगल भात पूजन।",
            highlights: [
              "मंगल दोष व शुभ तिथि विचार",
              "विधिपूर्वक भात पूजन एवं मंगल मंत्र जाप",
              "शांति आहुति एवं संकल्पित समापन",
            ],
            mode: "नलखेड़ा, पिड़ावा व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे मंगल भात पूजा की जानकारी चाहिए।",
          },
          {
            id: "sukt-paath",
            title: "श्री सूक्त एवं पुरुष सूक्त पाठ",
            subtitle: "वैदिक पाठ • समृद्धि व शांति",
            icon: "book",
            description:
              "धन-धान्य, सौभाग्य एवं आध्यात्मिक उन्नति हेतु वेदोक्त श्री सूक्त एवं पुरुष सूक्त पाठ व हवन।",
            highlights: [
              "गणपति एवं कलश पूजन से आरंभ",
              "सस्वर श्री सूक्त व पुरुष सूक्त आवृत्ति",
              "पुष्प, घृत व कमल गट्टे से आहुति",
            ],
            mode: "पिड़ावा, नलखेड़ा व ऑनलाइन संकल्प",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे श्री सूक्त एवं पुरुष सूक्त पाठ की जानकारी चाहिए।",
          },
          {
            id: "sangeetmay-phere",
            title: "संगीतमय फेरे एवं विवाह कार्य",
            subtitle: "शुद्ध वैदिक विधि • मांगलिक कार्य",
            icon: "crown",
            description:
              "विवाह एवं समस्त मांगलिक कार्यों का शुद्ध वैदिक विधि-विधान एवं भावपूर्ण संगीतमय फेरों के साथ संचालन।",
            highlights: [
              "विवाह लग्न, गणपति स्थापना व मंडप पूजन",
              "संगीतमय फेरे एवं सप्तपदी का सरल भावार्थ",
              "मांगलिक आशीर्वाद व सुगम संचालन",
            ],
            mode: "स्थल पर (समस्त क्षेत्रों में उपलब्ध)",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे संगीतमय फेरे एवं विवाह मांगलिक कार्य की जानकारी चाहिए।",
          },
        ],
      },
      {
        id: "astrology",
        tabLabel: "ज्योतिष व परामर्श",
        heading: "ज्योतिष एवं आध्यात्मिक परामर्श",
        items: [
          {
            id: "janam-kundli",
            title: "जन्म कुंडली विश्लेषण",
            subtitle: "लग्न, दशा व योग • सूक्ष्म अध्ययन",
            icon: "orbit",
            description:
              "जन्म तिथि, समय एवं स्थान के आधार पर शिक्षा, करियर, विवाह, व्यापार और स्वास्थ्य संबंधी विषयों का शास्त्रीय विश्लेषण।",
            highlights: [
              "ग्रह, नक्षत्र व विंशोत्तरी दशा समीक्षा",
              "राजयोग एवं प्रमुख दोषों का परीक्षण",
              "सरल एवं व्यावहारिक वैदिक उपाय मार्गदर्शन",
            ],
            mode: "प्रत्यक्ष भेंट या फ़ोन / वीडियो कॉल",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे जन्म कुंडली विश्लेषण हेतु परामर्श लेना है।",
          },
          {
            id: "hastrekha",
            title: "हस्तरेखा अध्ययन",
            subtitle: "रेखा व पर्वत • मार्गदर्शन",
            icon: "hand",
            description:
              "हथेली की प्रमुख रेखाओं, पर्वतों और चिह्नों के आधार पर जीवन दिशा, स्वभाव और संभावित अवसरों का परंपरागत अध्ययन।",
            highlights: [
              "जीवन, मस्तिष्क एवं भाग्य रेखा विश्लेषण",
              "कर्मक्षेत्र व आर्थिक स्थिरता संबंधी विचार",
              "उचित आध्यात्मिक एवं वैदिक सुझाव",
            ],
            mode: "प्रत्यक्ष भेंट या स्पष्ट चित्र द्वारा",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे हस्तरेखा अध्ययन हेतु परामर्श चाहिए।",
          },
          {
            id: "face-reading",
            title: "मुखाकृति अध्ययन (Face Reading)",
            subtitle: "सामुद्रिक शास्त्र • परामर्श",
            icon: "smile",
            description:
              "भारतीय सामुद्रिक शास्त्र की परंपरा अनुसार मुखमंडल के लक्षणों से व्यक्तित्व, ऊर्जा और वर्तमान परिस्थिति का मार्गदर्शन।",
            highlights: [
              "प्रकृति, क्षमता एवं प्रवृत्तियों का बोध",
              "निर्णय क्षमता व जीवन दिशा पर संवाद",
              "जन्म विवरण न होने पर भी उपयोगी",
            ],
            mode: "प्रत्यक्ष भेंट या वीडियो परामर्श",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे मुखाकृति अध्ययन (Face Reading) हेतु परामर्श लेना है।",
          },
          {
            id: "grah-dosh",
            title: "ग्रह दोष एवं ज्योतिषीय मार्गदर्शन",
            subtitle: "सटीक उपाय • रत्न व जप सलाह",
            icon: "sun",
            description:
              "ग्रहों की प्रतिकूल स्थिति को शांत करने हेतु अनावश्यक जटिलताओं से बचते हुए सरल, शास्त्रोक्त एवं उपयुक्त उपाय परामर्श।",
            highlights: [
              "गोचर एवं महादशा के प्रभाव की समीक्षा",
              "दान, मंत्र, व्रत एवं पूजा संबंधी सलाह",
              "कुंडली अनुरूप रत्न या रुद्राक्ष विचार",
            ],
            mode: "प्रत्यक्ष भेंट या फ़ोन परामर्श",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे ग्रह दोष एवं ज्योतिषीय मार्गदर्शन चाहिए।",
          },
          {
            id: "anushthan-consult",
            title: "धार्मिक अनुष्ठान संबंधी परामर्श",
            subtitle: "सही विधि • शुभ मुहूर्त चयन",
            icon: "book",
            description:
              "आपकी आवश्यकता के अनुसार कौन-सी पूजा, हवन या अनुष्ठान सबसे उपयुक्त है, इसकी सही विधि एवं शुभ तिथि का स्पष्ट मार्गदर्शन।",
            highlights: [
              "लक्ष्य एवं परिवारिक परिस्थिति अनुसार सुझाव",
              "शुभ मुहूर्त व संकल्प प्रक्रिया की जानकारी",
              "सामग्री व संपूर्ण व्यवस्था में सहयोग",
            ],
            mode: "प्रत्यक्ष भेंट या फ़ोन / WhatsApp",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे धार्मिक अनुष्ठान संबंधी परामर्श लेना है।",
          },
          {
            id: "hastalikhit-patrika",
            title: "हस्तलिखित जन्मपत्रिका निर्माण",
            subtitle: "पारंपरिक लेखन • जन्म विवरण अनुसार",
            icon: "book",
            description:
              "जन्म तिथि, समय व स्थान के आधार पर पारंपरिक हस्तलिखित जन्मपत्रिका निर्माण तथा स्वास्थ्य, धन, संपत्ति, विवाह, शिक्षा, संतान, मकान व वाहन संबंधी मार्गदर्शन।",
            highlights: [
              "शुद्ध पंचांग गणना से हस्तलिखित पत्रिका",
              "प्रमुख ग्रह योग, दशा व फलित विवरण",
              "जीवन के सभी पक्षों पर उचित वैदिक उपाय",
            ],
            mode: "पिड़ावा केंद्र या डाक / WhatsApp द्वारा",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे हस्तलिखित जन्मपत्रिका निर्माण की जानकारी चाहिए।",
          },
          {
            id: "var-kanya-milan",
            title: "वर-कन्या मिलान एवं विवाह विलंब",
            subtitle: "लग्न निश्चित • मांगलिक विचार",
            icon: "star",
            description:
              "गुण मिलान, नाड़ी/मंगल दोष परीक्षण, शुभ विवाह लग्न निर्धारण एवं विवाह में हो रहे विलंब के वैदिक समाधान हेतु परामर्श।",
            highlights: [
              "अष्टकूट व भाव-आधारित विस्तृत मिलान",
              "मांगलिक दोष एवं विवाह विलंब विश्लेषण",
              "शुभ लग्न व सटीक मुहूर्त निर्धारण",
            ],
            mode: "प्रत्यक्ष भेंट या फ़ोन / WhatsApp",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे वर-कन्या मिलान व विवाह विलंब समाधान हेतु परामर्श चाहिए।",
          },
          {
            id: "vastu-naksha",
            title: "वास्तु द्वारा नक्शा एवं समाधान",
            subtitle: "नवीन भवन • बिना तोड़-फोड़ सुझाव",
            icon: "compass",
            description:
              "नए मकान, दुकान अथवा कार्यालय का वास्तु अनुसार नक्शा निर्माण एवं बने हुए परिसर के लिए व्यावहारिक वास्तु समाधान।",
            highlights: [
              "दिशा, प्रवेश द्वार एवं कक्ष संतुलन योजना",
              "मौजूदा भवन हेतु सरल वास्तु सुधार उपाय",
              "गृह प्रवेश एवं वास्तु पूजन मार्गदर्शन",
            ],
            mode: "स्थल भ्रमण या नक्शा / फ़ोन परामर्श",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे वास्तु द्वारा नक्शा एवं समाधान हेतु परामर्श चाहिए।",
          },
          {
            id: "ratna-yantra",
            title: "राशि अनुसार रत्न एवं सिद्ध यंत्र",
            subtitle: "नवग्रह रत्न • धारण विधि सहित",
            icon: "crown",
            description:
              "कुंडली एवं नवग्रह स्थिति के अनुसार उपयुक्त रत्न, धारण करने की शास्त्रीय विधि तथा अभिमंत्रित सिद्ध यंत्र संबंधी मार्गदर्शन।",
            highlights: [
              "लग्न व दशा अनुसार शुद्ध रत्न चयन",
              "रत्न शुद्धि, मंत्र व धारण मुहूर्त विधि",
              "राशि एवं आवश्यकता अनुरूप सिद्ध यंत्र सलाह",
            ],
            mode: "पिड़ावा केंद्र या फ़ोन / WhatsApp",
            whatsappMsg:
              "नमस्कार आचार्य जी, मुझे राशि अनुसार रत्न एवं सिद्ध यंत्र संबंधी परामर्श चाहिए।",
          },
        ],
      },
    ],
    mahavidya: {
      eyebrow: "दस महाविद्या",
      heading: "दस महाविद्या साधना एवं विशेष पूजन",
      subtitle:
        "माँ आदिशक्ति के दस दिव्य महाविद्या स्वरूपों की शास्त्रोक्त विधि से आराधना, मंत्र जाप, हवन एवं विशेष अनुष्ठान। किसी भी स्वरूप पर क्लिक करें और विवरण देखें।",
      featuredBadge: "मुख्य सिद्धपीठ साधना",
      items: [
        {
          id: "maa-kali",
          title: "माँ काली",
          subtitle: "महाविद्या 01 • आत्मबल व सुरक्षा",
          icon: "shield",
          description:
            "भय मुक्ति, आत्मबल एवं शत्रु बाधा निवारण की कामना हेतु विशेष साधना।",
          highlights: [
            "भय एवं नकारात्मक ऊर्जा से रक्षा का संकल्प",
            "शास्त्रोक्त कवच, मंत्र जाप एवं विशेष आहुति",
            "आत्मविश्वास व आध्यात्मिक शक्ति हेतु पूजन",
          ],
          mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
          whatsappMsg:
            "नमस्कार आचार्य जी, मुझे माँ काली साधना एवं विशेष पूजन की जानकारी चाहिए।",
        },
        {
          id: "maa-tara",
          title: "माँ तारा",
          subtitle: "महाविद्या 02 • संकट निवारण",
          icon: "star",
          description: "संकट निवारण, ज्ञान एवं वाक् सिद्धि की कामना हेतु पूजन।",
          highlights: [
            "कठिन परिस्थितियों से मुक्ति हेतु संकल्प",
            "ज्ञान, बुद्धि एवं वाणी प्रखरता का पाठ",
            "विधिपूर्वक मंत्र जप व पूर्णाहुति",
          ],
          mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
          whatsappMsg:
            "नमस्कार आचार्य जी, मुझे माँ तारा विशेष पूजन की जानकारी चाहिए।",
        },
        {
          id: "maa-tripura-sundari",
          title: "माँ त्रिपुरा सुंदरी",
          subtitle: "महाविद्या 03 • सौभाग्य व राजयोग",
          icon: "crown",
          description:
            "सुख-समृद्धि, सौभाग्य एवं राजयोग की कामना हेतु अनुष्ठान।",
          highlights: [
            "षोडशी श्रीविद्या परंपरा अनुसार पूजन",
            "सौभाग्य, ऐश्वर्य एवं सामंजस्य का संकल्प",
            "विशेष श्रीयंत्र स्मरण व मंत्र हवन",
          ],
          mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
          whatsappMsg:
            "नमस्कार आचार्य जी, मुझे माँ त्रिपुरा सुंदरी अनुष्ठान की जानकारी चाहिए।",
        },
        {
          id: "maa-bhuvaneshwari",
          title: "माँ भुवनेश्वरी",
          subtitle: "महाविद्या 04 • भूमि व गृह शांति",
          icon: "home",
          description:
            "भूमि, भवन एवं पारिवारिक सुख-शांति हेतु विशेष पूजन।",
          highlights: [
            "भवन, संपत्ति एवं परिवार स्थिरता का संकल्प",
            "सौम्य वैदिक आवाहन एवं शांति आहुति",
            "घर-परिवार में सकारात्मक ऊर्जा हेतु पूजन",
          ],
          mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
          whatsappMsg:
            "नमस्कार आचार्य जी, मुझे माँ भुवनेश्वरी पूजन की जानकारी चाहिए।",
        },
        {
          id: "maa-bhairavi",
          title: "माँ भैरवी",
          subtitle: "महाविद्या 05 • तेज व पराक्रम",
          icon: "flame",
          description:
            "तेज, पराक्रम, आत्मविश्वास एवं विजय की कामना हेतु साधना।",
          highlights: [
            "मनोबल व कार्यक्षमता वृद्धि हेतु संकल्प",
            "शास्त्रोक्त स्तोत्र पाठ एवं मंत्र जाप",
            "बाधा निवारण हेतु विशेष हवन विधि",
          ],
          mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
          whatsappMsg:
            "नमस्कार आचार्य जी, मुझे माँ भैरवी साधना एवं पूजन की जानकारी चाहिए।",
        },
        {
          id: "maa-chhinnamasta",
          title: "माँ छिन्नमस्ता",
          subtitle: "महाविद्या 06 • बाधा निवारण",
          icon: "shield",
          description:
            "तंत्र बाधा निवारण एवं विजय की कामना हेतु विशेष अनुष्ठान।",
          highlights: [
            "गंभीर रुकावटों एवं नकारात्मक प्रभाव से शांति",
            "योग्य आचार्यों द्वारा पूर्ण नियमबद्ध साधना",
            "संकल्पित हवन व रक्षा आशीर्वाद",
          ],
          mode: "नलखेड़ा सिद्धपीठ (परामर्श पश्चात)",
          whatsappMsg:
            "नमस्कार आचार्य जी, मुझे माँ छिन्नमस्ता विशेष अनुष्ठान की जानकारी चाहिए।",
        },
        {
          id: "maa-dhumavati",
          title: "माँ धूमावती",
          subtitle: "महाविद्या 07 • दरिद्रता व कष्ट निवारण",
          icon: "lotus",
          description: "दरिद्रता एवं जीवन की बाधाओं के निवारण हेतु पूजन।",
          highlights: [
            "आर्थिक संघर्ष व दीर्घकालीन बाधा शांति",
            "परंपरागत नियम और सावधानीपूर्वक पूजन",
            "संकल्प अनुसार विशेष मंत्र जाप व आहुति",
          ],
          mode: "नलखेड़ा सिद्धपीठ (परामर्श पश्चात)",
          whatsappMsg:
            "नमस्कार आचार्य जी, मुझे माँ धूमावती पूजन की जानकारी चाहिए।",
        },
        {
          id: "maa-baglamukhi",
          title: "माँ बगलामुखी",
          subtitle: "महाविद्या 08 • मुख्य सिद्धपीठ साधना",
          icon: "flame",
          featured: true,
          description:
            "शत्रु स्तम्भन, न्यायालयीन विवादों में विजय एवं बाधा निवारण की कामना हेतु विशेष हवन एवं मंत्र जाप।",
          highlights: [
            "सिद्धपीठ नलखेड़ा में पीताम्बरा विशेष विधान",
            "पीले वस्त्र, हल्दी, सरसों व विशेष द्रव्यों से आहुति",
            "शत्रु बाधा एवं न्यायालयीन शांति हेतु मुख्य अनुष्ठान",
          ],
          mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
          whatsappMsg:
            "नमस्कार आचार्य जी, मुझे माँ बगलामुखी विशेष हवन व महाविद्या साधना की जानकारी चाहिए।",
        },
        {
          id: "maa-matangi",
          title: "माँ मातंगी",
          subtitle: "महाविद्या 09 • विद्या व वाणी सिद्धि",
          icon: "graduation",
          description:
            "विद्या, शिक्षा, वाणी सिद्धि एवं ज्ञान की प्राप्ति हेतु साधना।",
          highlights: [
            "विद्यार्थियों, कलाकारों व वक्ताओं हेतु शुभ पूजन",
            "एकाग्रता, स्मरण शक्ति एवं अभिव्यक्ति का संकल्प",
            "शास्त्रोक्त मंत्र जाप व हवन विधि",
          ],
          mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
          whatsappMsg:
            "नमस्कार आचार्य जी, मुझे माँ मातंगी साधना की जानकारी चाहिए।",
        },
        {
          id: "maa-kamala",
          title: "माँ कमला",
          subtitle: "महाविद्या 10 • धन व ऐश्वर्य",
          icon: "coins",
          description:
            "धन, लक्ष्मी, सुख-समृद्धि एवं ऐश्वर्य की कामना हेतु विशेष पूजन।",
          highlights: [
            "महालक्ष्मी स्वरूप आवाहन एवं कमल आहुति",
            "परिवार एवं व्यापार में समृद्धि हेतु संकल्प",
            "वैदिक श्री सूक्त व पूर्णाहुति व्यवस्था",
          ],
          mode: "नलखेड़ा सिद्धपीठ व ऑनलाइन संकल्प",
          whatsappMsg:
            "नमस्कार आचार्य जी, मुझे माँ कमला विशेष पूजन की जानकारी चाहिए।",
        },
      ],
    },
    categories: {
      number: "05",
      heading: "हवन एवं अनुष्ठान की श्रेणियाँ",
      items: [
        {
          number: "01",
          label: "सामान्य वैदिक हवन",
          price: "₹2,100",
          herbsNote: "शुद्ध घी, समिधा, तिल-जौ व प्रमुख पूजन द्रव्य",
        },
        {
          number: "02",
          label: "विशेष हवन",
          price: "₹4,551",
          herbsNote: "पीली सरसों, हल्दी, गुग्गुल व विशेष औषधियाँ",
        },
        {
          number: "03",
          label: "महाविशेष हवन",
          price: "₹11,100",
          herbsNote: "विस्तृत जड़ी-बूटियाँ, कमल गट्टा व विशेष आहुति",
        },
        {
          number: "04",
          label: "मंत्र जाप अनुष्ठान",
          price: "₹15,551",
          herbsNote: "नियमबद्ध जप, दशांश हवन व पूर्ण औषधीय सामग्री",
        },
        {
          number: "05",
          label: "महाअनुष्ठान एवं पूर्णाहुति",
          price: "संकल्प अनुसार",
          herbsNote: "संपूर्ण शास्त्रीय विधान, विशेष समिधा व महापूर्णाहुति",
        },
      ],
      herbsHeading: "प्रमुख वैदिक हवन जड़ी-बूटियाँ एवं सामग्री",
      herbsSubtitle:
        "प्रत्येक हवन एवं अनुष्ठान में श्रद्धा और शास्त्रीय विधि के अनुरूप शुद्ध व प्राकृतिक औषधीय द्रव्यों का उपयोग किया जाता है।",
      herbs: [
        "हल्दी गाँठ",
        "पीली सरसों",
        "कपूर एवं गुग्गुल",
        "शुद्ध देसी गाय का घी",
        "हवन समिधा (आम, पलाश, पीपल)",
        "लौंग, इलायची एवं जायफल",
        "कमल गट्टा",
        "नागरमोथा एवं जटामासी",
        "तिल, जौ एवं चंदन चूर्ण",
        "शहद एवं सूखे मेवे",
        "बेल पत्र एवं अगर-तगर",
        "अश्वगंधा एवं शतावरी",
        "लाल मिर्ची (मिर्ची हवन हेतु)",
        "बगलामुखी सिद्ध यन्त्र",
      ],
      herbsFootnote:
        "* अनुष्ठान के प्रकार एवं यजमान के संकल्प अनुसार विशेष जड़ी-बूटियाँ व सामग्री सम्मिलित की जाती हैं।",
      closingNote:
        "प्रत्येक पूजा एवं अनुष्ठान श्रद्धालुओं के संकल्प और आवश्यकताओं के अनुरूप वैदिक परंपरा से संपन्न कराया जाता है।",
    },
    detailLabels: {
      highlightsTitle: "पूजन व अनुष्ठान प्रक्रिया",
      modeTitle: "उपलब्ध माध्यम",
      ctaWhatsapp: "WhatsApp पर जानकारी लें",
      ctaCall: "सीधे कॉल करें",
      selectHint: "विवरण देखने के लिए किसी भी सेवा पर क्लिक करें",
    },
    primaryCta: "पूजा व अनुष्ठान बुक करें",
    whatsappLabel: "WhatsApp",
    generalWhatsappMsg:
      "नमस्कार आचार्य जी, मुझे हवन एवं अनुष्ठान की जानकारी चाहिए।",
  },
  en: {
    eyebrow: "Shastric Services",
    heading: "Baglamukhi Havan, Puja & Special Anushthan",
    intro:
      "Under the guidance of Acharya Vashishth Sanjayniwas Tiwari Ji at Maa Baglamukhi Siddhpeeth, Nalkheda, traditional havans, pujas, mantra jaap, and Vedic anushthans are performed with devotion and scriptural discipline.",
    badgeText: "Available Online & at Nalkheda Siddhpeeth",
    tabGroups: [
      {
        id: "havan",
        tabLabel: "Special Havan & Anushthan",
        heading: "Special Havan & Anushthan",
        items: [
          {
            id: "baglamukhi-havan",
            title: "Maa Baglamukhi Special Havan",
            subtitle: "By Sankalp • Shastric Vidhi",
            icon: "flame",
            featured: true,
            description:
              "Primary Pitambara worship, Vedic mantra jaap, and sacred offerings conducted following the Nalkheda Siddhpeeth tradition.",
            highlights: [
              "Begins with Ganesh-Ambika & Kalash pujan",
              "Vedic chanting with traditional yellow offerings",
              "Purnahuti & blessings aligned to devotee sankalp",
            ],
            mode: "Nalkheda Siddhpeeth & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like details and booking info for Maa Baglamukhi Special Havan.",
          },
          {
            id: "shatru-badha",
            title: "Shatru Badha Nivaran Havan",
            subtitle: "By Sankalp • Special Aahuti",
            icon: "shield",
            description:
              "Traditional havan sought for protection, peace of mind, and inner strength against obstacles affecting life or work.",
            highlights: [
              "Personal sankalp & protective recitation",
              "Shastric stambhan mantra jaap & havan",
              "Purnahuti for calm and positivity",
            ],
            mode: "Nalkheda Siddhpeeth & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like information on Shatru Badha Nivaran Havan.",
          },
          {
            id: "court-vijay",
            title: "Court & Legal Matter Anushthan",
            subtitle: "Legal Matters • Special Jaap",
            icon: "scale",
            description:
              "Maa Baglamukhi anushthan performed with faith seeking truth, fairness, and favorable resolution in legal matters.",
            highlights: [
              "Personalized sankalp based on situation",
              "Traditional samput recitation & anushthan",
              "Dedicated aahuti & purnahuti ritual",
            ],
            mode: "Nalkheda Siddhpeeth & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Court & Legal Matter Anushthan.",
          },
          {
            id: "rajnitik-unnati",
            title: "Political Progress Anushthan",
            subtitle: "Leadership • Sankalp Ritual",
            icon: "landmark",
            description:
              "Special Vedic anushthan sought for positive energy, public goodwill, and steady progress in leadership roles.",
            highlights: [
              "Muhurat & horoscope review",
              "Dedicated mantra jaap & havan arrangement",
              "Confidential personal sankalp process",
            ],
            mode: "Nalkheda Siddhpeeth & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Political Progress Anushthan.",
          },
          {
            id: "karj-mukti",
            title: "Debt Relief (Karj Mukti) Havan",
            subtitle: "Financial Stability • Vedic Vidhi",
            icon: "coins",
            description:
              "Special havan sought for relief from financial pressure, stability, and renewed positive momentum.",
            highlights: [
              "Rin Mochak & Shri Sukta recitation",
              "Sacred offerings performed per vidhi",
              "Sankalp for family prosperity",
            ],
            mode: "Nalkheda Siddhpeeth & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Debt Relief (Karj Mukti) Havan.",
          },
          {
            id: "lakshmi-prapti",
            title: "Lakshmi Prapti & Prosperity",
            subtitle: "Shri Sukta • Anushthan",
            icon: "lotus",
            description:
              "Traditional Lakshmi anushthan dedicated to auspiciousness, abundance, and lasting household harmony.",
            highlights: [
              "Vedic invocation of Maa Lakshmi & Kuber",
              "Shri Sukta & sacred havan offerings",
              "Sankalp blessings for the family",
            ],
            mode: "Nalkheda Siddhpeeth & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Lakshmi Prapti Anushthan.",
          },
          {
            id: "vyapar-unnati",
            title: "Business & Trade Growth Havan",
            subtitle: "Growth & Stability • Puja",
            icon: "briefcase",
            description:
              "Vedic havan sought for clearing business obstacles and nurturing steady progress for new or existing enterprises.",
            highlights: [
              "Muhurat & enterprise sankalp",
              "Ganpati, Navgraha & Lakshmi pujan",
              "Special offerings for smooth growth",
            ],
            mode: "Siddhpeeth, On-site or Online",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Business Growth Havan.",
          },
          {
            id: "parivarik-shanti",
            title: "Family Peace & Harmony Havan",
            subtitle: "Home Harmony • Shanti Paath",
            icon: "home",
            description:
              "Traditional havan conducted for warmth, harmony, well-being, and calm atmosphere within the household.",
            highlights: [
              "Family-wide sankalp participation",
              "Shanti paath, Navgraha & Kuldevta smaran",
              "Havan, aarti & prasad blessings",
            ],
            mode: "Siddhpeeth, Home or Online",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Family Peace Havan.",
          },
          {
            id: "mantra-jaap",
            title: "Special Mantra Jaap & Maha Anushthan",
            subtitle: "Multi-day • Vedic Scholars",
            icon: "book",
            description:
              "Structured Vedic mantra jaap with prescribed counts, dashansh havan, and purnahuti guided by Acharya Ji.",
            highlights: [
              "Disciplined recitation per scriptural count",
              "Dashansh havan, tarpan & marjan vidhi",
              "Complete purnahuti concluding ceremony",
            ],
            mode: "Nalkheda Siddhpeeth & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Special Mantra Jaap & Maha Anushthan.",
          },
          {
            id: "mirchi-havan",
            title: "Mirchi Havan & Siddh Yantra",
            subtitle: "Baglamukhi Yantra • Special Vidhi",
            icon: "flame",
            description:
              "Special Pitambara tradition havan performed with red chilies, sacred medicinal herbs, and energized Baglamukhi Siddh Yantra.",
            highlights: [
              "Traditional red chili & herbal offerings",
              "Baglamukhi Siddh Yantra pujan & energizing",
              "Protective sankalp & purnahuti",
            ],
            mode: "Nalkheda Siddhpeeth & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Mirchi Havan & Baglamukhi Siddh Yantra.",
          },
          {
            id: "mahamrityunjay",
            title: "Mahamrityunjay Jaap & Anushthan",
            subtitle: "Health & Longevity • Vedic Jaap",
            icon: "sun",
            description:
              "Traditional Mahamrityunjay mantra jaap performed per sankalp seeking well-being, resilience, and peace.",
            highlights: [
              "Shastric sankalp & Shiva abhishek",
              "Disciplined Mahamrityunjay mantra jaap",
              "Dashansh havan, tarpan & purnahuti",
            ],
            mode: "Nalkheda, Pirawa & Online",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Mahamrityunjay Jaap & Anushthan.",
          },
          {
            id: "durga-navchandi",
            title: "Durga Saptashati & Navchandi",
            subtitle: "Shakti Worship • Paath & Havan",
            icon: "lotus",
            description:
              "Durga Saptashati recitation, Chandi paath, and Navchandi anushthan performed for strength, harmony, and protection.",
            highlights: [
              "Ghat sthapana & sankalp Saptashati paath",
              "Navchandi havan & kanya pujan guidance",
              "Purnahuti & prasad blessings",
            ],
            mode: "Nalkheda, Pirawa & Online",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Durga Saptashati & Navchandi Anushthan.",
          },
          {
            id: "mandir-sthapana",
            title: "Temple Deity Consecration",
            subtitle: "Pran-Pratishtha • Vedic Acharyas",
            icon: "landmark",
            description:
              "Consecration of new temples and deities performed with Vastu purification and full Vedic Pran-Pratishtha vidhi.",
            highlights: [
              "Temple Vastu & traditional adhiwas rituals",
              "Vedic Pran-Pratishtha chanting ceremony",
              "Shikhar dhvaja, havan & purnahuti",
            ],
            mode: "On-site (Available across India)",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Temple Deity Consecration (Pran-Pratishtha).",
          },
        ],
      },
      {
        id: "puja",
        tabLabel: "Vedic Puja & Dosha Nivaran",
        heading: "Vedic Puja & Dosha Nivaran",
        items: [
          {
            id: "vastu-shanti",
            title: "Vastu Pujan & Vastu Shanti",
            subtitle: "Home & Office • Energy Balance",
            icon: "compass",
            description:
              "Traditional pujan for new homes, offices, and spaces seeking balanced energy and peaceful living.",
            highlights: [
              "Vastu Purush Mandala setup & pujan",
              "Kalash, doorway & directional havan",
              "Auspicious blessings for the premises",
            ],
            mode: "On-site & Online Guidance",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Vastu Pujan & Shanti.",
          },
          {
            id: "navgraha-shanti",
            title: "Navgraha Shanti Puja",
            subtitle: "Planetary Balance • Jaap & Havan",
            icon: "sun",
            description:
              "Traditional worship to harmonize planetary influences and cultivate balance across daily life.",
            highlights: [
              "Navgraha Mandala establishment & pujan",
              "Targeted Vedic planetary mantra jaap",
              "Sacred samidha & ghee offerings",
            ],
            mode: "Nalkheda Siddhpeeth & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Navgraha Shanti Puja.",
          },
          {
            id: "mangal-dosh",
            title: "Mangal Dosha Nivaran Puja",
            subtitle: "Marriage & Harmony • Shastric",
            icon: "flame",
            description:
              "Performed with full vidhi for devotees seeking harmony and resolution around Mangal Dosha.",
            highlights: [
              "Horoscope assessment of Mars placement",
              "Abhishek & Mangal shanti chanting",
              "Havan & sankalp purnahuti",
            ],
            mode: "Nalkheda Siddhpeeth & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Mangal Dosha Nivaran Puja.",
          },
          {
            id: "kaalsarp-dosh",
            title: "Kaalsarp Dosha Nivaran Puja",
            subtitle: "Rudrabhishek • Traditional",
            icon: "orbit",
            description:
              "Vedic pujan and abhishek sought for calm and easing challenges associated with Kaalsarp Yoga.",
            highlights: [
              "Kundli review & auspicious date selection",
              "Naag-Naagin pujan, jaap & Rudrabhishek",
              "Shanti havan & purnahuti",
            ],
            mode: "Nalkheda Siddhpeeth & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Kaalsarp Dosha Nivaran Puja.",
          },
          {
            id: "pitra-dosh",
            title: "Pitra Dosha Nivaran Puja",
            subtitle: "Ancestral Peace • Tarpan",
            icon: "lotus",
            description:
              "Performed with gratitude for ancestral peace, family harmony, and future blessings.",
            highlights: [
              "Guidance based on tithi & lineage",
              "Tarpan & traditional memorial vidhi",
              "Shanti paath & seva guidance",
            ],
            mode: "Nalkheda Siddhpeeth & Personal Guidance",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Pitra Dosha Nivaran Puja.",
          },
          {
            id: "griha-shanti",
            title: "Griha Shanti Puja",
            subtitle: "Positivity • Household Peace",
            icon: "home",
            description:
              "Traditional family puja and havan inviting peace, positivity, and goodwill into the home.",
            highlights: [
              "Swastivachan, Kalash & Ganesh pujan",
              "Home purification, protective paath & havan",
              "Aarti & family blessings",
            ],
            mode: "At Home or Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Griha Shanti Puja.",
          },
          {
            id: "rudrabhishek",
            title: "Shri Rudrabhishek & Nakshatra Shanti",
            subtitle: "Shiva Worship • Vedic Abhishek",
            icon: "lotus",
            description:
              "Traditional Rudrashtadhyayi abhishek dedicated to Lord Shiva alongside Nakshatra shanti pujan.",
            highlights: [
              "Shivling pujan & panchamrit abhishek",
              "Rudrashtadhyayi & Nakshatra shanti paath",
              "Bilva offerings, havan & aarti",
            ],
            mode: "Pirawa, Nalkheda & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Shri Rudrabhishek & Nakshatra Shanti.",
          },
          {
            id: "mangal-bhat",
            title: "Mangal Bhat Puja",
            subtitle: "Mangal Shanti • Special Bhat Pujan",
            icon: "flame",
            description:
              "Traditional Mangal Bhat pujan conducted for Mars dosha harmony, marriage readiness, and peace.",
            highlights: [
              "Kundli review & auspicious date selection",
              "Traditional bhat pujan & Mangal mantra jaap",
              "Shanti aahuti & sankalp completion",
            ],
            mode: "Nalkheda, Pirawa & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Mangal Bhat Puja.",
          },
          {
            id: "sukt-paath",
            title: "Shri Sukta & Purush Sukta Paath",
            subtitle: "Vedic Chanting • Prosperity & Peace",
            icon: "book",
            description:
              "Melodic Vedic recitation of Shri Sukta and Purush Sukta with havan seeking auspiciousness and grace.",
            highlights: [
              "Ganpati & Kalash pujan opening",
              "Chanting of Shri Sukta & Purush Sukta",
              "Lotus seed, ghee & floral offerings",
            ],
            mode: "Pirawa, Nalkheda & Online Sankalp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Shri Sukta & Purush Sukta Paath.",
          },
          {
            id: "sangeetmay-phere",
            title: "Sangeetmay Phere & Wedding Rituals",
            subtitle: "Pure Vedic Vidhi • Ceremonies",
            icon: "crown",
            description:
              "Sacred Vedic weddings and auspicious family ceremonies conducted gracefully with musical Sangeetmay Phere.",
            highlights: [
              "Wedding muhurat, Ganpati & mandap pujan",
              "Sangeetmay Phere & clear saptapadi meaning",
              "Warm, well-organized ceremony conduction",
            ],
            mode: "On-site (Available across regions)",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like info about Sangeetmay Phere & wedding rituals.",
          },
        ],
      },
      {
        id: "astrology",
        tabLabel: "Astrology & Guidance",
        heading: "Astrology & Spiritual Guidance",
        items: [
          {
            id: "janam-kundli",
            title: "Janam Kundli Analysis",
            subtitle: "Charts & Dasha • Deep Reading",
            icon: "orbit",
            description:
              "Detailed Vedic horoscope reading covering education, career, marriage, business, and life direction.",
            highlights: [
              "Planetary placements & dasha review",
              "Key yogas & dosha evaluation",
              "Simple, practical Vedic remedies",
            ],
            mode: "In-person, Phone or Video Call",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like to schedule a Janam Kundli analysis.",
          },
          {
            id: "hastrekha",
            title: "Palmistry (Hastrekha Study)",
            subtitle: "Lines & Mounts • Insight",
            icon: "hand",
            description:
              "Traditional palm reading interpreting major lines and mounts for personal strengths and life trends.",
            highlights: [
              "Life, head & destiny line review",
              "Career & financial tendency insight",
              "Supportive spiritual recommendations",
            ],
            mode: "In-person or Clear Photo Consultation",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like a Palmistry (Hastrekha) consultation.",
          },
          {
            id: "face-reading",
            title: "Face Reading (Mukhakriti)",
            subtitle: "Samudrik Shastra • Guidance",
            icon: "smile",
            description:
              "Traditional Indian Samudrik Shastra insight into temperament, strengths, and present life phase.",
            highlights: [
              "Understanding nature & decision style",
              "Practical spiritual conversation",
              "Helpful even without exact birth time",
            ],
            mode: "In-person or Video Consultation",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like a Face Reading consultation.",
          },
          {
            id: "grah-dosh",
            title: "Planetary Dosha Guidance",
            subtitle: "Simple Remedies • Jaap & Tips",
            icon: "sun",
            description:
              "Clear, grounded Vedic remedies without unnecessary complexity to ease planetary challenges.",
            highlights: [
              "Transit & mahadasha impact review",
              "Charity, mantra, vrat & puja suggestions",
              "Chart-based gemstone or rudraksha advice",
            ],
            mode: "In-person or Phone Consultation",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like planetary dosha guidance.",
          },
          {
            id: "anushthan-consult",
            title: "Vedic Ritual Consultation",
            subtitle: "Right Vidhi • Muhurat Selection",
            icon: "book",
            description:
              "Honest guidance on selecting the right puja, havan, or anushthan along with suitable dates and vidhi.",
            highlights: [
              "Tailored suggestions for your needs",
              "Muhurat & sankalp process clarity",
              "Complete material & ritual coordination",
            ],
            mode: "In-person, Phone or WhatsApp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like guidance for selecting a Vedic ritual.",
          },
          {
            id: "hastalikhit-patrika",
            title: "Handwritten Janampatrika",
            subtitle: "Traditional Craft • Detailed Chart",
            icon: "book",
            description:
              "Traditional handwritten Janampatrika prepared from birth details covering health, wealth, marriage, education, children, home, property, and vehicles.",
            highlights: [
              "Authentic panchang-based handwritten chart",
              "Planetary yogas, dasha & life overview",
              "Practical Vedic remedies & guidance",
            ],
            mode: "Pirawa Center, Post or WhatsApp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like details on Handwritten Janampatrika preparation.",
          },
          {
            id: "var-kanya-milan",
            title: "Matchmaking & Marriage Guidance",
            subtitle: "Lagna Selection • Delay Remedies",
            icon: "star",
            description:
              "Detailed Kundli matchmaking, Manglik/Nadi review, auspicious wedding lagna selection, and remedies for delays in marriage.",
            highlights: [
              "Ashtakoot & house-based compatibility check",
              "Manglik dosha & marriage delay review",
              "Auspicious lagna & muhurat selection",
            ],
            mode: "In-person, Phone or WhatsApp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like matchmaking & marriage lagna guidance.",
          },
          {
            id: "vastu-naksha",
            title: "Vastu Floor Plan & Solutions",
            subtitle: "New Builds • Practical Corrections",
            icon: "compass",
            description:
              "Vastu-aligned floor planning for new homes and commercial spaces plus practical adjustments for existing buildings.",
            highlights: [
              "Direction, entrance & room balance plan",
              "Non-structural remedies for existing spaces",
              "Griha pravesh & Vastu pujan guidance",
            ],
            mode: "Site Visit, Floor Plan or Phone",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like Vastu floor plan & correction consultation.",
          },
          {
            id: "ratna-yantra",
            title: "Gemstones & Siddh Yantra Advice",
            subtitle: "Planetary Gems • Wearing Vidhi",
            icon: "crown",
            description:
              "Chart-based gemstone guidance with proper purification and wearing vidhi, plus energized Siddh Yantra consultation.",
            highlights: [
              "Authentic gemstone match per lagna & dasha",
              "Purification, mantra & wearing muhurat",
              "Personalized Siddh Yantra guidance",
            ],
            mode: "Pirawa Center, Phone or WhatsApp",
            whatsappMsg:
              "Namaskar Acharya Ji, I would like gemstone & Siddh Yantra guidance.",
          },
        ],
      },
    ],
    mahavidya: {
      eyebrow: "Das Mahavidya",
      heading: "Das Mahavidya Sadhana & Special Pujan",
      subtitle:
        "Sacred worship, mantra jaap, havan, and anushthan dedicated to the ten divine Mahavidya forms. Click any form below to view its details.",
      featuredBadge: "Main Siddhpeeth",
      items: [
        {
          id: "maa-kali",
          title: "Maa Kali",
          subtitle: "Mahavidya 01 • Strength & Safety",
          icon: "shield",
          description:
            "Special sadhana sought for fearlessness, inner strength, and overcoming obstacles.",
          highlights: [
            "Sankalp for courage & protection",
            "Kavach, mantra jaap & sacred aahuti",
            "Worship for spiritual resilience",
          ],
          mode: "Nalkheda Siddhpeeth & Online Sankalp",
          whatsappMsg:
            "Namaskar Acharya Ji, I would like info about Maa Kali sadhana & pujan.",
        },
        {
          id: "maa-tara",
          title: "Maa Tara",
          subtitle: "Mahavidya 02 • Crisis Relief",
          icon: "star",
          description:
            "Worship performed seeking relief from crises, wisdom, and clarity of speech.",
          highlights: [
            "Sankalp for overcoming tough phases",
            "Chanting for clarity & wisdom",
            "Disciplined mantra jaap & purnahuti",
          ],
          mode: "Nalkheda Siddhpeeth & Online Sankalp",
          whatsappMsg:
            "Namaskar Acharya Ji, I would like info about Maa Tara pujan.",
        },
        {
          id: "maa-tripura-sundari",
          title: "Maa Tripura Sundari",
          subtitle: "Mahavidya 03 • Good Fortune",
          icon: "crown",
          description:
            "Anushthan dedicated to harmony, auspiciousness, and good fortune.",
          highlights: [
            "Shodashi Shrividya tradition pujan",
            "Sankalp for grace & harmony",
            "Shriyantra invocation & mantra havan",
          ],
          mode: "Nalkheda Siddhpeeth & Online Sankalp",
          whatsappMsg:
            "Namaskar Acharya Ji, I would like info about Maa Tripura Sundari anushthan.",
        },
        {
          id: "maa-bhuvaneshwari",
          title: "Maa Bhuvaneshwari",
          subtitle: "Mahavidya 04 • Home & Land",
          icon: "home",
          description:
            "Special pujan sought for property, home harmony, and family peace.",
          highlights: [
            "Sankalp for stability & home warmth",
            "Gentle Vedic invocation & shanti aahuti",
            "Positive household energy pujan",
          ],
          mode: "Nalkheda Siddhpeeth & Online Sankalp",
          whatsappMsg:
            "Namaskar Acharya Ji, I would like info about Maa Bhuvaneshwari pujan.",
        },
        {
          id: "maa-bhairavi",
          title: "Maa Bhairavi",
          subtitle: "Mahavidya 05 • Courage & Radiance",
          icon: "flame",
          description:
            "Sadhana sought for radiance, courage, confidence, and strength.",
          highlights: [
            "Sankalp for focus & inner determination",
            "Shastric stotra paath & mantra jaap",
            "Dedicated havan vidhi",
          ],
          mode: "Nalkheda Siddhpeeth & Online Sankalp",
          whatsappMsg:
            "Namaskar Acharya Ji, I would like info about Maa Bhairavi sadhana.",
        },
        {
          id: "maa-chhinnamasta",
          title: "Maa Chhinnamasta",
          subtitle: "Mahavidya 06 • Obstacle Relief",
          icon: "shield",
          description:
            "Special anushthan sought for overcoming negative influences and obstacles.",
          highlights: [
            "Relief from severe hurdles & negativity",
            "Guided strictly by experienced acharyas",
            "Sankalp havan & protective blessings",
          ],
          mode: "Nalkheda Siddhpeeth (After Consultation)",
          whatsappMsg:
            "Namaskar Acharya Ji, I would like info about Maa Chhinnamasta anushthan.",
        },
        {
          id: "maa-dhumavati",
          title: "Maa Dhumavati",
          subtitle: "Mahavidya 07 • Relief from Hardship",
          icon: "lotus",
          description:
            "Pujan performed seeking relief from hardship and persistent life obstacles.",
          highlights: [
            "Support through prolonged struggles",
            "Carefully observed traditional vidhi",
            "Sankalp mantra jaap & aahuti",
          ],
          mode: "Nalkheda Siddhpeeth (After Consultation)",
          whatsappMsg:
            "Namaskar Acharya Ji, I would like info about Maa Dhumavati pujan.",
        },
        {
          id: "maa-baglamukhi",
          title: "Maa Baglamukhi",
          subtitle: "Mahavidya 08 • Main Siddhpeeth",
          icon: "flame",
          featured: true,
          description:
            "Special havan and mantra jaap sought for obstacle resolution, legal relief, and protection.",
          highlights: [
            "Pitambara tradition at Nalkheda Siddhpeeth",
            "Yellow attire, turmeric & traditional offerings",
            "Primary anushthan for legal & life protection",
          ],
          mode: "Nalkheda Siddhpeeth & Online Sankalp",
          whatsappMsg:
            "Namaskar Acharya Ji, I would like info about Maa Baglamukhi havan & Mahavidya sadhana.",
        },
        {
          id: "maa-matangi",
          title: "Maa Matangi",
          subtitle: "Mahavidya 09 • Learning & Speech",
          icon: "graduation",
          description:
            "Sadhana dedicated to learning, education, eloquent speech, and knowledge.",
          highlights: [
            "Ideal for students, artists & speakers",
            "Sankalp for focus, memory & eloquence",
            "Shastric mantra jaap & havan vidhi",
          ],
          mode: "Nalkheda Siddhpeeth & Online Sankalp",
          whatsappMsg:
            "Namaskar Acharya Ji, I would like info about Maa Matangi sadhana.",
        },
        {
          id: "maa-kamala",
          title: "Maa Kamala",
          subtitle: "Mahavidya 10 • Prosperity & Grace",
          icon: "coins",
          description:
            "Special pujan sought for wealth, grace of Maa Lakshmi, and prosperity.",
          highlights: [
            "Mahalakshmi invocation & lotus offerings",
            "Sankalp for household & trade prosperity",
            "Vedic Shri Sukta & purnahuti",
          ],
          mode: "Nalkheda Siddhpeeth & Online Sankalp",
          whatsappMsg:
            "Namaskar Acharya Ji, I would like info about Maa Kamala pujan.",
        },
      ],
    },
    categories: {
      number: "05",
      heading: "Categories of Havan & Anushthan",
      items: [
        {
          number: "01",
          label: "General Vedic Havan",
          price: "₹2,100",
          herbsNote: "Pure ghee, samidha, sesame, barley & essentials",
        },
        {
          number: "02",
          label: "Special Havan",
          price: "₹4,551",
          herbsNote: "Yellow mustard, turmeric, guggul & herbs",
        },
        {
          number: "03",
          label: "Maha Vishesh Havan",
          price: "₹11,100",
          herbsNote: "Extended herbs, lotus seeds & special aahuti",
        },
        {
          number: "04",
          label: "Mantra Jaap Anushthan",
          price: "₹15,551",
          herbsNote: "Structured jaap, dashansh havan & full herbs",
        },
        {
          number: "05",
          label: "Maha Anushthan & Purnahuti",
          price: "As per Sankalp",
          herbsNote: "Full shastric vidhi, sacred woods & purnahuti",
        },
      ],
      herbsHeading: "Sacred Havan Herbs & Offerings",
      herbsSubtitle:
        "Pure, natural Vedic herbs and traditional samidha ingredients are used in every havan and anushthan as per shastric vidhi.",
      herbs: [
        "Turmeric Root (Haldi Gaanth)",
        "Yellow Mustard Seeds (Peeli Sarson)",
        "Camphor & Guggul Resin",
        "Pure Desi Cow Ghee",
        "Sacred Woods (Mango, Palash, Peepal)",
        "Cloves, Cardamom & Nutmeg",
        "Lotus Seeds (Kamal Gatta)",
        "Nagarmotha & Jatamansi",
        "Sesame, Barley & Sandalwood",
        "Honey & Dry Fruit Offerings",
        "Bilva Leaves & Agar-Tagar",
        "Ashwagandha & Shatavari",
        "Red Chilies (Mirchi Havan)",
        "Baglamukhi Siddh Yantra",
      ],
      herbsFootnote:
        "* Specific herbs and ritual materials are included based on the anushthan and devotee's sankalp.",
      closingNote:
        "Each puja and anushthan is performed in accordance with Vedic tradition, tailored to the devotee's sankalp and requirements.",
    },
    detailLabels: {
      highlightsTitle: "Ritual Process & Highlights",
      modeTitle: "Available Mode",
      ctaWhatsapp: "Inquire on WhatsApp",
      ctaCall: "Call Directly",
      selectHint: "Click any ritual pill to view its details below",
    },
    primaryCta: "Book Puja & Anushthan",
    whatsappLabel: "WhatsApp",
    generalWhatsappMsg:
      "Namaskar Acharya Ji, I would like information about Havan and Anushthan.",
  },
};
