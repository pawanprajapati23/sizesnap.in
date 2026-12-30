import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ExactKbPage } from '@/components/templates/ExactKbPage';

export const metadata: Metadata = {
  title: '20KB Photo Size — Compress Image to 20KB JPG Free',
  description:
    'Compress photo or signature to exact 20KB online free without blur. Ideal 20KB photo size converter (jpg20kb) for SSC, UPSC, IBPS, Railway & govt exam forms.',
  keywords: [
    'compress image to 20kb',
    '20kb photo size',
    'jpg20kb',
    'photo size 20 kb',
    'resize image to 20kb',
    'compress photo to 20kb',
    'signature resize 20kb',
    'photo ko 20kb me kaise convert kare',
    'reduce image size to 20kb',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/compress-image-to-20kb',
    languages: {
      'en-IN': 'https://www.sizesnap.in/tools/compress-image-to-20kb',
      'hi-IN': 'https://www.sizesnap.in/hi/tools/compress-image-to-20kb',
      'x-default': 'https://www.sizesnap.in/tools/compress-image-to-20kb',
    },
  },
  openGraph: {
    title: 'Compress Image to 20KB Online Free (20KB Photo Size) | SizeSnap',
    description:
      'Compress photo or signature to exact 20KB online free without blur. 100% browser-side privacy for SSC, UPSC & govt exams.',
    url: 'https://www.sizesnap.in/tools/compress-image-to-20kb',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compress Image to 20KB Online Free | SizeSnap',
    description:
      'Instant 20KB photo & signature compressor for SSC, UPSC, IBPS & Indian government exam forms.',
  },
};

const RELATED_SLUGS = [
  'compress-image-to-10kb',
  'reduce-image-size-in-kb',
  'compress-image-to-50kb',
  'compress-image-to-100kb',
  'resize-image-pixel',
  'compress-image',
];

const FAQS = [
  {
    q: 'How to compress an image or signature to exact 20KB online for free?',
    a: 'Upload your photo or scanned signature into SizeSnap. The target is preset to 20KB. Our client-side binary search algorithm automatically adjusts JPEG quantization and dimensions so your output stays cleanly at or just under 20KB without blurring.',
  },
  {
    q: 'Photo ya signature ko 20KB me kaise convert karein (20KB कैसे बनाएं)?',
    a: 'SizeSnap par apni mobile se khinchi photo ya signature upload karein. Target size 20KB pehle se set hai. Tool extra bytes aur camera metadata hata kar photo ko clear rakhte hue 20KB bana deta hai—fir "Download" button par click karke turant save karein.',
  },
  {
    q: 'Why is 20KB the most common threshold on SSC, UPSC, and IBPS portals?',
    a: 'Indian exam portals enforce 20KB as the upper ceiling for candidate signatures (10KB–20KB) and the minimum floor for passport photographs (20KB–50KB). Generating a crisp 19KB–20KB file ensures signatures never exceed the cap while photos meet the minimum byte floor.',
  },
  {
    q: 'Will my face or ink strokes become pixelated at 20KB?',
    a: 'No. By stripping unnecessary EXIF camera data and applying adaptive chroma subsampling, SizeSnap preserves facial outlines, ear visibility, and signature ink strokes cleanly within 20KB.',
  },
  {
    q: 'Is it safe to compress Aadhaar photos, signatures, and admit card photos here?',
    a: 'Yes, 100% private. Every calculation executes locally inside your browser using HTML5 Canvas. Your personal photos and signatures are never uploaded to any external server.',
  },
];

export default function CompressTo20kbPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'Compress to 20KB', url: '/tools/compress-image-to-20kb' },
  ];

  const articleHtml = (
    <div className="space-y-6 text-gray-700 leading-relaxed text-sm">
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">
          Why 20KB is Critical for Indian Exam &amp; Recruitment Forms
        </h2>
        <p className="mb-3">
          When submitting applications on portals such as <strong>SSC (CGL, CHSL, GD, MTS), UPSC OTR, IBPS, Railway RRB, and State Police Bharti</strong>, candidates routinely hit validation errors like <em>&ldquo;Signature size must not exceed 20KB&rdquo;</em> or <em>&ldquo;Photograph must be between 20KB and 50KB&rdquo;</em>. Modern smartphone cameras save photos at 3MB–8MB, which are over 150× larger than portal validators allow.
        </p>
        <p>
          SizeSnap compresses high-resolution phone photos and cropped signatures directly to <strong>~19KB–20KB</strong> in your browser—retaining legibility for document verification without uploading files to any third-party cloud.
        </p>
      </section>

      <section>
        <h3 className="text-base font-bold text-gray-900 mb-2.5">
          Official Portals Accepting 20KB Files (Quick Spec Check)
        </h3>
        <div className="overflow-x-auto rounded border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 text-xs sm:text-sm text-left">
            <thead className="bg-gray-50 text-gray-800 font-semibold">
              <tr>
                <th className="py-2 px-3">Portal / Exam</th>
                <th className="py-2 px-3">Document Type</th>
                <th className="py-2 px-3">Allowed Range</th>
                <th className="py-2 px-3">Recommended Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">SSC CGL / CHSL / GD</td>
                <td className="py-2 px-3">Photo / Signature</td>
                <td className="py-2 px-3">Photo: 20–50KB · Sign: 10–20KB</td>
                <td className="py-2 px-3 font-semibold text-[#414FA8]">18–20KB (Sign) / 35KB (Photo)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">UPSC CSE / OTR / NDA</td>
                <td className="py-2 px-3">Photograph &amp; Signature</td>
                <td className="py-2 px-3">20 KB – 300 KB</td>
                <td className="py-2 px-3 font-semibold text-[#414FA8]">20KB+ (350×350 px)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">IBPS / SBI Clerk &amp; PO</td>
                <td className="py-2 px-3">Signature &amp; Thumb</td>
                <td className="py-2 px-3">10 KB – 20 KB</td>
                <td className="py-2 px-3 font-semibold text-[#414FA8]">15–19KB JPG</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">Sarathi Parivahan (DL)</td>
                <td className="py-2 px-3">Applicant Photo &amp; Sign</td>
                <td className="py-2 px-3">10 KB – 20 KB</td>
                <td className="py-2 px-3 font-semibold text-[#414FA8]">16–19KB JPG</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="p-3.5 bg-blue-50/70 border border-blue-200/80 rounded text-xs text-blue-900">
        Need strictly under 10KB or a 10–20KB signature crop with ink contrast boost? Try our{' '}
        <Link prefetch={false} href="/tools/signature-resizer-10kb-to-20kb" className="font-semibold underline hover:text-[#414FA8]">
          Signature Resizer (10KB–20KB)
        </Link>{' '}
        or{' '}
        <Link prefetch={false} href="/tools/compress-image-to-10kb" className="font-semibold underline hover:text-[#414FA8]">
          10KB Compressor
        </Link>
        .
      </div>
    </div>
  );

  return (
    <ExactKbPage
      targetKb={20}
      title="Compress Image to 20KB Online"
      description="Reduce photo and signature sizes to 20KB exact for Indian Government exams, university portals, and fast web uploads. Secure and private."
      breadcrumbs={breadcrumbs}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={articleHtml}
    />
  );
}
