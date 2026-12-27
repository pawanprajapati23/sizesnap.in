import React from 'react';
import type { Metadata } from 'next';
import { ExactKbPage } from '@/components/templates/ExactKbPage';

export const metadata: Metadata = {
  title: '60KB Photo Size - Compress Image to 60KB Online Free | SizeSnap',
  description:
    'Resize and compress photo to exactly 60KB online for free without losing clarity. Ideal for recruitment forms and competitive exams requiring JPG 60KB image upload. 100% private, client-side.',
  keywords: [
    '60kb photo size',
    '60 kb photo size',
    'jpg60kb',
    'compress image to 60kb',
    'resize image to 60kb',
    '60kb photo resizer',
    'reduce photo size to 60kb',
    'photo size 60 kb',
    'compress photo to 60kb online free',
    'jpg 60 kb converter',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/60kb-photo-size',
  },
  openGraph: {
    title: '60KB Photo Size - Compress Image to 60KB Online Free | SizeSnap',
    description:
      'Free online tool to compress photos to exact 60KB without losing quality. Perfect for government exam & job applications.',
    url: 'https://www.sizesnap.in/tools/60kb-photo-size',
    siteName: 'SizeSnap',
    type: 'website',
  },
};

const RELATED_SLUGS = [
  'compress-image-to-50kb',
  'compress-image-between-20kb-to-50kb',
  'compress-image-to-100kb',
  'passport-photo-maker',
  'resize-image-3-5cm-4-5cm',
  'reduce-image-size-in-kb',
];

const FAQS = [
  {
    q: 'How to compress an image to exactly 60KB online for free?',
    a: 'Simply upload or drop your image into SizeSnap above. Our intelligent browser-side engine will dynamically compress the JPEG file to exactly 60KB (or just under 60KB) while preserving sharp face biometrics and text contrast. Click Download to save your 60KB image.',
  },
  {
    q: 'Which government and exam portals require 60KB photo size?',
    a: 'Various state public service commissions (UPPSC, MPPSC, BPSC), judicial services, high court clerk exams, and university admission portals mandate uploaded photos and certificate images to be under 60KB or between 30KB and 60KB.',
  },
  {
    q: 'Will compressing my photo to 60KB reduce the print or display quality?',
    a: 'No. 60KB is an optimal file size for passport photos and document scans. SizeSnap optimizes compression tables while preserving sharp contours, clear facial features, and high DPI resolution.',
  },
  {
    q: 'Does SizeSnap upload my personal photo to an external cloud or server?',
    a: 'Never. SizeSnap works 100% locally in your web browser using HTML5 Canvas. Your sensitive certificates and photos never leave your smartphone or computer, ensuring total privacy.',
  },
];

export default function PhotoSize60kbPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: '60KB Photo Size', url: '/tools/60kb-photo-size' },
  ];

  const articleHtml = (
    <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">
          Why Target 60KB for Competitive Exam &amp; Job Applications?
        </h2>
        <p className="mb-3">
          Several state public service commissions, judicial services, high court clerk exams, and university admission portals enforce maximum upload sizes between <strong>50KB and 100KB</strong> (or specifically under 60KB–70KB). Compressing a photo to <strong>60KB</strong> preserves natural skin tones, clear facial details, and legible printed text while preventing upload timeouts.
        </p>
        <p>
          Rather than aggressively blurring your image, SizeSnap runs binary-search JPEG optimization inside your browser so your file lands cleanly under 60KB with zero server uploads.
        </p>
      </section>

      <section>
        <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
          Where a 60KB Image Works Best
        </h2>
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2 px-3 font-semibold text-gray-800">Use Case</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Recommended Aspect Ratio</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Quality Outcome at 60KB</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">Passport Photo (State PSC / Court)</td>
                <td className="py-2 px-3">3.5 × 4.5 cm (portrait)</td>
                <td className="py-2 px-3">Very sharp facial features &amp; clean background</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">Left Thumb / Handwritten Declaration</td>
                <td className="py-2 px-3">Wide landscape crop</td>
                <td className="py-2 px-3">Easily readable lines and ink detail</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">College / Scholarship Portal Avatar</td>
                <td className="py-2 px-3">Square (1:1) or 4:5</td>
                <td className="py-2 px-3">Fast upload even on slow mobile networks</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-indigo-50/50 border border-indigo-100 rounded-md p-4 text-xs sm:text-sm">
        <strong>Hindi Quick Guide:</strong> अगर किसी फॉर्म में फोटो की लिमिट <strong>20KB–100KB</strong> या <strong>60KB से कम</strong> दी गई है, तो 60KB बेस्ट सेफ टारगेट है — इससे चेहरा बिल्कुल साफ रहता है और अपलोड एरर भी नहीं आता।
      </section>
    </div>
  );

  return (
    <ExactKbPage
      targetKb={60}
      title="60KB Photo Size Maker"
      description="Compress and resize your photo or document to exact 60KB online for free."
      breadcrumbs={breadcrumbs}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={articleHtml}
    />
  );
}
