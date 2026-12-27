import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ExactKbPage } from '@/components/templates/ExactKbPage';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Compress Image Between 10KB to 20KB Online Free - Signature Resizer | SizeSnap',
  description:
    'Compress signature and photo between 10KB to 20KB online for free without blur. Golden 15KB midpoint target for SSC, UPSC, and government online form signatures.',
  keywords: [
    'compress image between 10kb to 20kb',
    'compress image 10kb to 20kb',
    'compress signature between 10kb to 20kb',
    'signature size 10 to 20 kb',
    '10kb to 20kb photo converter',
    'resize signature 10kb to 20kb',
    'ssc signature 10 to 20 kb',
    'upsc signature 10kb to 20kb',
    'signature resize in kb online',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/compress-image-between-10kb-to-20kb',
  },
  openGraph: {
    title: 'Compress Image Between 10KB to 20KB Online Free | SizeSnap',
    description:
      'Free online tool to compress signature and photo strictly between 10KB and 20KB for government forms. 100% private in browser.',
    url: 'https://www.sizesnap.in/tools/compress-image-between-10kb-to-20kb',
    type: 'website',
  },
};

const RELATED_SLUGS = [
  'compress-image-to-10kb',
  'compress-image-to-15kb',
  'compress-image-to-20kb',
  'generate-signature',
  'passport-photo-maker',
  'reduce-image-size-in-kb',
];

const FAQS = [
  {
    q: 'How to compress a signature between 10KB to 20KB online for free?',
    a: 'Upload your cropped signature photo into SizeSnap. The tool is pre-set to 15KB (the golden midpoint of the 10KB–20KB bracket). Click Download to save your crisp, high-contrast signature ready for submission.',
  },
  {
    q: 'Signature ko 10KB se 20KB ke beech kaise banayein (सिग्नेचर 10 से 20 KB कैसे बनाएं)?',
    a: 'SizeSnap par apni signature ki photo upload karein. Tool automatically file ko exact 15KB par compress kar deta hai jo 10KB se bada aur 20KB se chota rehta hai. Download karke aap direct form par upload kar sakte hain.',
  },
  {
    q: 'Why do exams require signatures between 10KB and 20KB?',
    a: 'Portals like SSC, UPSC, IBPS, and State PSCs mandate 10KB to 20KB because signatures are small line-art files. Anything larger wastes server bandwidth, while anything below 10KB often suffers from severe compression artifacts or unreadable strokes.',
  },
  {
    q: 'Why is 15KB recommended for signature uploads?',
    a: '15KB sits directly in the center of the allowable range. It prevents "File too small (<10KB)" errors and "File too large (>20KB)" errors caused by browser rounding during file upload.',
  },
];

export default function CompressImageBetween10KbTo20KbPage() {
  return (
    <ExactKbPage
      targetKb={15}
      title="Compress Image Between 10KB to 20KB Online Free"
      description="Resize your signature and photos strictly between 10KB and 20KB. Pre-set to 15KB to guarantee 100% acceptance on SSC, UPSC, Banking, and Police recruitment forms without losing stroke clarity."
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Compress Image', url: '/compress-image' },
        { name: 'Between 10KB to 20KB', url: '/tools/compress-image-between-10kb-to-20kb' },
      ]}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={
        <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-base sm:text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-3">
              Why 10KB to 20KB is the Golden Standard for Official Signatures
            </h2>
            <p className="mb-3">
              Across most Indian recruitment portals, uploaded signatures must land strictly between <strong>10 KB and 20 KB</strong>. A file at 9.8KB triggers &quot;file too small&quot;, while 20.4KB triggers &quot;file too large&quot;. Targeting <strong>15KB</strong> puts your file comfortably in the middle so browser rounding never causes a rejection.
            </p>
            <p>
              SizeSnap strips camera EXIF tags locally inside your browser and tunes JPEG compression so dark ink strokes stay sharp on a clean white background.
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
              Major Exams Using the 10KB – 20KB Signature Rule
            </h2>
            <div className="overflow-x-auto border border-gray-200 rounded-md">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="py-2 px-3 font-semibold text-gray-800">Exam / Board</th>
                    <th className="py-2 px-3 font-semibold text-gray-800">Accepted Range</th>
                    <th className="py-2 px-3 font-semibold text-gray-800">Ink / Paper Tip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-2 px-3 font-medium text-gray-900">SSC (CGL / CHSL / MTS / GD)</td>
                    <td className="py-2 px-3">10 KB – 20 KB JPG</td>
                    <td className="py-2 px-3">Black or dark blue pen, horizontal sign</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-medium text-gray-900">IBPS / SBI / RBI Banking</td>
                    <td className="py-2 px-3">10 KB – 20 KB JPG</td>
                    <td className="py-2 px-3">No ALL-CAPS signatures allowed</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-medium text-gray-900">State PSC &amp; Police Portals</td>
                    <td className="py-2 px-3">10 KB – 20 KB JPG</td>
                    <td className="py-2 px-3">Plain unruled white paper, tight crop</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-indigo-50/50 border border-indigo-100 rounded-md p-4 text-xs sm:text-sm">
            <strong>Hindi Quick Tip (सिग्नेचर 10KB–20KB कैसे बनाएं):</strong> सादे सफेद कागज़ पर साफ साइन करें, क्रॉप करें और ऊपर अपलोड कर दें। यह टूल ऑटोमैटिकली <strong>15KB</strong> सेट करके रखता है ताकि &quot;too small&quot; या &quot;too large&quot; एरर बिल्कुल न आए।
          </section>
        </div>
      }
    />
  );
}
