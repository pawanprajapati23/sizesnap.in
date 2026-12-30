import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ExactKbPage } from '@/components/templates/ExactKbPage';

export const metadata: Metadata = {
  title: '100 KB Photo Size Converter — Reduce Image Size to 100KB Free',
  description:
    '100 KB photo size converter to compress image or scanned document to exact 100KB JPG online free without blur. Ideal for IBPS, CUET & scholarship forms.',
  keywords: [
    '100kb photo size',
    '100 kb photo size',
    'reduce image size to 100kb',
    '100 kb photo size converter',
    'compress image to 100kb',
    'jpg100kb',
    'resize image to 100kb',
    'photo size 100kb',
    'photo ko 100kb kaise banaye',
    'document photo 100kb',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/compress-image-to-100kb',
    languages: {
      'en-IN': 'https://www.sizesnap.in/tools/compress-image-to-100kb',
      'hi-IN': 'https://www.sizesnap.in/hi/tools/compress-image-to-100kb',
      'x-default': 'https://www.sizesnap.in/tools/compress-image-to-100kb',
    },
  },
  openGraph: {
    title: '100 KB Photo Size Converter — Compress Image to 100KB Free | SizeSnap',
    description:
      'Reduce photo or scanned document size to exact 100KB online free for IBPS, NEET, UPSC & CUET portals. Zero server uploads.',
    url: 'https://www.sizesnap.in/tools/compress-image-to-100kb',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '100 KB Photo Size Converter Online Free | SizeSnap',
    description:
      'Instant 100KB photo & document compressor with 100% client-side privacy.',
  },
};

const RELATED_SLUGS = [
  'compress-image-to-150kb',
  'compress-pdf-100kb',
  'reduce-image-size-in-kb',
  'compress-image-to-15kb',
  'compress-image-to-50kb',
  'resize-image-pixel',
];

const FAQS = [
  {
    q: 'How to compress scanned marksheets or photos under 100KB cleanly?',
    a: 'Drop your JPG or PNG document above. With 100KB pre-selected, SizeSnap optimizes JPEG compression tables and keeps text resolution high enough so roll numbers, dates, and official stamps remain completely readable under 100KB.',
  },
  {
    q: 'Photo ko 100KB me kaise convert karein (100KB फोटो साइज कैसे बनाएं)?',
    a: 'SizeSnap 100KB Photo Size Converter par apni photo ya marksheet upload karein. Target size 100KB pehle se set hai—tool extra metadata hata kar saaf aur clear 90KB–99KB JPG tayyar kar deta hai.',
  },
  {
    q: 'Which Indian portals require a 100KB maximum image upload?',
    a: 'National Scholarship Portal (NSP), CUET UG/PG category certificates, IBPS handwritten declarations (50KB–100KB), Railway RRB photos (up to 70–100KB), and state university admission portals commonly cap document images at 100KB.',
  },
  {
    q: 'Will small text on my 10th/12th marksheet stay readable at 100KB?',
    a: 'Yes. For full-page A4 documents, crop margins tightly before compressing so all 100KB of data goes toward actual text and numbers rather than empty table background.',
  },
  {
    q: 'What is the difference between 100KB image compression and 100KB PDF compression?',
    a: 'Some portals specifically ask for JPG/JPEG images under 100KB (such as IBPS declarations or CUET photos), while others require PDF files under 100KB. If you need a PDF, use SizeSnap Compress PDF to 100KB.',
  },
  {
    q: 'Are my Aadhaar, caste certificate, or marksheets uploaded to SizeSnap servers?',
    a: 'Never. Processing runs 100% client-side in your browser memory using HTML5 Canvas, meaning confidential personal documents stay completely private on your device.',
  },
];

export default function CompressTo100kbPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'Compress to 100KB', url: '/tools/compress-image-to-100kb' },
  ];

  const articleHtml = (
    <div className="space-y-6 text-gray-700 leading-relaxed text-sm">
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">
          100KB Document, Handwritten Declaration &amp; Photo Compressor
        </h2>
        <p className="mb-3">
          While passport photos usually target 20KB–50KB, scanned certificates, identity cards, and handwritten exam declarations commonly require a <strong>100 KB</strong> limit. High-resolution phone scans (4MB+) cannot be uploaded directly to scholarship portals or banking applications without shrinking them cleanly.
        </p>
        <p>
          SizeSnap balances resolution and compression specifically for text-heavy scans and portrait photos—delivering crisp, verifiable documents between <strong>85 KB and 99 KB</strong> directly inside your web browser.
        </p>
      </section>

      <section>
        <h3 className="text-base font-bold text-gray-900 mb-2.5">
          Common Use Cases for 100KB Image Files
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded bg-gray-50 border border-gray-200 space-y-1">
            <h4 className="font-bold text-gray-900">IBPS / SBI Handwritten Declaration</h4>
            <p className="text-gray-600 leading-relaxed">
              Bank recruitment forms mandate self-declarations in 800×400 px JPG format between <strong>50 KB and 100 KB</strong>. Keeping the output near 80–95KB ensures every handwritten word is legible.
            </p>
          </div>
          <div className="p-3.5 rounded bg-gray-50 border border-gray-200 space-y-1">
            <h4 className="font-bold text-gray-900">Scholarship &amp; University Marksheets</h4>
            <p className="text-gray-600 leading-relaxed">
              Portals like NSP and State Counseling ask for JPEG scans of domicile, income, or marksheets strictly under 100KB so admission officers can verify totals quickly.
            </p>
          </div>
        </div>
      </section>

      <p className="text-xs sm:text-sm bg-indigo-50/50 border border-indigo-100 rounded p-3">
        <strong>Hindi Quick Guide (100 KB फोटो साइज कैसे बनाएं):</strong> ऊपर अपना डॉक्यूमेंट या फोटो चुनें — टार्गेट पहले से <strong>100 KB</strong> पर सेट है। SizeSnap बिना टेक्स्ट धुंधला किए साइज कम करके 90KB–99KB का साफ़ JPG तैयार कर देगा।
      </p>

      <div className="p-3.5 rounded bg-[#EEF1FB]/60 border border-[#9AA3C8]/40 text-xs text-gray-800">
        Need a <strong>PDF under 100KB</strong> instead of a JPG? Switch directly to our{' '}
        <Link prefetch={false} href="/tools/compress-pdf-100kb" className="text-[#414FA8] font-bold underline">
          Compress PDF to 100KB Tool
        </Link>
        .
      </div>
    </div>
  );

  return (
    <ExactKbPage
      targetKb={100}
      title="100 KB Photo Size Converter — Reduce Image Size to 100KB Free"
      description="Reduce photo, handwritten declaration, and scanned marksheet size to exact 100KB JPG free without blur. Ideal 100KB photo size converter for govt portals."
      breadcrumbs={breadcrumbs}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={articleHtml}
    />
  );
}
