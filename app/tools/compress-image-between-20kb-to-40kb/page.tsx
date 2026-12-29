import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ExactKbPage } from '@/components/templates/ExactKbPage';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Compress Image 20KB to 40KB — JPG Photo Resizer',
  description:
    'Convert photo to 20KB–40KB JPG online free (safe 30KB midpoint). Sharp, no blur for RRB Railway, Police, SSC & exam forms (20 se 40kb kaise banaye).',
  keywords: [
    'photo convert into 20 kb to 40 kb jpg',
    'compress image between 20kb to 40kb',
    '20kb to 40kb photo size',
    'resize photo 20kb to 40kb',
    '20 to 40 kb photo converter',
    'compress photo 20 to 40 kb jpg',
    'rrb photo 20kb to 40kb',
    'photo ko 20 se 40 kb kaise banaye',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/compress-image-between-20kb-to-40kb',
  },
  openGraph: {
    title: 'Compress Image 20KB to 40KB — JPG Photo Resizer',
    description:
      'Convert photo strictly between 20KB and 40KB JPG free with safe 30KB midpoint. 100% private in browser.',
    url: 'https://www.sizesnap.in/tools/compress-image-between-20kb-to-40kb',
    type: 'website',
  },
};

const RELATED_SLUGS = [
  'compress-image-to-20kb',
  'compress-image-to-30kb',
  'compress-image-to-40kb',
  'compress-image-between-20kb-to-50kb',
  'passport-photo-maker',
  'reduce-image-size-in-kb',
];

const FAQS = [
  {
    q: 'How do I convert a photo between 20KB to 40KB JPG online for free?',
    a: 'Upload your JPG, JPEG, or PNG photo above. The target is preset to 30KB — the exact safe midpoint inside the 20KB–40KB bracket — so your file is never rejected as too small or too large.',
  },
  {
    q: 'Photo ko 20KB se 40KB ke beech kaise banaye (20 से 40 KB कैसे बनाएं)?',
    a: 'SizeSnap par apni photo upload karein. Target size pehle se 30KB set hai jo 20KB aur 40KB ke bilkul beech me rehta hai. Instant download par click karke Railway, Police ya SSC portal par bina error upload karein.',
  },
  {
    q: 'Why is 30KB recommended for 20KB–40KB form uploads?',
    a: 'Uploading a file at 39.9KB or 20.1KB can fail due to slight byte rounding on government portals. Targeting 30KB gives you a comfortable 10KB buffer on both sides while keeping facial details sharp.',
  },
  {
    q: 'Is my photo uploaded to any server?',
    a: 'No. All resizing and JPEG compression runs 100% locally inside your web browser. Your personal photos never leave your device.',
  },
];

export default function CompressImageBetween20KbTo40KbPage() {
  return (
    <ExactKbPage
      targetKb={30}
      title="Compress Image Between 20KB to 40KB (Safe 30KB JPG)"
      description="Convert photos and signatures strictly between 20KB and 40KB JPG online free. Preset to the safe 30KB midpoint for instant acceptance on exam portals."
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Compress Image', url: '/compress-image' },
        { name: 'Between 20KB to 40KB', url: '/tools/compress-image-between-20kb-to-40kb' },
      ]}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={
        <div className="space-y-6 text-gray-700 leading-relaxed text-sm">
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2 border-b border-gray-100 pb-2">
              Why Choose the Safe 30KB Target for 20KB–40KB Portals?
            </h2>
            <p>
              Several Indian recruitment and university portals require candidate photos or scanned documents strictly between <strong>20 KB and 40 KB</strong> in JPG format. Setting the target to <strong>30 KB</strong> places your output right at the golden midpoint, preventing both <em>&quot;file size too small&quot;</em> and <em>&quot;file size exceeds 40KB&quot;</em> errors.
            </p>
          </section>

          <section className="overflow-x-auto border border-gray-200 rounded-md">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="py-2.5 px-3 font-semibold text-gray-800">Portal / Use Case</th>
                  <th className="py-2.5 px-3 font-semibold text-gray-800">Required Limit</th>
                  <th className="py-2.5 px-3 font-semibold text-gray-800">Safe Preset</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-2.5 px-3 font-medium text-gray-900">RRB Railway Signature / Photo</td>
                  <td className="py-2.5 px-3">10 KB – 40 KB / 20–50 KB</td>
                  <td className="py-2.5 px-3 font-semibold text-emerald-700">30 KB JPG</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-medium text-gray-900">State PSC &amp; Teaching Forms</td>
                  <td className="py-2.5 px-3">20 KB – 40 KB</td>
                  <td className="py-2.5 px-3 font-semibold text-emerald-700">30 KB JPG</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-medium text-gray-900">Bank Thumb Impression / Hand Decl.</td>
                  <td className="py-2.5 px-3">20 KB – 50 KB</td>
                  <td className="py-2.5 px-3 font-semibold text-emerald-700">30 KB JPG</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="bg-indigo-50/50 border border-indigo-100 rounded-md p-4">
            <h3 className="text-sm font-bold text-gray-900 mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#414FA8]" />
              Hindi Quick Guide (20KB से 40KB फोटो कैसे बनाएं)
            </h3>
            <p className="text-xs sm:text-sm text-gray-700">
              ऊपर अपनी फोटो या सिग्नेचर अपलोड करें — साइज पहले से <strong>30KB</strong> सेट है जो 20KB और 40KB के बिल्कुल बीच में है। बस <strong>Download</strong> पर क्लिक करें और सीधे फॉर्म में अपलोड करें।
            </p>
          </section>

          <section className="bg-emerald-50/60 border border-emerald-200 rounded p-4 text-emerald-950 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm">
              <strong>100% Browser Private:</strong> Your photo stays on your device — zero server upload, zero watermark.
            </p>
          </section>

          <div className="flex flex-wrap gap-2 text-xs pt-1">
            <Link prefetch={false} href="/tools/compress-image-to-20kb" className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 font-medium text-gray-700 hover:text-[#414FA8] hover:border-[#414FA8]">
              Exact 20KB <ArrowRight className="h-3 w-3" />
            </Link>
            <Link prefetch={false} href="/tools/compress-image-to-40kb" className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 font-medium text-gray-700 hover:text-[#414FA8] hover:border-[#414FA8]">
              Exact 40KB <ArrowRight className="h-3 w-3" />
            </Link>
            <Link prefetch={false} href="/tools/compress-image-between-20kb-to-50kb" className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 font-medium text-gray-700 hover:text-[#414FA8] hover:border-[#414FA8]">
              20KB–50KB Range <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      }
    />
  );
}
