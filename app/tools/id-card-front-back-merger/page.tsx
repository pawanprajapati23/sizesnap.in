import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { IdCardMergerTool } from '@/components/tool-ui/IdCardMergerTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, ShieldCheck, CreditCard, FileText, Printer } from 'lucide-react';

export const metadata: Metadata = {
  title: 'ID Card A4 Print Maker & Front-Back Merger (Aadhaar, PAN, Voter ID 300 DPI) | SizeSnap',
  description:
    'Print Aadhaar, PAN, Voter ID, Ayushman & e-Shram Front + Back on 1 A4 sheet (1 to 4 copies at exact CR80 85.6×54mm, 300 DPI) or merge to JPG/PDF under 50KB, 100KB, or 200KB. 100% private in-browser tool.',
  keywords: [
    'aadhaar card front and back merge on one page',
    'aadhaar card a4 print 4 copy',
    'id card a4 print maker online',
    'pan card front back a4 sheet print',
    'combine front and back image of aadhar card in one pdf under 100kb',
    'voter id front and back merger',
    'ayushman card a4 print maker',
    'aadhar card both side on single page a4 print',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/id-card-front-back-merger',
    languages: {
      'en-IN': 'https://www.sizesnap.in/tools/id-card-front-back-merger',
      'hi-IN': 'https://www.sizesnap.in/hi/tools/id-card-front-back-merger',
      'x-default': 'https://www.sizesnap.in/tools/id-card-front-back-merger',
    },
  },
  openGraph: {
    title: 'ID Card A4 Print Maker & Front-Back Merger (300 DPI) | SizeSnap',
    description:
      'Auto-align Aadhaar, PAN, Voter ID, or Ayushman Front & Back (1–4 CR80 copies) on A4 PDF/PNG or merge under 100KB/200KB privately in your browser.',
    url: 'https://www.sizesnap.in/tools/id-card-front-back-merger',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ID Card A4 Print Maker & Front-Back Merger | SizeSnap',
    description:
      'Print 1–4 Aadhaar/PAN/Voter ID copies at exact 85.6×54mm on A4 or merge to JPG/PDF under 100KB — 100% private.',
  },
};

const RELATED_SLUGS = [
  'photo-and-signature-joiner',
  'pan-card-photo-resizer',
  'compress-pdf-140kb',
  'jpg-to-pdf-under-150kb',
  'cyber-cafe-passport-photo-maker',
  'remove-shadow-from-document',
];

const FAQS = [
  {
    q: 'How do I combine Aadhaar Card Front and Back side into one single JPG or PDF?',
    a: 'Upload your Front Side image in Box 1 and Back Side image in Box 2. Select your layout (Top & Bottom Compact for online form uploads, or A4 Page for printing), choose JPG or PDF output, pick your target KB size (e.g., 100 KB or 200 KB), and click Merge.',
  },
  {
    q: 'Is it safe to merge my Aadhaar Card or PAN Card on SizeSnap?',
    a: 'Yes, 100% safe. SizeSnap processes your ID card photos strictly inside your web browser using HTML5 Canvas and client-side PDF generation. Your Aadhaar or PAN card images are never uploaded to any server or cloud storage.',
  },
  {
    q: 'What file size limit is required for ID proof uploads in SSC, UPSC, and Bank forms?',
    a: 'Most Indian government recruitment and KYC portals require both sides of your identity card combined into a single JPG (between 20KB and 100KB) or a single-page PDF (under 150KB or 200KB). You can lock 50 KB, 100 KB, 150 KB, or 200 KB with one click.',
  },
  {
    q: 'Can cyber cafes print 2, 3, or 4 Aadhaar/PAN ID cards on a single A4 paper at exact size?',
    a: 'Yes! Select the "A4 Print Sheet (300 DPI • 1–4 Copies)" layout, choose 1, 2, 3, or 4 copies, enable dashed scissor cut lines (and optional B&W Xerox mode), then download a print-ready 300 DPI A4 PDF/PNG or click "Print A4 Directly" at 100% scale.',
  },
  {
    q: 'What is the exact printed size of each card on the A4 sheet?',
    a: 'Every card uses the international CR80 ID card standard: 85.6 × 54 mm (1011 × 638 px at 300 DPI) — the exact same size as PVC Aadhaar, PAN, Voter ID, Ayushman Bharat, and Driving Licence cards.',
  },
];

export default function IdCardFrontBackMergerPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'ID Card A4 Print Maker & Front-Back Merger Online',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web',
        url: 'https://www.sizesnap.in/tools/id-card-front-back-merger',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'Exam & ID Tools', item: 'https://www.sizesnap.in/exam-tools' },
          { '@type': 'ListItem', position: 3, name: 'ID Card A4 Print & Merger', item: 'https://www.sizesnap.in/tools/id-card-front-back-merger' },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Print Aadhaar, PAN or Voter ID Front & Back on 1 A4 Sheet',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Upload Front & Back Side', text: 'Upload Front image in Box 1 and Back image in Box 2. Rotate 90° if sideways.' },
          { '@type': 'HowToStep', position: 2, name: 'Select A4 Print Sheet or Compact KB Mode', text: 'Pick 1–4 CR80 copies on a 300 DPI A4 sheet for printing, or pick ≤100KB/200KB for online forms.' },
          { '@type': 'HowToStep', position: 3, name: 'Adjust Clarity & Cut Lines', text: 'Optionally enable B&W Xerox mode, brightness/contrast boost, and dashed scissor cutting borders.' },
          { '@type': 'HowToStep', position: 4, name: 'Download PDF/PNG or Print', text: 'Download your 300 DPI PDF/PNG and print at 100% (Actual Size) scale.' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
        <Navbar />

        <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
            <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-gray-400" />
            <Link prefetch={false} href="/exam-tools" className="hover:text-[#414FA8] font-medium transition-colors">
              Exam &amp; ID Tools
            </Link>
            <ChevronRight className="h-3 w-3 text-gray-400" />
            <span className="text-gray-800 font-semibold">ID Card Front &amp; Back Merger</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
              {/* Hero Header */}
              <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-900 rounded">
                    100% Private Local KYC Utility
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#EEF1FB] text-[#414FA8] rounded">
                    JPG &amp; PDF Under 100KB / 200KB
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                  ID Card A4 Print Maker &amp; Front-Back Merger (Aadhaar, PAN, Voter ID)
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                  Print <strong>1 to 4 Front &amp; Back copies</strong> of Aadhaar, PAN, Voter ID, Ayushman Bharat, or e-Shram cards on a single <strong>300 DPI A4 sheet at exact CR80 (85.6 × 54 mm)</strong> size — with B&amp;W Xerox mode, cut borders &amp; brightness boost. Or lock to <strong>JPG/PDF under 50KB, 100KB, or 200KB</strong> for online forms.
                </p>
              </div>

              {/* Interactive Tool */}
              <IdCardMergerTool />

              {/* Feature Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-[4px] border border-gray-200 text-xs text-gray-700">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-emerald-50 text-emerald-700 shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-gray-900">Zero Server Upload</span>
                    <span className="text-[11px] text-gray-500">ID cards stay 100% on your device</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-gray-900">JPG or PDF Export</span>
                    <span className="text-[11px] text-gray-500">Locked under 50KB, 100KB or 200KB</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-amber-50 text-amber-700 shrink-0">
                    <Printer className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-gray-900">A4 Print Ready</span>
                    <span className="text-[11px] text-gray-500">True CR80 ID size for Xerox shops</span>
                  </div>
                </div>
              </div>

              {/* Bilingual Guide Section */}
              <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-2.5">
                  <CreditCard className="h-4 w-4 text-[#414FA8]" />
                  <h2 className="text-sm sm:text-base font-bold text-gray-900">
                    Aadhaar Card Front &amp; Back Ek Page Par Kaise Jode? (Hindi / English Guide)
                  </h2>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Jab aap <strong>SSC, UPSC, Railway RRB, India Post GDS, Scholarship, ya Bank KYC</strong> form bharte hain, to portal par ID Proof upload karne ke liye sirf <strong>ek single file slot</strong> diya jata hai. Alag-alag Front aur Back photo upload karne par pichhla photo replace ho jata hai. Is tool se aap dono sides ko ek hi page par 100KB ya 200KB ke andar jod sakte hain:
                </p>
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-gray-700">
                  <li><strong>Step 1:</strong> Box 1 me Aadhaar/ID card ka <strong>Front Side</strong> photo select karein.</li>
                  <li><strong>Step 2:</strong> Box 2 me Aadhaar/ID card ka <strong>Back Side (Address wala हिस्सा)</strong> select karein.</li>
                  <li><strong>Step 3:</strong> Online form upload ke liye <strong>Top &amp; Bottom (Compact)</strong> chunein, ya print nikalne ke liye <strong>A4 Page</strong> chunein.</li>
                  <li><strong>Step 4:</strong> <strong>JPG</strong> ya <strong>PDF</strong> format aur <strong>≤ 100 KB</strong> ya <strong>≤ 200 KB</strong> select karke download karein.</li>
                </ol>
              </div>

              {/* Related Tools */}
              {relatedTools.length > 0 && (
                <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs">
                  <h2 className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">
                    Related ID Card, Photo &amp; Document Tools
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                    {relatedTools.map((relTool) => (
                      <ToolButton key={relTool.id} tool={relTool} />
                    ))}
                  </div>
                </div>
              )}

              {/* FAQ Section */}
              <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                  <HelpCircle className="h-4 w-4 text-[#414FA8]" />
                  <h2 className="text-sm sm:text-base font-bold text-gray-900">
                    Frequently Asked Questions
                  </h2>
                </div>
                <div className="space-y-3.5">
                  {FAQS.map((faq, idx) => (
                    <div key={idx} className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                      <h3 className="text-xs sm:text-sm font-semibold text-gray-800 mb-1">
                        {faq.q}
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full lg:col-span-4 xl:col-span-3">
              <Sidebar />
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
