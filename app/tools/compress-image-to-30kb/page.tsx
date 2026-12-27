import React from 'react';
import type { Metadata } from 'next';
import { ExactKbPage } from '@/components/templates/ExactKbPage';

export const metadata: Metadata = {
  title: 'Compress Image to 30KB Online Free (30KB Photo Size) | SizeSnap',
  description:
    'Compress photo or signature to exact 30KB online free. Perfect 30KB JPG resizer (jpg30kb) for PAN Card (NSDL/UTIITSL), CUET, SSC & IBPS applications.',
  keywords: [
    'compress image to 30kb',
    'image compressor to 30kb',
    '30kb photo size',
    'jpg30kb',
    'photo size 30kb',
    'pan card signature 30kb',
    'reduce image size to 30kb',
    'signature resize 30kb',
    'compress photo under 30 kb',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/compress-image-to-30kb',
  },
  openGraph: {
    title: 'Compress Image to 30KB Online Free (30KB Photo Size) | SizeSnap',
    description:
      'Compress photo or signature to exact 30KB online free for PAN Card, CUET, SSC & IBPS forms. 100% browser-side privacy.',
    url: 'https://www.sizesnap.in/tools/compress-image-to-30kb',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compress Image to 30KB Online Free | SizeSnap',
    description:
      'Instant 30KB photo & signature compressor for PAN Card, CUET & bank exam portals.',
  },
};

const RELATED_SLUGS = [
  'compress-image-to-20kb',
  'compress-image-to-50kb',
  '14kb-photo-size',
  'pan-card-photo-resizer',
  'reduce-image-size-in-kb',
  'compress-image',
];

const FAQS = [
  {
    q: 'How do I compress a photo or signature to 30KB online?',
    a: 'Upload your photo into SizeSnap 30KB Compressor. The target is preset to 30KB. The tool balances image dimensions and quality until the resulting file is safely under 30KB. Download instantly in one click.',
  },
  {
    q: 'Which portals require signatures and photos under 30KB?',
    a: 'Protean (NSDL) and UTIITSL online PAN card portals mandate signatures strictly under 30 KB. Bank recruitment portals (IBPS PO/Clerk, SBI) and railway boards also enforce 10KB–30KB ceilings.',
  },
  {
    q: 'Will my signature stroke remain clear at 30KB?',
    a: 'Yes. SizeSnap enhances ink-to-paper contrast while stripping unnecessary camera metadata, ensuring your signature stroke remains dark and legible.',
  },
  {
    q: 'Is my signature safe from misuse?',
    a: 'Yes, 100%. Processing is executed exclusively inside your browser memory. Your signature image is never sent to or saved on external servers.',
  },
];

export default function CompressTo30kbPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'Compress to 30KB', url: '/tools/compress-image-to-30kb' },
  ];

  const articleHtml = (
    <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">
          Why 30KB is Crucial for PAN Card &amp; Bank Exams
        </h2>
        <p className="mb-3">
          Online PAN card applications on Protean (formerly NSDL) and UTIITSL require candidate signatures in JPEG format weighing <strong>under 30 KB</strong>. Banking recruitment portals (IBPS, SBI, RBI), railway boards, and university admission sites also commonly specify 10KB–30KB limits for signatures and smaller passport photos.
        </p>
        <p>
          SizeSnap removes heavy EXIF metadata (camera model, GPS, exposure tags — often 5KB–8KB by itself) so your entire 30KB budget goes strictly to facial detail or dark signature strokes.
        </p>
      </section>

      <section>
        <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
          Portals &amp; Document Types Suited for 30KB JPG
        </h2>
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2 px-3 font-semibold text-gray-800">Portal / Exam</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Document</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Typical KB Limit</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">NSDL / Protean PAN Card</td>
                <td className="py-2 px-3">Photo &amp; Signature</td>
                <td className="py-2 px-3">Under 50 KB / Under 30 KB</td>
                <td className="py-2 px-3">Verify final pixel size (e.g. 200 DPI) on portal</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">UTIITSL PAN Card</td>
                <td className="py-2 px-3">Photo &amp; Signature</td>
                <td className="py-2 px-3">Under 30 KB</td>
                <td className="py-2 px-3">213×213 px photo; 600 DPI recommended for sign</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">RRB Railway &amp; State Exams</td>
                <td className="py-2 px-3">Signature</td>
                <td className="py-2 px-3">10 KB – 40 KB</td>
                <td className="py-2 px-3">30KB stays safely inside both bounds</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-gray-50 border border-gray-200 rounded-md p-4">
        <h3 className="font-bold text-gray-900 mb-2">Common Upload Errors &amp; Quick Fixes</h3>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li><strong>&quot;Invalid file format&quot;:</strong> Ensure your downloaded file ends in <code>.jpg</code> (never rename a PDF or HEIC manually).</li>
          <li><strong>Photo looks cropped on portal:</strong> Crop to the required passport ratio (3.5×4.5 cm or square) before compressing to 30KB.</li>
          <li><strong>Always double-check official notice:</strong> Recruitment portals can update pixel/KB rules per cycle.</li>
        </ul>
      </section>
    </div>
  );

  return (
    <ExactKbPage
      targetKb={30}
      title="Compress Image to 30KB Online Free"
      description="Compress your photo or signature to exact 30KB for PAN Card and government exam portals."
      breadcrumbs={breadcrumbs}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={articleHtml}
    />
  );
}
