import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Globe,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { CyberCafePresetBar } from '@/components/CyberCafePresetBar';
import { AdsterraBanner300x250, AdsterraNativeBanner } from '@/components/AdsterraAds';
import { HINDI_TOOLS } from '@/data/hindi-tools';
import { GUIDES_LIST } from '@/data/guides';
import { EXAM_PRESETS } from '@/data/exam-presets';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'SizeSnap हिंदी — फोटो 20KB/50KB, पासपोर्ट फोटो और 140KB PDF टूल्स (मुफ्त)',
  description:
    'मोबाइल से फोटो और सिग्नेचर का साइज 15KB, 20KB, 50KB, 100KB करें, पासपोर्ट फोटो व आधार फ्रंट-बैक एक पेज पर जोड़ें और PDF को 140KB के अंदर कम्प्रैस करें — 100% फ्री व प्राइवेट।',
  keywords: [
    'photo size kam kaise kare',
    'photo ko 20kb kaise banaye',
    'pdf size 140kb kaise kare',
    'passport size photo kaise banaye hindi',
    'aadhar card front back ek page par kaise kare',
    'upsc triple signature hindi',
    'sizesnap hindi tools',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/hi',
    languages: {
      'hi-IN': 'https://www.sizesnap.in/hi',
      'en-IN': 'https://www.sizesnap.in/',
      'x-default': 'https://www.sizesnap.in/',
    },
  },
  openGraph: {
    title: 'SizeSnap हिंदी — सरकारी फॉर्म फोटो, सिग्नेचर और PDF कम्प्रैस टूल्स',
    description:
      'SSC, UPSC, NEET, Railway, Scholarship व Cyber Cafe के लिए 100% प्राइवेट इन-ब्राउज़र टूल्स। कोई फाइल सर्वर पर अपलोड नहीं होती।',
    url: 'https://www.sizesnap.in/hi',
    siteName: 'SizeSnap',
    locale: 'hi_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.sizesnap.in/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'SizeSnap Hindi Tools Hub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SizeSnap हिंदी — फोटो 20KB/50KB और 140KB PDF टूल्स',
    description: 'मोबाइल से सरकारी फॉर्म की फोटो, सिग्नेचर और PDF साइज सेकंडों में ठीक करें।',
    images: ['https://www.sizesnap.in/twitter-image'],
  },
};

const QUICK_POPULAR_EXAMS = EXAM_PRESETS.slice(0, 6);

const HINDI_FAQS = [
  {
    q: 'क्या SizeSnap हिंदी टूल्स इस्तेमाल करने के लिए कोई चार्ज या लॉगिन लगता है?',
    a: 'नहीं, SizeSnap के सभी 15+ हिंदी टूल्स और साइबर कैफे प्रीसेट 100% मुफ्त हैं। न तो कोई साइन-अप चाहिए और न ही डाउनलोड फोटो पर कोई वॉटरमार्क आता है।',
  },
  {
    q: 'क्या मेरी फोटो, आधार कार्ड या बैंक PDF सर्वर पर सेव होते हैं?',
    a: 'बिल्कुल नहीं। सभी इमेज और PDF टूल्स सीधे आपके मोबाइल या लैपटॉप के ब्राउज़र में काम करते हैं—आपका कोई भी दस्तावेज़ किसी सर्वर पर अपलोड नहीं होता।',
  },
  {
    q: 'साइबर कैफे कस्टम प्रीसेट कैसे काम करता है?',
    a: 'आप अपने रोज़ाना के फॉर्म (जैसे Scholarship या राज्य भर्ती) की फोटो, सिग्नेचर और PDF KB सीमा एक बार सेव कर सकते हैं। अगली बार केवल 1 क्लिक में वही सेटिंग सीधे खुल जाती है।',
  },
];

export default function HindiHubPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'SizeSnap हिंदी — सरकारी फॉर्म फोटो, सिग्नेचर और PDF टूल्स',
        url: 'https://www.sizesnap.in/hi',
        inLanguage: 'hi-IN',
        description:
          'सरकारी परीक्षाओं, छात्रवृत्ति और साइबर कैफे के लिए फोटो KB कम्प्रैसर, पासपोर्ट फोटो मेकर, आधार मर्जर और 140KB PDF टूल्स का हिंदी हब।',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: HINDI_TOOLS.map((tool, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: tool.hindiTitle,
            url: `https://www.sizesnap.in/hi/tools/${tool.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'हिंदी टूल्स', item: 'https://www.sizesnap.in/hi' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: HINDI_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Hero Header */}
            <header className="bg-white p-5 sm:p-6 rounded-[6px] border border-gray-200 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#414FA8]">
                  <Globe className="h-4 w-4" />
                  <span>SizeSnap हिंदी · सरकारी फॉर्म व डॉक्यूमेंट हब</span>
                </div>
                <Link
                  prefetch={false}
                  href="/"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-gray-200 text-xs font-semibold text-gray-700 hover:border-[#414FA8] hover:text-[#414FA8] transition-colors"
                >
                  <span>Switch to English</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 leading-tight">
                फोटो KB कम्प्रैसर, पासपोर्ट फोटो और 140KB PDF टूल्स (हिंदी में)
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
                SSC, UPSC, NEET, Railway, UP Police, Scholarship और PAN कार्ड फॉर्म के लिए फोटो को ठीक <strong>15KB, 20KB, 50KB</strong> में बदलें, आधार कार्ड फ्रंट-बैक जोड़ें, या PDF को <strong>100KB–140KB</strong> से कम करें—सब कुछ सीधे आपके ब्राउज़र में बिना सर्वर अपलोड के।
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs text-gray-700">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>100% ब्राउज़र सुरक्षा (0 अपलोड)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-[#414FA8] shrink-0" />
                  <span>तुरंत सटीक KB व Pixel आउटपुट</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>फ्री व बिना वॉटरमार्क डाउनलोड</span>
                </div>
              </div>
            </header>

            {/* Cyber Cafe Saved Form Presets Bar */}
            <CyberCafePresetBar locale="hi" />

            {/* All 15 Hindi Tools Grid */}
            <section className="bg-white p-4 sm:p-6 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#414FA8]" />
                  <span>सभी 15 प्रमुख हिंदी ऑनलाइन टूल्स</span>
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  किसी भी टूल पर क्लिक करें—लाइव टूल और हिंदी गाइड दोनों एक ही पेज पर खुलेंगे।
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {HINDI_TOOLS.map((tool) => (
                  <Link
                    prefetch={false}
                    key={tool.slug}
                    href={`/hi/tools/${tool.slug}`}
                    className="group p-3.5 rounded-[4px] border border-gray-200 bg-gray-50/60 hover:bg-[#EEF1FB] hover:border-[#414FA8] transition-colors flex flex-col justify-between gap-2.5"
                  >
                    <div className="space-y-1">
                      <span className="block text-[11px] font-semibold text-[#414FA8]">
                        {tool.badge}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#414FA8] leading-snug">
                        {tool.shortLabel}
                      </h3>
                      <p className="text-[11px] text-gray-600 line-clamp-2 leading-relaxed">
                        {tool.hinglishSub}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#414FA8] pt-1 border-t border-gray-200/70">
                      <span>टूल खोलें</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <AdsterraNativeBanner />

            {/* Exam Quick Presets Hub Link */}
            <section className="bg-white p-4 sm:p-6 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
                    <Award className="h-4 w-4 text-[#414FA8]" />
                    <span>सरकारी परीक्षा के ऑफिशियल फोटो/साइन प्रीसेट</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    SSC, UPSC, Railway, NEET, Police और PAN कार्ड के सटीक माप एक क्लिक में सेट करें।
                  </p>
                </div>
                <Link
                  prefetch={false}
                  href="/exams"
                  className="text-xs font-semibold text-[#414FA8] hover:underline inline-flex items-center gap-1"
                >
                  <span>सभी {EXAM_PRESETS.length} एग्जाम देखें</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {QUICK_POPULAR_EXAMS.map((exam) => (
                  <Link
                    prefetch={false}
                    key={exam.slug}
                    href={`/exams/${exam.slug}`}
                    className="p-3 rounded-[4px] border border-gray-200 bg-gray-50/70 hover:border-[#414FA8] hover:bg-[#EEF1FB] transition-colors flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-gray-900 truncate">
                        {exam.shortTitle}
                      </span>
                      <span className="block text-[11px] text-gray-500 truncate mt-0.5">
                        {exam.authority}
                      </span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </section>

            {/* Guides Hub Link */}
            <section className="bg-white p-4 sm:p-6 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <h2 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#414FA8]" />
                  <span>स्टेप-बाय-स्टेप हिंदी/हिंग्लिश गाइड</span>
                </h2>
                <Link
                  prefetch={false}
                  href="/guides"
                  className="text-xs font-semibold text-[#414FA8] hover:underline"
                >
                  सभी गाइड पढ़ें →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {GUIDES_LIST.slice(0, 4).map((guide) => (
                  <Link
                    prefetch={false}
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="p-3.5 rounded-[4px] border border-gray-200 hover:border-[#414FA8] bg-white transition-colors"
                  >
                    <span className="block text-[11px] font-semibold text-[#414FA8] mb-1">
                      {guide.badge}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">
                      {guide.hindiTitle}
                    </h3>
                    <p className="text-[11px] text-gray-600 mt-1 line-clamp-2">{guide.summary}</p>
                  </Link>
                ))}
              </div>
            </section>

            <AdsterraBanner300x250 />

            {/* FAQs */}
            <section className="bg-white p-5 sm:p-6 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-sm sm:text-base font-bold text-gray-900 border-b border-gray-100 pb-2.5">
                अक्सर पूछे जाने वाले सवाल (FAQs)
              </h2>
              <div className="space-y-4 divide-y divide-gray-100">
                {HINDI_FAQS.map((faq, i) => (
                  <div key={i} className={i > 0 ? 'pt-3.5' : ''}>
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900 mb-1">{faq.q}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="w-full lg:col-span-4 xl:col-span-3">
            <Sidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
