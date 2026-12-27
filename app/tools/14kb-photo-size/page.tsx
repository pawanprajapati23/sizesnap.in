import React from 'react';
import type { Metadata } from 'next';
import { ExactKbPage } from '@/components/templates/ExactKbPage';

export const metadata: Metadata = {
  title: '14 KB Photo Size Converter - Resize Image to 14KB Free',
  description:
    'Resize photo or signature to exact 14 KB JPG online free in 2 seconds. Zero blur, accepted on SSC, UPSC & Sarkari exam portals. 100% private in browser.',
  keywords: [
    '14 kb photo size',
    '14kb photo size',
    'resize image to 14kb',
    'image compressor to 14kb',
    '14 kb photo size jpg',
    'compress image to 14kb',
    '14kb jpg converter',
    'photo compressor 14kb',
    'signature resize 14kb',
    'photo resize 14 kb',
    'jpg 14 kb',
    'reduce image size to 14kb',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/14kb-photo-size',
  },
  openGraph: {
    title: '14 KB Photo Size - Resize Image to 14KB (JPG Compressor) | SizeSnap',
    description:
      'Compress and resize your photo or signature to exact 14 KB JPG size online free. Ideal for SSC & government exam applications.',
    url: 'https://www.sizesnap.in/tools/14kb-photo-size',
    siteName: 'SizeSnap',
    type: 'website',
  },
};

const RELATED_SLUGS = [
  'compress-pdf-140kb',
  'compress-image-to-12kb',
  'compress-image-to-13kb',
  'compress-image-to-15kb',
  'compress-image-to-20kb',
  'passport-photo-maker',
  'pan-card-photo-resizer',
];

const FAQS = [
  {
    q: 'How to resize image to 14KB?',
    a: 'Upload your image on this page. SizeSnap will automatically adjust the quality and resolution to make the photo size exactly 14KB or just under it. Then, click download.',
  },
  {
    q: 'Which exam forms accept a 14KB signature or thumb impression?',
    a: 'Portals that ask for 10KB–20KB signatures or thumbprints—including SSC CGL/CHSL/MTS, IBPS/SBI banking exams, State PSC forms, and Police recruitments—accept a sharp 14KB JPG.',
  },
  {
    q: 'Is this 14KB photo size maker safe?',
    a: 'Yes! We use client-side processing, meaning your photos are compressed directly inside your browser and never uploaded to our servers. Your privacy is 100% guaranteed.',
  },
];

export default function PhotoSize14kbPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: '14KB Photo Size', url: '/tools/14kb-photo-size' },
  ];

  const articleHtml = (
    <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">
          Why 14KB is a Safe Midpoint for Exam Signatures &amp; Thumbprints
        </h2>
        <p className="mb-3">
          Many Indian recruitment portals enforce strict upload windows such as <strong>10KB to 20KB</strong> for signatures, left thumb impressions, or small ID stamps. Choosing <strong>14KB</strong> keeps your file comfortably above the 10KB floor (avoiding &quot;file size too small&quot; errors) and well below the 20KB ceiling.
        </p>
        <p>
          Our browser-based engine removes unnecessary camera EXIF metadata and optimizes JPEG quantization locally, preserving dark ink strokes against a clean white background.
        </p>
      </section>

      <section>
        <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
          Common Portals Accepting 14KB JPG Files
        </h2>
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2 px-3 font-semibold text-gray-800">Exam / Portal</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Document</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Allowed Limit</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Tip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">SSC (CGL / CHSL / GD / MTS)</td>
                <td className="py-2 px-3">Signature</td>
                <td className="py-2 px-3">10 KB – 20 KB</td>
                <td className="py-2 px-3">Use black or dark blue pen on plain white paper</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">IBPS / SBI / RRB Banking</td>
                <td className="py-2 px-3">Signature</td>
                <td className="py-2 px-3">10 KB – 20 KB</td>
                <td className="py-2 px-3">Crop tight around ink before compressing</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">State PSC &amp; Police Forms</td>
                <td className="py-2 px-3">Signature / Thumbprint</td>
                <td className="py-2 px-3">5 KB – 20 KB</td>
                <td className="py-2 px-3">Shoot in daylight to avoid grey shadows</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-gray-50 border border-gray-200 rounded-md p-4">
        <h3 className="font-bold text-gray-900 mb-2">Quick Tips for Crisp 14KB Output</h3>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li><strong>Avoid shadowed backgrounds:</strong> Gray paper shadows eat up KB budget that should go to crisp ink edges.</li>
          <li><strong>Crop out empty margins:</strong> Tight cropping gives your signature larger visible text inside the same 14KB limit.</li>
          <li><strong>Check format before uploading:</strong> Most exam portals only accept <code>.jpg</code> / <code>.jpeg</code> files, not PNG or WebP.</li>
        </ul>
      </section>
    </div>
  );

  return (
    <ExactKbPage
      targetKb={14}
      title="14KB Photo Size Maker"
      description="Resize your photo or signature to exactly 14KB for specific exam portals."
      breadcrumbs={breadcrumbs}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={articleHtml}
    />
  );
}
