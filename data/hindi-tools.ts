export type HindiToolWidgetType =
  | 'kb-compressor'
  | 'compress-pdf'
  | 'passport-photo'
  | 'id-card-merger'
  | 'unlock-pdf'
  | 'thumb-impression'
  | 'upsc-triple-sign'
  | 'photo-checker'
  | 'neet-finger-thumb';

export interface HindiToolFaq {
  q: string;
  a: string;
}

export interface HindiToolConfig {
  slug: string;
  englishPath: string;
  shortLabel: string;
  hindiTitle: string;
  hinglishSub: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  badge: string;
  trustText: string;
  intro: string;
  widgetType: HindiToolWidgetType;
  targetKb?: number;
  tipsHeading: string;
  tips: string[];
  steps: { title: string; desc: string }[];
  faqs: HindiToolFaq[];
  relatedSlugs: string[];
}

export const HINDI_TOOLS: HindiToolConfig[] = [
  {
    slug: 'compress-image-to-20kb',
    englishPath: '/tools/compress-image-to-20kb',
    shortLabel: '20 KB फोटो / सिग्नेचर',
    hindiTitle: 'फोटो या सिग्नेचर को 20KB में कैसे बदलें (Online Free)',
    hinglishSub: 'Photo / Signature ko 20KB me karein — SSC, UPSC, IBPS & Police Forms',
    metaTitle: 'फोटो 20KB कैसे बनाएं (Compress Image to 20KB in Hindi) | SizeSnap',
    metaDescription:
      'मोबाइल से फोटो और सिग्नेचर को बिना धुंधला हुए 20KB (JPG) में बदलें। SSC CGL, CHSL, GD, UPSC और Railway फॉर्म के लिए 100% फ्री व प्राइवेट टूल।',
    keywords: [
      'photo ko 20kb kaise banaye',
      'signature 20kb kaise kare hindi',
      'compress image to 20kb in hindi',
      '20kb photo size converter hindi',
      'ssc photo signature 20kb mobile se kaise banaye',
    ],
    badge: 'सबसे लोकप्रिय · 20 KB JPG',
    trustText: '100% ब्राउज़र में प्रोसेसिंग — सर्वर पर अपलोड नहीं',
    intro:
      'सरकारी फॉर्म (SSC, UPSC, IBPS, UP Police, Railway) में अक्सर सिग्नेचर 10KB–20KB और फोटो 20KB–50KB के बीच मांगा जाता है। मोबाइल कैमरे से खींची गई 3MB फोटो को बिना क्वालिटी खराब किए ठीक 19KB–20KB JPG में यहीं बदलें।',
    widgetType: 'kb-compressor',
    targetKb: 20,
    tipsHeading: '20KB फोटो और सिग्नेचर अपलोड करते समय ध्यान रखें',
    tips: [
      'सिग्नेचर सफेद सादे कागज़ पर काले या गहरे नीले पेन से करें ताकि 20KB में भी साफ़ दिखे।',
      'फ़ाइल फ़ॉर्मेट हमेशा .JPG / .JPEG रखें—PNG फाइल ज़्यादातर सरकारी पोर्टल रिजेक्ट कर देते हैं।',
      'यदि सिग्नेचर 10KB–20KB के बीच मांगा गया है, तो टारगेट 18KB या 19KB सेट करना सबसे सुरक्षित है।',
      'फोटो खींचते समय चेहरा साफ़ रोशनी में हो और बैकग्राउंड सादा सफेद या हल्का रखें।',
    ],
    steps: [
      { title: 'फोटो या सिग्नेचर चुनें', desc: 'गैलरी से अपनी पासपोर्ट फोटो या सिग्नेचर अपलोड करें (20KB पहले से सेट है)।' },
      { title: 'ऑटो कम्प्रेशन देखें', desc: 'टूल बिना धुंधला किए अतिरिक्त कैमरा डेटा हटाकर ठीक 19–20KB JPG बना देता है।' },
      { title: 'डाउनलोड व अपलोड करें', desc: 'Download दबाएं और सीधे SSC, UPSC या अन्य फॉर्म में अपलोड करें।' },
    ],
    faqs: [
      {
        q: 'मोबाइल से फोटो को 20KB कैसे करें?',
        a: 'ऊपर दिए गए बॉक्स में अपनी फोटो चुनें। SizeSnap पहले से 20KB टारगेट पर सेट है—यह सेकंडों में बिना ब्लर किए फोटो को 20KB से कम कर देता है, जिसे आप तुरंत डाउनलोड कर सकते हैं।',
      },
      {
        q: 'क्या 20KB करने पर मेरा सिग्नेचर या चेहरा धुंधला हो जाएगा?',
        a: 'नहीं। SizeSnap अनावश्यक EXIF डेटा हटाता है और स्मार्ट क्वालिटी स्केलिंग उपयोग करता है ताकि सिग्नेचर की स्याही और चेहरे के फीचर बिल्कुल साफ़ रहें।',
      },
      {
        q: 'क्या मेरी फोटो और आधार डॉक्यूमेंट सुरक्षित हैं?',
        a: 'हाँ, 100% सुरक्षित। पूरी प्रोसेसिंग आपके फ़ोन या कंप्यूटर के ब्राउज़र में ही होती है—कोई भी फ़ाइल किसी सर्वर पर अपलोड नहीं होती।',
      },
    ],
    relatedSlugs: ['compress-image-to-15kb', 'compress-image-to-50kb', 'reduce-image-size-in-kb', 'passport-photo-maker'],
  },
  {
    slug: 'compress-image-to-50kb',
    englishPath: '/tools/compress-image-to-50kb',
    shortLabel: '50 KB पासपोर्ट फोटो',
    hindiTitle: 'पासपोर्ट फोटो का साइज 50KB कैसे करें (Online JPG)',
    hinglishSub: 'Photo ko 50KB se kam karein — SSC, Agniveer, Police & College Forms',
    metaTitle: 'फोटो को 50KB कैसे करें (Compress Image to 50KB in Hindi) | SizeSnap',
    metaDescription:
      'पासपोर्ट साइज फोटो को 50KB (20KB से 50KB) में बिना धुंधला किए कम करें। SSC, Agniveer, UP Police, Scholarship और PAN कार्ड फॉर्म के लिए मुफ्त हिंदी टूल।',
    keywords: [
      'photo ko 50kb kaise kare',
      '50kb photo size hindi',
      'compress image to 50kb in hindi',
      'ssc 20kb to 50kb photo kaise banaye',
      'photo size 50kb se kam kaise kare',
    ],
    badge: 'पासपोर्ट फोटो · 50 KB',
    trustText: 'बिना क्वालिटी लॉस · SSC / Agniveer / Police तैयार',
    intro:
      'SSC CGL, CHSL, GD, Agniveer और अधिकतर राज्य पुलिस भर्तियों में पासपोर्ट फोटो 20KB से 50KB के भीतर मांगी जाती है। यहाँ अपनी फोटो अपलोड करें और कुछ ही सेकंड में साफ़ 45–50KB JPG डाउनलोड करें।',
    widgetType: 'kb-compressor',
    targetKb: 50,
    tipsHeading: '20KB–50KB पासपोर्ट फोटो अपलोड गाइड',
    tips: [
      'SSC पोर्टल के लिए फोटो की अधिकतम सीमा 50KB है, इसलिए 40KB–48KB टारगेट सबसे बढ़िया रहता है।',
      'फोटो पर चश्मा (धूप का) या टोपी न हो और दोनों कान स्पष्ट दिखाई देने चाहिए।',
      'यदि पोर्टल पर फोटो के साथ नाम और तारीख (DOP) अनिवार्य है, तो हमारा Name & Date टूल इस्तेमाल करें।',
    ],
    steps: [
      { title: 'अपनी फोटो अपलोड करें', desc: 'गैलरी से सीधी पासपोर्ट फोटो चुनें।' },
      { title: '50KB टारगेट चुनें', desc: '50KB पहले से सेट है; चाहें तो 40KB या 45KB भी डाल सकते हैं।' },
      { title: 'तुरंत सेव करें', desc: 'साइज चेक करके Download पर क्लिक करें।' },
    ],
    faqs: [
      {
        q: 'SSC के लिए फोटो 20KB से 50KB के बीच कैसे बनाएं?',
        a: 'टूल में 45KB या 50KB टारगेट रखें और फोटो अपलोड करें। आउटपुट हमेशा 20KB से ऊपर और 50KB से नीचे क्रिस्प JPG बनेगा।',
      },
      {
        q: 'क्या इससे PAN Card के लिए भी फोटो कम हो जाएगी?',
        a: 'हाँ, PAN (NSDL/UTIITSL) के लिए 50KB या 30KB टारगेट सेट करके तुरंत फोटो तैयार की जा सकती है।',
      },
    ],
    relatedSlugs: ['compress-image-to-20kb', 'add-name-and-date-on-photo', 'passport-photo-maker', 'photo-compliance-checker'],
  },
  {
    slug: 'reduce-image-size-in-kb',
    englishPath: '/tools/reduce-image-size-in-kb',
    shortLabel: 'मनचाहा KB सेट करें',
    hindiTitle: 'फोटो का साइज KB में कम कैसे करें (10KB, 20KB, 50KB, 100KB)',
    hinglishSub: 'Custom Exact KB Photo Size Reducer — Apni Marzi ka KB Likhein',
    metaTitle: 'फोटो का साइज KB में कम करें (Reduce Image Size in KB Hindi) | SizeSnap',
    metaDescription:
      'किसी भी फोटो, मार्कशीट या सिग्नेचर का साइज अपनी मर्जी के KB (10KB, 15KB, 30KB, 70KB, 100KB) में कम करें। 100% फ्री, नो वॉटरमार्क।',
    keywords: [
      'photo ka size kb me kaise kam kare',
      'image size kb me kaise badle',
      'mb ko kb me kaise badle',
      'photo size reducer in kb hindi',
      'exact kb photo compressor',
    ],
    badge: 'कस्टम KB · 5KB से 500KB',
    trustText: 'किसी भी पोर्टल के लिए सटीक KB आउटपुट',
    intro:
      'चाहे Railway RRB के लिए 30KB–70KB चाहिए, CUET/NEET के लिए 10KB–200KB, या किसी डॉक्यूमेंट फोटो को 100KB के नीचे लाना हो—बॉक्स में अपना ठीक KB नंबर लिखें और MB वाली फोटो को तुरंत KB में बदलें।',
    widgetType: 'kb-compressor',
    targetKb: 50,
    tipsHeading: 'सही KB चुनने के आसान टिप्स',
    tips: [
      'पासपोर्ट फोटो: 20KB से 50KB | सिग्नेचर: 10KB से 20KB।',
      'जाति, निवास, आय प्रमाण पत्र या मार्कशीट की फोटो: 80KB से 150KB।',
      'यदि बहुत कम KB (जैसे 15KB) पर फोटो बड़ी दिखे तो Allow Dimension Scale ऑन रखें।',
    ],
    steps: [
      { title: 'फ़ाइल चुनें', desc: 'कोई भी JPG, PNG या WebP फोटो अपलोड करें।' },
      { title: 'टारगेट KB भरें', desc: 'बॉक्स में 15, 30, 70 या अपनी जरूरत के अनुसार KB लिखें।' },
      { title: 'JPG डाउनलोड करें', desc: 'नया साइज और क्वालिटी देखकर एक क्लिक में सेव करें।' },
    ],
    faqs: [
      {
        q: 'MB की फोटो को KB में कैसे बदलें?',
        a: 'बस अपनी 2MB–5MB की फोटो अपलोड करें और Target KB बॉक्स में वांछित साइज (जैसे 50) डालें। टूल कुछ ही मिलीसेकंड में उसे सटीक KB में बदल देगा।',
      },
      {
        q: 'क्या इस पर कोई लिमिट या वॉटरमार्क है?',
        a: 'बिल्कुल नहीं। आप साइबर कैफे की तरह रोज़ाना सैकड़ों फोटो बिना किसी लॉगिन या वॉटरमार्क के कम्प्रैस कर सकते हैं।',
      },
    ],
    relatedSlugs: ['compress-image-to-20kb', 'compress-image-to-100kb', 'compress-pdf-140kb', 'photo-compliance-checker'],
  },
  {
    slug: 'compress-image-to-15kb',
    englishPath: '/tools/compress-image-to-15kb',
    shortLabel: '15 KB सिग्नेचर / फोटो',
    hindiTitle: 'फोटो या सिग्नेचर को 15KB में कैसे बनाएं (15KB Resizer)',
    hinglishSub: 'Photo / Signature ko 15KB kaise banaye — UP Police, SSC & Scholarship',
    metaTitle: 'फोटो 15KB कैसे बनाएं (15KB Photo & Signature Size Hindi) | SizeSnap',
    metaDescription:
      'सिग्नेचर और छोटे पोर्टल फोटो को ठीक 15KB JPG में बदलें। UP Police, SSC और छात्रवृत्ति (Scholarship) पोर्टल के लिए तेज़ व सुरक्षित टूल।',
    keywords: [
      'photo ko 15kb kaise banaye',
      'signature 15kb me kaise kare',
      '15kb photo size converter hindi',
      'resize image to 15kb in hindi',
    ],
    badge: 'सिग्नेचर स्पेशल · 15 KB',
    trustText: '10KB–20KB पोर्टल नियम के बिल्कुल बीच में',
    intro:
      'ज्यादातर परीक्षा पोर्टल्स पर हस्ताक्षर (Signature) का साइज 10KB से 20KB के बीच मांगा जाता है। 15KB पर फाइल न तो न्यूनतम 10KB से कम पड़ती है और न ही 20KB से ऊपर जाती है—यानी 100% सेफ़ ज़ोन!',
    widgetType: 'kb-compressor',
    targetKb: 15,
    tipsHeading: '15KB सिग्नेचर साफ़ रखने के नियम',
    tips: [
      'सिग्नेचर करने के बाद केवल हस्ताक्षर के आसपास का फालतू सफेद हिस्सा क्रॉप करके अपलोड करें।',
      'फ्लैश जलाकर फोटो न खींचें, दिन की रोशनी में ऊपर से सीधी फोटो लें।',
    ],
    steps: [
      { title: 'सिग्नेचर अपलोड करें', desc: 'सादे सफेद कागज़ पर किए हस्ताक्षर की फोटो चुनें।' },
      { title: '15KB आउटपुट पाएं', desc: 'डिफ़ॉल्ट 15KB टारगेट अपने आप सुरक्षित JPG साइज तैयार करेगा।' },
      { title: 'पोर्टल पर लगाएं', desc: 'डाउनलोड करके सीधे आवेदन में अपलोड करें।' },
    ],
    faqs: [
      {
        q: 'सिग्नेचर के लिए 15KB क्यों बेस्ट माना जाता है?',
        a: 'क्योंकि अधिकतर फॉर्म 10KB से 20KB की सीमा रखते हैं। 15KB ठीक बीच में होने से कम या ज़्यादा साइज वाला एरर नहीं आता।',
      },
    ],
    relatedSlugs: ['compress-image-to-20kb', 'upsc-triple-signature-maker', 'thumb-impression-resizer', 'reduce-image-size-in-kb'],
  },
  {
    slug: 'compress-image-to-100kb',
    englishPath: '/tools/compress-image-to-100kb',
    shortLabel: '100 KB फोटो / डॉक्यूमेंट',
    hindiTitle: 'फोटो या डॉक्यूमेंट को 100KB से कम कैसे करें',
    hinglishSub: 'Marksheet, Certificate ya Photo ko 100KB me convert karein',
    metaTitle: 'फोटो और डॉक्यूमेंट को 100KB कैसे करें (Hindi) | SizeSnap',
    metaDescription:
      'जाति प्रमाण पत्र, निवास, आधार फोटो या NEET/CUET फोटो को बिना अक्षर धुंधले हुए 100KB से कम JPG में बदलें।',
    keywords: [
      'photo ko 100kb kaise banaye',
      'document 100kb kaise kare',
      'compress image to 100kb hindi',
      '100kb photo converter in hindi',
    ],
    badge: 'डॉक्यूमेंट · 100 KB JPG',
    trustText: 'पढ़ने योग्य स्पष्ट टेक्स्ट · बिना सर्वर अपलोड',
    intro:
      'CUET, IBPS, स्कॉलरशिप और राज्य सरकार के कई पोर्टल पर दस्तावेज़ (जाति, आय, निवास, फोटो) 100KB या उससे कम के मांगे जाते हैं। यहाँ उच्च पठनीयता (readability) के साथ 100KB से कम JPG तैयार करें।',
    widgetType: 'kb-compressor',
    targetKb: 100,
    tipsHeading: 'डॉक्यूमेंट 100KB करते समय ध्यान दें',
    tips: [
      'मार्कशीट या सर्टिफिकेट को सीधा क्रॉप करके कम्प्रैस करने पर 100KB में भी छोटे अक्षर साफ़ दिखते हैं।',
      'अगर पोर्टल PDF मांगता है, तो हमारा 100KB PDF Compressor टूल इस्तेमाल करें।',
    ],
    steps: [
      { title: 'डॉक्यूमेंट फोटो चुनें', desc: 'मार्कशीट, आधार या फोटो अपलोड करें।' },
      { title: '100KB पर कम्प्रैस करें', desc: 'साइज ~90–99KB JPG के भीतर सेट हो जाएगा।' },
      { title: 'डाउनलोड करें', desc: 'अक्षर ज़ूम करके चेक करें और सेव करें।' },
    ],
    faqs: [
      {
        q: 'क्या 100KB में मार्कशीट के नंबर साफ़ दिखेंगे?',
        a: 'हाँ, 100KB JPG में एक पेज का सर्टिफिकेट या मार्कशीट आसानी से स्पष्ट पठनीय रहता है—बस पहले फालतू टेबल/बैकग्राउंड क्रॉप कर लें।',
      },
    ],
    relatedSlugs: ['compress-pdf-100kb', 'compress-pdf-140kb', 'id-card-front-back-merger', 'compress-image-to-50kb'],
  },
  {
    slug: 'compress-pdf-140kb',
    englishPath: '/tools/compress-pdf-140kb',
    shortLabel: '140 KB PDF कम्प्रैस',
    hindiTitle: 'PDF का साइज 140KB या उससे कम कैसे करें (Govt Portals)',
    hinglishSub: 'Compress PDF under 140KB in Hindi — Scholarship, PF, E-District & Exam Forms',
    metaTitle: 'PDF को 140KB कैसे बनाएं (Compress PDF to 140KB in Hindi) | SizeSnap',
    metaDescription:
      'बड़े PDF का साइज बिना अक्षर धुंधले किए 140KB या उससे कम करें। SSC, UPSC, PF, छात्रवृत्ति (Scholarship) और E-District पोर्टल के लिए मुफ्त ऑनलाइन टूल।',
    keywords: [
      'pdf ko 140kb kaise banaye',
      'pdf size kam kaise kare hindi',
      'compress pdf to 140kb hindi',
      '140kb pdf converter online free',
    ],
    badge: 'PDF स्पेशल · 140 KB',
    trustText: '100% प्राइवेट PDF प्रोसेसिंग · आधार/मार्कशीट सुरक्षित',
    intro:
      'स्कॉलरशिप, राज्य पोर्टल, EPFO और कई सरकारी आवेदनों में PDF अपलोड की अधिकतम सीमा 100KB–140KB होती है। हमारा ब्राउज़र PDF इंजन मल्टी-लेवल कम्प्रेशन चलाकर आपके डॉक्यूमेंट को ठीक 140KB के भीतर लाता है।',
    widgetType: 'compress-pdf',
    targetKb: 140,
    tipsHeading: '140KB PDF बनाते समय जरूरी बातें',
    tips: [
      'PDF में केवल जरूरी पेज ही रखें; अनावश्यक खाली पेज पहले हटा दें।',
      'पासवर्ड लॉक वाला आधार/बैंक PDF पहले "Unlock PDF" टूल से अनलॉक करें, फिर कम्प्रैस करें।',
    ],
    steps: [
      { title: 'PDF फ़ाइल चुनें', desc: 'अपनी मार्कशीट, जाति/निवास या आवेदन PDF चुनें।' },
      { title: '140KB पर Compress दबाएं', desc: 'टूल स्वतः रेज़ोल्यूशन और क्वालिटी संतुलित करके साइज घटाएगा।' },
      { title: 'प्रीव्यू देखकर सेव करें', desc: 'अंतिम KB साइज देखकर तुरंत डाउनलोड करें।' },
    ],
    faqs: [
      {
        q: 'क्या पासवर्ड वाली PDF को सीधे 140KB किया जा सकता है?',
        a: 'नहीं, सुरक्षा कारणों से पासवर्ड प्रोटेक्टेड PDF को पहले हमारे Unlock PDF टूल से खोलना होगा, उसके बाद 140KB में कम्प्रैस करें।',
      },
      {
        q: 'क्या PDF के पेज धुंधले हो जाएंगे?',
        a: '1 से 3 पेज के दस्तावेज़ 140KB में आराम से पढ़ने योग्य रहते हैं।',
      },
    ],
    relatedSlugs: ['compress-pdf-100kb', 'unlock-pdf', 'id-card-front-back-merger', 'compress-image-to-100kb'],
  },
  {
    slug: 'compress-pdf-100kb',
    englishPath: '/tools/compress-pdf-100kb',
    shortLabel: '100 KB PDF कम्प्रैस',
    hindiTitle: 'PDF को 100KB से कम कैसे करें (100KB PDF Compressor)',
    hinglishSub: 'NSP Scholarship, DigiLocker & College Portal PDF Size Reducer',
    metaTitle: 'PDF को 100KB में कैसे बदलें (Compress PDF to 100KB Hindi) | SizeSnap',
    metaDescription:
      'स्कॉलरशिप (NSP), कॉलेज एडमिशन और सरकारी फॉर्म के लिए PDF का साइज 100KB से कम करें। 100% फ्री व प्राइवेट ब्राउज़र टूल।',
    keywords: [
      'pdf ko 100kb kaise kare',
      '100kb pdf converter hindi',
      'scholarship pdf 100kb kaise banaye',
      'compress pdf under 100kb hindi',
    ],
    badge: 'स्कॉलरशिप / फॉर्म · 100 KB PDF',
    trustText: 'नो अपलोड · तेज़ इन-ब्राउज़र PDF कम्प्रेशन',
    intro:
      'NSP स्कॉलरशिप, राज्य छात्रवृत्ति और कई कॉलेज काउंसलिंग पोर्टल पर बोनाफाइड, आय प्रमाण पत्र या 1-पेज मार्कशीट PDF की सीमा 100KB होती है। यहाँ तुरंत सटीक 100KB PDF तैयार करें।',
    widgetType: 'compress-pdf',
    targetKb: 100,
    tipsHeading: '100KB PDF क्वालिटी टिप्स',
    tips: [
      'सर्वश्रेष्ठ स्पष्टता के लिए एक PDF में 1 या 2 स्कैन किए गए पेज ही रखें।',
      'मोबाइल से खींची रंगीन डॉक्यूमेंट फोटो की रोशनी अच्छी हो तो 100KB में भी साफ़ पढ़ी जाती है।',
    ],
    steps: [
      { title: 'PDF अपलोड करें', desc: '100KB टारगेट अपने आप चुना हुआ है।' },
      { title: 'Compress PDF क्लिक करें', desc: 'ब्राउज़र में ही कुछ सेकंड में नया PDF तैयार हो जाएगा।' },
      { title: 'डाउनलोड करें', desc: 'फ़ाइल का साइज 100KB से कम होने पर सेव करें।' },
    ],
    faqs: [
      {
        q: 'NSP Scholarship में 100KB से कम PDF कैसे अपलोड करें?',
        a: 'अपने दस्तावेज़ का PDF ऊपर अपलोड करके Compress PDF पर क्लिक करें। डाउनलोड की गई फाइल 100KB के अंदर होगी जिसे आप सीधे अपलोड कर सकते हैं।',
      },
    ],
    relatedSlugs: ['compress-pdf-140kb', 'unlock-pdf', 'compress-image-to-100kb', 'id-card-front-back-merger'],
  },
  {
    slug: 'passport-photo-maker',
    englishPath: '/tools/passport-photo-maker',
    shortLabel: 'पासपोर्ट फोटो मेकर',
    hindiTitle: 'ऑनलाइन पासपोर्ट साइज फोटो कैसे बनाएं (3.5×4.5 cm + A4 शीट)',
    hinglishSub: '3.5×4.5 cm Passport Photo + Printable A4 Sheet Maker (20–50KB)',
    metaTitle: 'पासपोर्ट साइज फोटो ऑनलाइन कैसे बनाएं (Passport Photo Maker Hindi) | SizeSnap',
    metaDescription:
      'घर बैठे मोबाइल से ठीक 3.5×4.5 cm (20KB–50KB) की पासपोर्ट फोटो और प्रिंट करने के लिए A4 फोटो शीट बनाएं। SSC, UPSC, वीज़ा और सरकारी फॉर्म के लिए बेस्ट।',
    keywords: [
      'passport size photo kaise banaye hindi',
      'online passport photo maker hindi',
      '3.5x4.5 cm passport photo maker',
      'a4 passport photo sheet kaise banaye',
    ],
    badge: '3.5×4.5 cm + A4 प्रिंट शीट',
    trustText: 'सिंगल 20–50KB फोटो + मल्टी-कॉपी A4 प्रिंट शीट',
    intro:
      'अब स्टूडियो जाने की जरूरत नहीं—अपने स्मार्टफोन से सादे बैकग्राउंड पर खींची गई फोटो को ठीक 3.5×4.5 cm, PAN साइज (2.5×3.5 cm), या प्रिंटर से निकालने के लिए 6/12/30 कॉपी वाली A4 शीट में बदलें।',
    widgetType: 'passport-photo',
    tipsHeading: 'बढ़िया पासपोर्ट फोटो बनाने के टिप्स',
    tips: [
      'सिर के ऊपर थोड़ा खाली स्थान छोड़ें और दोनों कंधे बराबर क्रॉप बॉक्स में रखें।',
      'यदि प्रिंट निकालना है तो डाउनलोड सेक्शन में A4 Printable Sheet विकल्प चुनें।',
    ],
    steps: [
      { title: 'फोटो चुनें व क्रॉप करें', desc: '3.5×4.5 cm (SSC/Indian Passport) या मनचाहा प्रीसेट चुनकर ज़ूम एडजस्ट करें।' },
      { title: 'जरूरत हो तो Name/Date जोड़ें', desc: 'नीचे फॉर्म के अनुसार नाम व तारीख की पट्टी जोड़ सकते हैं।' },
      { title: 'JPG या A4 Sheet डाउनलोड करें', desc: 'पोर्टल अपलोड के लिए सिंगल JPG या प्रिंट के लिए A4 शीट सेव करें।' },
    ],
    faqs: [
      {
        q: 'क्या इससे साइबर कैफे जैसी A4 शीट प्रिंट के लिए बन सकती है?',
        a: 'हाँ! सिंगल पासपोर्ट फोटो बनाने के साथ-साथ आप 1 क्लिक में प्रिंट करने लायक A4 फोटो शीट भी बना सकते हैं।',
      },
    ],
    relatedSlugs: ['add-name-and-date-on-photo', 'compress-image-to-50kb', 'photo-compliance-checker', 'id-card-front-back-merger'],
  },
  {
    slug: 'add-name-and-date-on-photo',
    englishPath: '/tools/add-name-and-date-on-photo',
    shortLabel: 'फोटो पर नाम व तारीख',
    hindiTitle: 'फोटो पर नाम और तारीख (DOP) कैसे लिखें — SSC / Exam Photo',
    hinglishSub: 'Photo par Name aur Date of Photo (DOP) kaise dalein — 20KB–50KB',
    metaTitle: 'फोटो पर नाम और तारीख (DOP) कैसे लिखें (Hindi) | SizeSnap',
    metaDescription:
      'SSC, राज्य पुलिस, डिफेंस और सरकारी फॉर्म के लिए पासपोर्ट फोटो पर साफ सफेद पट्टी के साथ नाम और फोटो खींचने की तारीख (DOP) लिखें।',
    keywords: [
      'photo par name aur date kaise likhe',
      'photo par naam aur date kaise dale',
      'ssc photo date of photo maker hindi',
      'dop photo maker online free',
    ],
    badge: 'DOP + नाम पट्टी · SSC / Police',
    trustText: 'साफ़ सफेद पट्टी + 20–50KB एक्सपोर्ट',
    intro:
      'कई भर्ती बोर्ड फोटो के नीचे उम्मीदवार का नाम और फोटो खींचे जाने की तारीख (Date of Photo — DOP) लिखने को कहते हैं। यहाँ साफ सफेद पट्टी पर नाम व तारीख लगाकर सीधे 20–50KB में फोटो डाउनलोड करें।',
    widgetType: 'passport-photo',
    tipsHeading: 'DOP फोटो नियम ध्यान में रखें',
    tips: [
      'DOP तारीख फॉर्म नोटिफिकेशन के अनुसार पिछले 3 महीने के भीतर की होनी चाहिए।',
      'नाम और तारीख सफेद पट्टी पर साफ काले अक्षरों में रखें ताकि वेरिफिकेशन में कोई दिक्कत न हो।',
    ],
    steps: [
      { title: 'फोटो अपलोड करें', desc: 'अपनी सीधी पासपोर्ट फोटो चुनें।' },
      { title: 'Name & Date बॉक्स भरें', desc: 'नीचे दिए नाम और Date of Photo विकल्प को ऑन करके टेक्स्ट लिखें।' },
      { title: '20–50KB में सेव करें', desc: 'तुरंत डाउनलोड करके फॉर्म में अपलोड करें।' },
    ],
    faqs: [
      {
        q: 'फोटो पर Date of Photo (DOP) किस फॉर्मेट में लिखनी चाहिए?',
        a: 'DD-MM-YYYY या DD/MM/YYYY फॉर्मेट सबसे ज्यादा मान्य और स्पष्ट माना जाता है।',
      },
    ],
    relatedSlugs: ['passport-photo-maker', 'compress-image-to-50kb', 'photo-compliance-checker', 'upsc-triple-signature-maker'],
  },
  {
    slug: 'id-card-front-back-merger',
    englishPath: '/tools/id-card-front-back-merger',
    shortLabel: 'आधार फ्रंट-बैक एक पेज',
    hindiTitle: 'आधार, पैन या वोटर ID का फ्रंट और बैक एक पेज पर कैसे जोड़ें',
    hinglishSub: 'Aadhaar / PAN / Voter ID Front & Back Merger + A4 Print Sheet',
    metaTitle: 'आधार कार्ड फ्रंट बैक एक पेज पर कैसे जोड़ें (A4 Print & PDF) | SizeSnap',
    metaDescription:
      'आधार कार्ड, PAN, वोटर ID या आयुष्मान कार्ड की आगे और पीछे दोनों साइड एक पेज पर जोड़ें। A4 प्रिंट शीट (1 से 4 कॉपी) या 100KB PDF के रूप में तुरंत डाउनलोड करें।',
    keywords: [
      'aadhar card front and back ek page par kaise kare',
      'aadhaar card both side print a4',
      'id card front back merger hindi',
      'aadhar card pdf 100kb merge',
    ],
    badge: 'साइबर कैफे फेवरेट · 300 DPI',
    trustText: 'CR80 स्मार्ट कार्ड साइज · A4 पर 1 से 4 कॉपी',
    intro:
      'आधार, पैन, वोटर या आयुष्मान कार्ड के आगे और पीछे की अलग-अलग फोटो को एक ही साफ पेज पर जोड़ें—चाहे 100KB PDF पोर्टल पर अपलोड करना हो या साइबर कैफे में ठीक स्मार्ट कार्ड (85.6×54mm) साइज में A4 प्रिंट निकालना हो।',
    widgetType: 'id-card-merger',
    tipsHeading: 'आधार / ID प्रिंट व मर्ज टिप्स',
    tips: [
      'यदि डॉक्यूमेंट पोर्टल पर अपलोड करना है तो Output: PDF और 100KB–200KB टारगेट चुनें।',
      'प्रिंट के लिए A4 Print Sheet मोड चुनें जिससे कटिंग बॉर्डर एकदम सटीक स्मार्ट कार्ड साइज में आए।',
    ],
    steps: [
      { title: 'आगे (Front) और पीछे (Back) चुनें', desc: 'दोनों साइड की साफ़ फोटो अपलोड और रोटेट करें।' },
      { title: 'लेआउट व कॉपी चुनें', desc: 'A4 प्रिंट (1–4 कॉपी) या पोर्टल अपलोड (Compact PDF/JPG) चुनें।' },
      { title: 'डाउनलोड या प्रिंट करें', desc: 'फाइल सीधे आपके डिवाइस में बन जाएगी—आधार डेटा पूरी तरह निजी रहता है।' },
    ],
    faqs: [
      {
        q: 'क्या मेरा आधार कार्ड डेटा सुरक्षित है?',
        a: '100% हाँ। दोनों इमेज को जोड़ने और PDF बनाने का पूरा काम सिर्फ आपके अपने ब्राउज़र में होता है; कोई फाइल बाहर नहीं भेजी जाती।',
      },
    ],
    relatedSlugs: ['unlock-pdf', 'compress-pdf-140kb', 'compress-pdf-100kb', 'passport-photo-maker'],
  },
  {
    slug: 'unlock-pdf',
    englishPath: '/tools/unlock-pdf',
    shortLabel: 'PDF लॉक हटाएं',
    hindiTitle: 'आधार या बैंक स्टेटमेंट PDF का पासवर्ड हमेशा के लिए कैसे हटाएं',
    hinglishSub: 'e-Aadhaar, e-PAN & Bank Statement PDF Password Remover (No Upload)',
    metaTitle: 'आधार व बैंक PDF का पासवर्ड कैसे हटाएं (Unlock PDF Hindi) | SizeSnap',
    metaDescription:
      'ई-आधार (e-Aadhaar), e-PAN और बैंक स्टेटमेंट PDF का पासवर्ड 1 क्लिक में हमेशा के लिए हटाएं ताकि हर बार पासवर्ड न डालना पड़े। 100% इन-ब्राउज़र सुरक्षा।',
    keywords: [
      'aadhar pdf ka password kaise hataye',
      'pdf unlock kaise kare hindi',
      'bank statement pdf password remove hindi',
      'e aadhar password remover online',
    ],
    badge: 'ई-आधार / बैंक PDF अनलॉक',
    trustText: 'पासवर्ड केवल आपके ब्राउज़र में — 0 सर्वर अपलोड',
    intro:
      'ई-आधार (नाम के पहले 4 अक्षर + जन्म वर्ष), e-PAN या बैंक स्टेटमेंट PDF हर बार खोलते समय पासवर्ड मांगते हैं—और सरकारी पोर्टल लॉक की हुई PDF स्वीकार नहीं करते। यहाँ अपना पासवर्ड डालकर हमेशा के लिए अनलॉक्ड PDF सेव करें।',
    widgetType: 'unlock-pdf',
    tipsHeading: 'आधार PDF पासवर्ड फॉर्मेट याद रखें',
    tips: [
      'ई-आधार का पासवर्ड आपके नाम के पहले 4 अक्षर (CAPITAL में) + जन्म का साल (जैसे RAME1998) होता है।',
      'अनलॉक करने के बाद यदि साइज बड़ा लगे तो इसे 100KB या 140KB PDF टूल से छोटा कर लें।',
    ],
    steps: [
      { title: 'लॉक की हुई PDF चुनें', desc: 'अपना ई-आधार या बैंक स्टेटमेंट अपलोड करें।' },
      { title: 'मौजूदा पासवर्ड भरें', desc: 'PDF खोलने वाला पासवर्ड डालकर Unlock दबाएं।' },
      { title: 'बिना पासवर्ड वाली PDF सेव करें', desc: 'अब यह फाइल हर जगह बिना पासवर्ड खुलेगी और पोर्टल पर अपलोड होगी।' },
    ],
    faqs: [
      {
        q: 'क्या मेरा बैंक स्टेटमेंट या आधार पासवर्ड सुरक्षित रहता है?',
        a: 'जी हाँ। पासवर्ड और PDF पूरी तरह आपके डिवाइस की मेमोरी में प्रोसेस होते हैं—इंटरनेट पर कोई डेटा नहीं भेजा जाता।',
      },
    ],
    relatedSlugs: ['compress-pdf-140kb', 'compress-pdf-100kb', 'id-card-front-back-merger', 'reduce-image-size-in-kb'],
  },
  {
    slug: 'thumb-impression-resizer',
    englishPath: '/tools/thumb-impression-resizer',
    shortLabel: 'अंगूठे का निशान (Thumb)',
    hindiTitle: 'बाएं अंगूठे का निशान (LTI) 240×240 px (20–50KB) में रिसाइज करें',
    hinglishSub: 'Left Thumb Impression Resizer — IBPS, SBI, Railway RRB & Police',
    metaTitle: 'अंगूठे का निशान रिसाइज करें (Thumb Impression Resizer Hindi) | SizeSnap',
    metaDescription:
      'IBPS, SBI बैंक, रेलवे RRB और सरकारी फॉर्म के लिए बाएं अंगूठे के निशान (Left Thumb Impression) को 240×240 px और 20KB–50KB JPG में तैयार करें।',
    keywords: [
      'thumb impression resize kaise kare',
      'left thumb impression 240x240',
      'ibps thumb impression resizer hindi',
      'thumb impression 20kb to 50kb',
    ],
    badge: 'IBPS · SBI · Railway RRB',
    trustText: 'ऑटो पेपर व्हाइटनिंग + 240×240 px प्रीसेट',
    intro:
      'IBPS, SBI और Railway परीक्षाओं में बाएं अंगूठे का निशान (Left Thumb Impression) 240×240 पिक्सल और 20KB–50KB (RRB में 30KB–49KB) में अनिवार्य होता है। टूल कागज की परछाई हटाकर नीली/काली स्याही साफ़ करता है।',
    widgetType: 'thumb-impression',
    tipsHeading: 'थंब इम्प्रेशन स्कैन करने के नियम',
    tips: [
      'सादे सफेद कागज़ पर स्टैंप पैड से हल्का दबाव डालकर निशान लगाएं ताकि धारियां आपस में न मिलें।',
      'Enhance Ink विकल्प ऑन रखने से पीली रोशनी हटकर साफ़ सफेद बैकग्राउंड आता है।',
    ],
    steps: [
      { title: 'अपनी परीक्षा चुनें', desc: 'IBPS/SBI, Railway RRB या State PSC प्रीसेट सिलेक्ट करें।' },
      { title: 'थंब इम्प्रेशन अपलोड करें', desc: 'अंगूठे के निशान की सीधी फोटो चुनें।' },
      { title: '20–50KB JPG डाउनलोड करें', desc: 'प्रीव्यू जांचकर एक क्लिक में सेव करें।' },
    ],
    faqs: [
      {
        q: 'IBPS के लिए थंब इम्प्रेशन का सही साइज क्या है?',
        a: 'IBPS और SBI अधिकतर 240×240 पिक्सल (3×3 cm, 200 DPI) और 20KB से 50KB के बीच JPG मांगते हैं—यह टूल में पहले से सेट है।',
      },
    ],
    relatedSlugs: ['neet-finger-thumb-impression-maker', 'compress-image-to-20kb', 'compress-image-to-50kb', 'photo-compliance-checker'],
  },
  {
    slug: 'upsc-triple-signature-maker',
    englishPath: '/tools/upsc-triple-signature-maker',
    shortLabel: 'UPSC ट्रिपल सिग्नेचर',
    hindiTitle: 'UPSC ट्रिपल सिग्नेचर (3 बार सिग्नेचर) ऑनलाइन बनाएं — 20KB–100KB',
    hinglishSub: 'UPSC OTR Triple Signature Maker — 3 Stacked Signs (350–500 px JPG)',
    metaTitle: 'UPSC ट्रिपल सिग्नेचर ऑनलाइन बनाएं (UPSC Triple Signature Hindi) | SizeSnap',
    metaDescription:
      'UPSC OTR और CSE फॉर्म के लिए सफेद बैकग्राउंड पर ऊपर से नीचे 3 बार सिग्नेचर वाली इमेज (350–500 px, 20–100 KB JPG) तुरंत बनाएं।',
    keywords: [
      'upsc triple signature kaise banaye',
      'upsc 3 signature format hindi',
      'upsc otr triple signature maker',
      'upsc triple signature 20kb to 100kb',
    ],
    badge: 'UPSC OTR 2026 नियम',
    trustText: '3 वर्टिकल सिग्नेचर · 450×450 px · 20–100 KB',
    intro:
      'UPSC OTR में अब एक ही इमेज में ऊपर से नीचे 3 बार हस्ताक्षर (Triple Signature) अनिवार्य हैं। अपनी 3 या 1 साफ़ हस्ताक्षर फोटो अपलोड करें—SizeSnap कागज़ को चमकदार सफेद बनाकर ठीक 20KB–100KB के भीतर सही UPSC फाइल तैयार करता है।',
    widgetType: 'upsc-triple-sign',
    tipsHeading: 'UPSC ट्रिपल सिग्नेचर नियम (2026)',
    tips: [
      'सादे बिना लाइन वाले सफेद A4 कागज़ पर केवल काले पेन (Black Ball/Gel Pen) से 3 बार हस्ताक्षर करें।',
      'सबसे सुरक्षित तरीका है "Upload 3 Separate Signs" या तीन साफ़ साइन क्रॉप करके जोड़ना।',
      'पिक्सल साइज 350px से 500px और फ़ाइल साइज 20KB से 100KB के बीच .JPG होना जरूरी है।',
    ],
    steps: [
      { title: 'अपलोड या ड्रॉ मोड चुनें', desc: '1 साइन को 3 बार स्टैक करें, 3 अलग फोटो जोड़ें, या स्क्रीन पर साइन बनाएं।' },
      { title: '450×450 px व व्हाइट पेपर ऑन रखें', desc: 'डिफ़ॉल्ट UPSC साइज 55KB पर सेट है।' },
      { title: 'डाउनलोड करके OTR में अपलोड करें', desc: 'प्रीव्यू में तीनों सिग्नेचर साफ़ दिखने पर सेव करें।' },
    ],
    faqs: [
      {
        q: 'क्या UPSC ट्रिपल सिग्नेचर काले पेन से ही करना जरूरी है?',
        a: 'हाँ, UPSC नोटिफिकेशन में सफेद कागज पर काले बॉलपॉइंट या जेल पेन से स्पष्ट 3 हस्ताक्षर करने की सलाह दी जाती है।',
      },
    ],
    relatedSlugs: ['photo-compliance-checker', 'compress-image-to-20kb', 'passport-photo-maker', 'neet-finger-thumb-impression-maker'],
  },
  {
    slug: 'photo-compliance-checker',
    englishPath: '/tools/photo-compliance-checker',
    shortLabel: 'फोटो चेकर (Rejection Check)',
    hindiTitle: 'फॉर्म भरने से पहले पासपोर्ट फोटो चेक करें (Rejection Checker)',
    hinglishSub: 'Exam Photo Compliance Checker — UPSC, SSC, NEET & IBPS Rules Test',
    metaTitle: 'एग्जाम फोटो रिजेक्शन चेकर (UPSC/SSC Photo Checker Hindi) | SizeSnap',
    metaDescription:
      'सरकारी फॉर्म अपलोड करने से पहले जाँचें कि आपकी फोटो UPSC, SSC, NEET, IBPS या PAN के नियमों पर खरी उतरती है या नहीं—KB साइज, JPG फ़ॉर्मेट और सफेद बैकग्राउंड टेस्ट।',
    keywords: [
      'photo checker for govt exam hindi',
      'upsc photo validator hindi',
      'ssc photo check kaise kare',
      'passport photo white background checker',
    ],
    badge: 'फ़ॉर्म रिजेक्शन से बचाव',
    trustText: 'KB साइज + JPG + बैकग्राउंड सफेदी की तुरंत जांच',
    intro:
      'अधिकतर फॉर्म गलत आकार, धुंधली लाइट या रंगीन दीवार वाले बैकग्राउंड के कारण रिजेक्ट होते हैं। अपलोड करने से पहले यहाँ अपनी फोटो की जांच करें—किसी भी कमी पर ठीक करने का 1-क्लिक बटन यहीं मिलेगा।',
    widgetType: 'photo-checker',
    tipsHeading: 'फ़ॉर्म रिजेक्ट न हो इसके 4 सुनहरे नियम',
    tips: [
      'चेहरे से फ्रेम का लगभग 70–75% हिस्सा भरा हो और दोनों कान साफ़ दिखें।',
      'किसी भी तरह का ब्यूटी फ़िल्टर या तिरछी सेल्फी अपलोड न करें।',
    ],
    steps: [
      { title: 'अपनी परीक्षा चुनें', desc: 'UPSC OTR, SSC, NEET/CUET, IBPS, PAN या Passport चुनें।' },
      { title: 'फोटो अपलोड करें', desc: 'ब्राउज़र तुरंत 5 प्रमुख मानकों पर टेस्ट चलाएगा।' },
      { title: 'ज़रूरत पड़ने पर 1 क्लिक में सुधारें', desc: 'लाल या पीली चेतावनी दिखने पर पास दिए Fix बटन पर क्लिक करें।' },
    ],
    faqs: [
      {
        q: 'अगर चेकर में बैकग्राउंड वॉर्निंग दिखे तो क्या करें?',
        a: 'चेतावनी के ठीक बगल में दिए "White BG Fixer" बटन पर क्लिक करके कुछ सेकंड में बैकग्राउंड साफ़ सफेद कर सकते हैं।',
      },
    ],
    relatedSlugs: ['passport-photo-maker', 'upsc-triple-signature-maker', 'compress-image-to-50kb', 'reduce-image-size-in-kb'],
  },
  {
    slug: 'neet-finger-thumb-impression-maker',
    englishPath: '/tools/neet-finger-thumb-impression-maker',
    shortLabel: 'NEET 10-उंगली व अंगूठा',
    hindiTitle: 'NEET बाएँ व दाएँ हाथ की सभी उंगलियों और अंगूठे का निशान बनाएं',
    hinglishSub: 'NTA NEET UG Left & Right Hand Fingers + Thumb Impression (10–200 KB JPG)',
    metaTitle: 'NEET फिंगर और थंब इम्प्रेशन मेकर (Hindi) — 10 से 200 KB JPG | SizeSnap',
    metaDescription:
      'NTA NEET UG और CUET फॉर्म के लिए दोनों हाथों की सभी उंगलियों व अंगूठे के निशान को एक सफेद पेज पर जोड़ें और 10KB–200KB JPG में तैयार करें।',
    keywords: [
      'neet finger impression kaise banaye',
      'neet left and right hand thumb impression hindi',
      'nta neet 10 finger impression 10kb to 200kb',
    ],
    badge: 'NTA · NEET UG · CUET',
    trustText: 'दोनों हाथ जोड़ने का मोड + 10–200 KB JPG',
    intro:
      'NTA NEET UG आवेदन में बाएँ और दाएँ दोनों हाथों की पांचों उंगलियों (8 उंगली + 2 अंगूठे) के निशान एक साथ मांगे जाते हैं। अलग-अलग खींची गई दोनों हाथ की फोटो को यहाँ एक सफेद शीट पर जोड़कर 10–200KB JPG बनाएं।',
    widgetType: 'neet-finger-thumb',
    tipsHeading: 'NEET फिंगर इम्प्रेशन अपलोड नियम',
    tips: [
      'सादे सफेद कागज़ पर नीले इंक पैड से सभी 10 निशान बिना फैले साफ़ लगाएं।',
      'फ़ाइल साइज 80KB से 120KB के बीच रखना सबसे बेहतर है (न्यूनतम 10KB, अधिकतम 200KB)।',
    ],
    steps: [
      { title: 'फुल शीट या दोनों हाथ जोड़ने का मोड चुनें', desc: 'यदि दोनों हाथ अलग पेज पर हैं तो Join Left + Right Hand चुनें।' },
      { title: 'कागज साफ़ व स्याही गहरी करें', desc: 'Auto Paper Whitening विकल्प ऑन रखें।' },
      { title: '10–200 KB JPG डाउनलोड करें', desc: 'NTA पोर्टल पर बिना किसी साइज एरर के अपलोड करें।' },
    ],
    faqs: [
      {
        q: 'NEET फिंगर इम्प्रेशन के लिए नीली या काली स्याही—कौन सी बेहतर है?',
        a: 'NTA आधिकारिक निर्देशों में सफेद कागज पर नीले स्टैंप पैड (Blue Ink Pad) को प्राथमिकता दी जाती है, हालांकि साफ़ काली स्याही भी पढ़ी जा सकती है।',
      },
    ],
    relatedSlugs: ['thumb-impression-resizer', 'photo-compliance-checker', 'compress-image-to-100kb', 'passport-photo-maker'],
  },
];

export const HINDI_TOOL_MAP = new Map<string, HindiToolConfig>(
  HINDI_TOOLS.map((item) => [item.slug, item])
);

export const HINDI_TOOL_SLUGS = new Set<string>(HINDI_TOOLS.map((item) => item.slug));

export function getHindiToolBySlug(slug: string): HindiToolConfig | undefined {
  return HINDI_TOOL_MAP.get(slug);
}
