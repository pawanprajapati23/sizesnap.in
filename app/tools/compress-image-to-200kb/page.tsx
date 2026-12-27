import React from 'react';
import type { Metadata } from 'next';
import { ExactKbPage } from '@/components/templates/ExactKbPage';

export const metadata: Metadata = {
  title: 'Compress Image to 200KB Online Free (Under 200 KB JPG) | SizeSnap',
  description:
    'Compress photo and signature to exact 200KB online for free. Ideal for NTA UGC NET, SSC, GATE, and banking exams. 100% private, no watermark.',
  keywords: [
    'compress image to 200kb',
    'image compressor to 200kb',
    'photo size 200kb',
    'reduce image size to 200kb',
    'compress photo under 200 kb',
    'nta photo size 200kb',
    'compress jpeg under 200kb',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/compress-image-to-200kb',
  },
};

const RELATED_SLUGS = [
  'compress-image-to-100kb',
  'compress-image-to-50kb',
  'compress-image-to-20kb',
  'compress-image-to-10kb',
  'reduce-image-size-in-kb',
  'compress-image',
];

const FAQS = [
  {
    q: 'How do I compress an image to under 200KB online?',
    a: 'Upload your JPG, JPEG, or PNG image into SizeSnap 200KB compressor. The tool automatically compresses your image to under 200KB in seconds while preserving clarity. Click Download to save.',
  },
  {
    q: 'Why do NTA and SSC portals enforce a 200KB upper limit?',
    a: 'NTA exams (UGC NET, JEE, NEET) and SSC portals require candidate passport photographs to be between 10KB and 200KB. Files over 200KB are automatically blocked by the upload validator.',
  },
  {
    q: 'Does compressing to 200KB affect facial details or ear visibility?',
    a: 'No. At 200KB, image pixels have full fidelity to clearly show facial biometric features, eyes, and ears as required by government exam guidelines.',
  },
  {
    q: 'Are my exam photographs uploaded to any server?',
    a: 'No. SizeSnap executes 100% client-side in your browser. Your photos never leave your smartphone or computer.',
  },
];

export default function CompressTo200kbPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'Compress to 200KB', url: '/tools/compress-image-to-200kb' },
  ];

  const articleHtml = (
    <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">
          Why 200KB is the Standard Ceiling for NTA &amp; University Portals
        </h2>
        <p className="mb-3">
          Major testing agencies such as the <strong>National Testing Agency (NTA)</strong>, state admission boards, and scholarship portals commonly set a <strong>200 KB upper cap</strong> for passport photographs, postcard photos, and scanned ID proofs. Smartphone camera shots often weigh 3MB to 8MB, triggering instant upload errors.
        </p>
        <p>
          SizeSnap compresses images strictly under 200KB inside your browser memory so facial details, clean white backgrounds, and printed text stay sharp without sending private files to external servers.
        </p>
      </section>

      <section>
        <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
          Common Uses for a 200KB JPG Image
        </h2>
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2 px-3 font-semibold text-gray-800">Portal / Document</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Typical Range</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Quality Tip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">NTA (UGC NET / NEET / JEE / CUET)</td>
                <td className="py-2 px-3">10 KB – 200 KB JPG</td>
                <td className="py-2 px-3">Keep 80% face coverage against plain white background</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">NEET Postcard Photo (4×6 in)</td>
                <td className="py-2 px-3">10 KB – 200 KB JPG</td>
                <td className="py-2 px-3">Use bright daylight so text/date stays crisp</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">Scanned Marksheet / Certificate Image</td>
                <td className="py-2 px-3">Under 200 KB JPG</td>
                <td className="py-2 px-3">Zoom in to confirm roll number &amp; seal clarity</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-gray-50 border border-gray-200 rounded-md p-4">
        <h3 className="font-bold text-gray-900 mb-2">Quick Checklist Before Uploading</h3>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li><strong>Compress original photos directly:</strong> Avoid screenshots or WhatsApp-forwarded copies that already lost detail.</li>
          <li><strong>Confirm JPG format:</strong> Many legacy portals reject PNG, HEIC, or WebP files even under 200KB.</li>
          <li><strong>Hindi tip:</strong> 200KB लिमिट वाले NTA, NEET, JEE और कॉलेज एडमिशन फॉर्म्स के लिए यह टूल बिना ब्लर किए शार्प JPG बनाता है।</li>
        </ul>
      </section>
    </div>
  );

  return (
    <ExactKbPage
      targetKb={200}
      title="Compress Image to 200KB Online Free"
      description="Compress your photo or scanned document to exact 200KB for government and university portals."
      breadcrumbs={breadcrumbs}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={articleHtml}
    />
  );
}
