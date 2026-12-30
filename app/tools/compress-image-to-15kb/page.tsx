import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ExactKbPage } from '@/components/templates/ExactKbPage';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Resize Image to 15KB Online Free — 15KB Photo & Signature Size',
  description:
    'Photo size reduce to 15 KB or resize signature to exact 15KB JPG free in 1 click (photo ko 15kb kaise banaye). Sharp, no blur for SSC, UPSC & UP Police. 100% private.',
  keywords: [
    'resize image to 15kb',
    'photo resizer 15kb',
    'photo size reduce to 15 kb',
    '15 kb photo size',
    '15kb photo size',
    'compress image to 15kb',
    'reduce image size in 15kb',
    '15 kb photo size jpg',
    '15 kb converter',
    'photo ko 15kb kaise banaye',
    'signature resize 15kb',
    'compress photo to 15kb online',
    'ssc signature 15kb',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/compress-image-to-15kb',
    languages: {
      'en-IN': 'https://www.sizesnap.in/tools/compress-image-to-15kb',
      'hi-IN': 'https://www.sizesnap.in/hi/tools/compress-image-to-15kb',
      'x-default': 'https://www.sizesnap.in/tools/compress-image-to-15kb',
    },
  },
  openGraph: {
    title: 'Resize Image to 15KB Online Free — 15KB Photo & Signature Resizer | SizeSnap',
    description:
      'Reduce photo or signature size to exact 15KB JPG online free without losing quality. Ideal 15 KB photo converter for SSC, UPSC & UP Police forms.',
    url: 'https://www.sizesnap.in/tools/compress-image-to-15kb',
    type: 'website',
  },
};

const RELATED_SLUGS = [
  'compress-image-to-10kb',
  'compress-image-to-12kb',
  'compress-image-to-13kb',
  '14kb-photo-size',
  'compress-image-to-20kb',
  'reduce-image-size-in-kb',
  'generate-signature',
  'passport-photo-maker',
];

const FAQS = [
  {
    q: 'How to resize an image or signature to exact 15KB online for free?',
    a: 'Upload your photo or signature by dragging it into SizeSnap. The target size is preset to 15KB. Our client-side compression engine automatically balances pixel resolution and quantization tables to generate an exact 15KB JPG without blur.',
  },
  {
    q: 'Photo ya signature ko 15KB me kaise convert karein (फोटो या सिग्नेचर को 15KB कैसे बनाएं)?',
    a: 'SizeSnap par apni photo ya signature upload karein. Target size 15KB pehle se set hai. Tool automatically extra bytes remove karke aur contrast clear rakhte hue file ko exact 15KB ka bana dega. Aap turant "Download" par click karke save kar sakte hain.',
  },
  {
    q: 'Why is 15KB considered the safest target for government exam signatures?',
    a: 'Most government portals like SSC (CGL, CHSL, MTS, GD), UPSC OTR, State Police, and Banking (IBPS/SBI) mandate signatures between 10KB and 20KB. Choosing 15KB places your file right at the golden midpoint, ensuring 100% acceptance without file size rejection.',
  },
  {
    q: 'Will my signature become blurry or unreadable at 15KB?',
    a: 'No. SizeSnap uses ink stroke edge sharpening tailored specifically for signatures on white backgrounds. For the sharpest result, crop tightly around your signature before compressing.',
  },
  {
    q: 'Is it safe to upload personal identity photos and signatures to SizeSnap?',
    a: 'SizeSnap is 100% private. All processing runs locally inside your browser via HTML5 Canvas. Your sensitive documents never leave your device and are never uploaded to any remote server.',
  },
];

export default function CompressTo15kbPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'Compress to 15KB', url: '/tools/compress-image-to-15kb' },
  ];

  const articleHtml = (
    <div className="space-y-8 text-gray-700 leading-relaxed text-sm">
      <section>
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">
          Photo Size Reduce to 15 KB (15KB Photo &amp; Signature Resizer Online)
        </h2>
        <p className="mb-3">
          When applying for competitive examinations and public recruitment drives, online portals strictly mandate: <em>&quot;Signature must be between 10KB and 20KB&quot;</em>. Choosing a <strong>15 KB photo size</strong> puts your JPG right at the exact midpoint so portals never reject your upload for being too small or too large.
        </p>
        <p>
          <strong>SizeSnap&apos;s 15KB Photo Resizer</strong> reduces 3MB–8MB smartphone camera photos down to an exact <strong>14 KB – 15 KB JPG</strong> while preserving dark ink strokes, sharp facial outlines, and zero pixelation.
        </p>
      </section>

      <section className="bg-[#F8FAFC] border border-slate-200/80 rounded-md p-4 sm:p-5">
        <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-[#414FA8]" />
          Step-by-Step: How to Reduce Image Size in 15KB
        </h3>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
          <li>
            <strong>Select Photo or Signature:</strong> Drag and drop your JPG, PNG, or WebP image into the tool above.
          </li>
          <li>
            <strong>Target Preset:</strong> Target is preset to <strong>15 KB</strong>.
          </li>
          <li>
            <strong>Instant Optimization:</strong> The browser engine adjusts quantization tables and dimensions in milliseconds.
          </li>
          <li>
            <strong>Download:</strong> Click <strong>Download</strong> to save your 15KB file directly.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-3">
          Which Indian Govt Exams Accept 15KB Photo or Signature?
        </h2>
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2.5 px-3 font-semibold text-gray-800">Exam / Portal</th>
                <th className="py-2.5 px-3 font-semibold text-gray-800">Document</th>
                <th className="py-2.5 px-3 font-semibold text-gray-800">Allowed Range</th>
                <th className="py-2.5 px-3 font-semibold text-gray-800">Best Safe Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2.5 px-3 font-medium text-gray-900">SSC CGL / CHSL / GD / MTS</td>
                <td className="py-2.5 px-3">Signature</td>
                <td className="py-2.5 px-3">10 KB – 20 KB</td>
                <td className="py-2.5 px-3 font-semibold text-emerald-700">15 KB JPG</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-medium text-gray-900">UP Police Constable / SI</td>
                <td className="py-2.5 px-3">Signature</td>
                <td className="py-2.5 px-3">5 KB – 20 KB</td>
                <td className="py-2.5 px-3 font-semibold text-emerald-700">15 KB JPG</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-medium text-gray-900">IBPS / SBI / RBI Banking</td>
                <td className="py-2.5 px-3">Signature</td>
                <td className="py-2.5 px-3">10 KB – 20 KB</td>
                <td className="py-2.5 px-3 font-semibold text-emerald-700">15 KB JPG</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-medium text-gray-900">RRB Railway (NTPC / Group D)</td>
                <td className="py-2.5 px-3">Signature</td>
                <td className="py-2.5 px-3">10 KB – 40 KB</td>
                <td className="py-2.5 px-3 font-semibold text-emerald-700">15 KB JPG</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs sm:text-sm text-gray-600 bg-indigo-50/50 border border-indigo-100 rounded p-3">
          <strong>Hindi Quick Guide (फोटो को 15KB कैसे बनाएं):</strong> ऊपर अपना फोटो या सिग्नेचर अपलोड करें — साइज पहले से <strong>15KB</strong> सेट है। कुछ ही सेकंड में बिना ब्लर के शार्प JPG तैयार हो जाएगी, जिसे आप सीधे डाउनलोड करके <Link prefetch={false} href="/exams/up-police-photo-resizer" className="text-[#414FA8] font-semibold underline">UP Police</Link>, SSC, UPSC या Railway फॉर्म में अपलोड कर सकते हैं।
        </p>
      </section>

      <section className="bg-emerald-50/60 border border-emerald-200 rounded p-4 text-emerald-950">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
          <div className="space-y-1.5 text-xs sm:text-sm">
            <h4 className="font-bold text-emerald-900">Zero Cloud Uploads: 100% Private</h4>
            <p className="leading-relaxed">
              Your signature and photos remain strictly on your local device. We never store, transmit, or process your files on remote servers.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 rounded border border-gray-200 bg-gray-50/50">
        <h4 className="font-bold text-gray-900 text-sm mb-2.5">
          Related Target Presets:
        </h4>
        <div className="flex flex-wrap gap-2 text-xs">
          <Link
            prefetch={false}
            href="/tools/compress-image-to-10kb"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 font-medium text-gray-700 hover:text-[#414FA8] hover:border-[#414FA8] transition-colors"
          >
            Compress to 10KB <ArrowRight className="h-3 w-3" />
          </Link>
          <Link
            prefetch={false}
            href="/tools/compress-image-to-12kb"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 font-medium text-gray-700 hover:text-[#414FA8] hover:border-[#414FA8] transition-colors"
          >
            Compress to 12KB <ArrowRight className="h-3 w-3" />
          </Link>
          <Link
            prefetch={false}
            href="/tools/14kb-photo-size"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 font-medium text-gray-700 hover:text-[#414FA8] hover:border-[#414FA8] transition-colors"
          >
            14KB Photo Size Maker <ArrowRight className="h-3 w-3" />
          </Link>
          <Link
            prefetch={false}
            href="/tools/compress-image-to-20kb"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 font-medium text-gray-700 hover:text-[#414FA8] hover:border-[#414FA8] transition-colors"
          >
            Compress to 20KB <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </section>
    </div>
  );

  return (
    <ExactKbPage
      targetKb={15}
      title="Resize Image to 15KB Online Free — 15KB Photo Resizer & Signature Maker"
      description="Reduce photo or signature size to exact 15 KB JPG online free without blur. Ideal 15KB photo size converter for SSC, UPSC, IBPS & UP Police forms."
      breadcrumbs={breadcrumbs}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={articleHtml}
    />
  );
}
