import React from 'react';
import type { Metadata } from 'next';
import { ExactKbPage } from '@/components/templates/ExactKbPage';

export const metadata: Metadata = {
  title: '110 KB Photo Size Converter - Resize Image to 110KB Free',
  description:
    'Convert and resize photo to exact 110 KB JPG online free without blur. Ideal 110kb photo size converter for IBPS, banking, police & govt portals.',
  keywords: [
    '110 kb photo size',
    '110kb photo size',
    '110 kb',
    'photo 110 kb',
    'photo size 110 kb',
    '110 kb photo size converter',
    '110kb photo size converter',
    'resize image to 110kb',
    'compress image to 110kb',
    'reduce image size to 110kb',
    'compress photo to 110kb online',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/110kb-photo-size',
  },
  openGraph: {
    title: '110KB Photo Size - Resize Image to 110KB (Exact KB) Online Free | SizeSnap',
    description:
      'Convert and resize photo to exact 110KB online for free without quality loss. Ideal for banking, IBPS, and government applications.',
    url: 'https://www.sizesnap.in/tools/110kb-photo-size',
    siteName: 'SizeSnap',
    type: 'website',
  },
};

const RELATED_SLUGS = [
  'compress-image-to-100kb',
  'reduce-image-size-in-kb',
  'compress-image-to-50kb',
  'passport-photo-maker',
  'resize-image-pixel',
];

const FAQS = [
  {
    q: 'How to resize an image to exactly 110KB?',
    a: 'Upload your image or document photo above. SizeSnap automatically optimizes JPEG quantization and dimensions to make the file size exactly 110KB or just under it. Then click Download.',
  },
  {
    q: 'Why do recruitment portals require 110KB photo size?',
    a: 'Certain banking exams (IBPS, SBI, RBI), state police boards, and university admission portals set strict upper limits such as 100KB to 150KB (commonly 110KB) to ensure rapid uploads and high database efficiency.',
  },
  {
    q: 'Will compressing my image to 110KB cause blurriness?',
    a: 'No. 110KB is plenty of bandwidth for clear portrait photos. SizeSnap preserves facial biometrics, crisp edges, and original aspect ratio without distortion.',
  },
  {
    q: 'Is my photo uploaded to any external server?',
    a: 'No. SizeSnap operates 100% locally in your web browser using HTML5 Canvas and JavaScript. Your personal photos and documents never leave your device.',
  },
];

export default function PhotoSize110kbPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: '110KB Photo Size', url: '/tools/110kb-photo-size' },
  ];

  const articleHtml = (
    <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">
          Why 110KB Photo Size is Common for Recruitment &amp; Document Portals
        </h2>
        <p className="mb-3">
          When an application portal allows <strong>50KB to 150KB</strong> or <strong>up to 120KB</strong> for candidate photographs, handwritten declarations, or scanned ID cards, targeting <strong>110KB</strong> preserves maximum print-level sharpness while staying safely under the server rejection cap.
        </p>
        <p>
          Our browser-side optimizer calibrates JPEG quantization locally via binary search so small text, seals, and facial features remain crisp for automated checks and manual Document Verification (DV).
        </p>
      </section>

      <section>
        <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
          Best Uses for a 110KB JPG File
        </h2>
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2 px-3 font-semibold text-gray-800">Document Type</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Typical Allowed Cap</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Why 110KB Works Well</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">Handwritten Declaration</td>
                <td className="py-2 px-3">50 KB – 120 KB</td>
                <td className="py-2 px-3">Every word stays clear when reviewers zoom in</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">High-Clarity Portrait Photo</td>
                <td className="py-2 px-3">Up to 150 KB / 200 KB</td>
                <td className="py-2 px-3">Natural tones with zero JPEG blockiness</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">Scanned Marksheet / ID Front</td>
                <td className="py-2 px-3">100 KB – 200 KB</td>
                <td className="py-2 px-3">Balances legible serial numbers with fast upload</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-gray-50 border border-gray-200 rounded-md p-4">
        <h3 className="font-bold text-gray-900 mb-2">Before You Upload to Any Official Portal</h3>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li><strong>Check the preview at 100% zoom:</strong> Make sure text, signature lines, or eyes are sharp and centered.</li>
          <li><strong>Avoid screenshot-of-a-photo:</strong> Always compress the original camera JPG directly for better clarity at 110KB.</li>
          <li><strong>Hindi tip:</strong> 110KB साइज उन फॉर्म्स के लिए सबसे अच्छा है जहाँ 100KB से थोड़ा ज़्यादा (जैसे 120KB–150KB तक) allowed होता है और डॉक्यूमेंट क्लियर दिखना ज़रूरी है।</li>
        </ul>
      </section>
    </div>
  );

  return (
    <ExactKbPage
      targetKb={110}
      title="110KB Photo Size Maker"
      description="Resize your photo or document to exactly 110KB for banking and recruitment applications."
      breadcrumbs={breadcrumbs}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={articleHtml}
    />
  );
}
