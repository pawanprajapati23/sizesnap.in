import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ExactKbPage } from '@/components/templates/ExactKbPage';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Compress Image 50KB to 100KB — JPG Photo Resizer',
  description:
    'Convert photo to 50KB–100KB JPG online free (safe 75KB midpoint). No blur for IBPS declaration, scholarship, passport & govt portals (50 se 100kb kaise banaye).',
  keywords: [
    'photo compress 50 to 100 kb',
    '50 to 100 kb photo size',
    '50 to 100 kb photo size jpg',
    'compress image between 50kb to 100kb',
    'resize photo 50kb to 100kb online',
    '50kb to 100kb photo converter',
    'ibps handwritten declaration 50 to 100 kb',
    'photo ko 50 se 100 kb kaise banaye',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/compress-image-between-50kb-to-100kb',
  },
  openGraph: {
    title: 'Compress Image 50KB to 100KB — JPG Photo Resizer',
    description:
      'Convert photo or handwritten declaration strictly between 50KB and 100KB JPG free with safe 75KB midpoint. 100% private in browser.',
    url: 'https://www.sizesnap.in/tools/compress-image-between-50kb-to-100kb',
    type: 'website',
  },
};

const RELATED_SLUGS = [
  'compress-image-to-50kb',
  'compress-image-to-100kb',
  'compress-image-to-150kb',
  'handwritten-declaration-resizer',
  'jpg-to-kb',
  'reduce-image-size-in-kb',
];

const FAQS = [
  {
    q: 'How do I compress a photo between 50KB to 100KB JPG online?',
    a: 'Upload your JPG, PNG, or WebP image above. SizeSnap presets the target to 75KB — right at the safe center of 50KB to 100KB — preserving razor-sharp faces, handwriting, and seals.',
  },
  {
    q: 'Photo ko 50KB se 100KB ke beech kaise banaye (50 से 100 KB कैसे बनाएं)?',
    a: 'SizeSnap par apni photo ya handwritten declaration upload karein. Target pehle se 75KB set hai jo 50KB se bada aur 100KB se chhota rehta hai. Download par click karke seedha IBPS, SBI ya Scholarship portal par upload karein.',
  },
  {
    q: 'Which Indian portals strictly require 50KB to 100KB JPG files?',
    a: 'IBPS PO/Clerk and SBI handwritten declarations, several state scholarship portals, Aadhaar/e-KYC document uploads, and postgraduate college admission forms commonly enforce a 50KB–100KB file limit.',
  },
  {
    q: 'Will my handwritten declaration text remain readable at 75KB?',
    a: 'Yes! 75KB provides plenty of resolution for dark ink handwriting on white paper. Crop tight margins around your text before downloading for maximum clarity.',
  },
];

export default function CompressImageBetween50KbTo100KbPage() {
  return (
    <ExactKbPage
      targetKb={75}
      title="Compress Image Between 50KB to 100KB (Safe 75KB JPG)"
      description="Resize photos, handwritten declarations, and scanned IDs strictly between 50KB and 100KB JPG online free. Preset to the safe 75KB midpoint with zero blur."
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Compress Image', url: '/compress-image' },
        { name: 'Between 50KB to 100KB', url: '/tools/compress-image-between-50kb-to-100kb' },
      ]}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={
        <div className="space-y-6 text-gray-700 leading-relaxed text-sm">
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2 border-b border-gray-100 pb-2">
              50KB to 100KB Safe Compression Guide (75KB Midpoint)
            </h2>
            <p>
              Banking forms (IBPS/SBI handwritten declarations), scholarship portals, and university applications frequently mandate JPG files strictly between <strong>50 KB and 100 KB</strong>. Targeting <strong>75 KB</strong> guarantees crisp text and faces while maintaining a 25KB safety margin from both boundaries.
            </p>
          </section>

          <section className="overflow-x-auto border border-gray-200 rounded-md">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="py-2.5 px-3 font-semibold text-gray-800">Document Type</th>
                  <th className="py-2.5 px-3 font-semibold text-gray-800">Allowed Range</th>
                  <th className="py-2.5 px-3 font-semibold text-gray-800">Best Safe Target</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-2.5 px-3 font-medium text-gray-900">IBPS / SBI Handwritten Declaration</td>
                  <td className="py-2.5 px-3">50 KB – 100 KB</td>
                  <td className="py-2.5 px-3 font-semibold text-emerald-700">75 KB JPG</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-medium text-gray-900">State Scholarship &amp; University Photo</td>
                  <td className="py-2.5 px-3">50 KB – 100 KB</td>
                  <td className="py-2.5 px-3 font-semibold text-emerald-700">75 KB JPG</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-medium text-gray-900">Scanned ID / Admit Card Copy</td>
                  <td className="py-2.5 px-3">50 KB – 100 KB</td>
                  <td className="py-2.5 px-3 font-semibold text-emerald-700">75 KB JPG</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="bg-indigo-50/50 border border-indigo-100 rounded-md p-4">
            <h3 className="text-sm font-bold text-gray-900 mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#414FA8]" />
              Hindi Quick Guide (50KB से 100KB फोटो कैसे बनाएं)
            </h3>
            <p className="text-xs sm:text-sm text-gray-700">
              ऊपर अपनी फोटो या handwritten declaration अपलोड करें — टारगेट पहले से <strong>75KB</strong> सेट है। कुछ ही सेकंड में बिना ब्लर के शार्प JPG डाउनलोड करें और सीधे IBPS, SBI या स्कॉलरशिप पोर्टल पर अपलोड करें।
            </p>
          </section>

          <section className="bg-emerald-50/60 border border-emerald-200 rounded p-4 text-emerald-950 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm">
              <strong>Zero Server Upload:</strong> All compression runs locally in your browser so your private documents never leave your device.
            </p>
          </section>

          <div className="flex flex-wrap gap-2 text-xs pt-1">
            <Link prefetch={false} href="/tools/compress-image-to-50kb" className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 font-medium text-gray-700 hover:text-[#414FA8] hover:border-[#414FA8]">
              Exact 50KB <ArrowRight className="h-3 w-3" />
            </Link>
            <Link prefetch={false} href="/tools/compress-image-to-100kb" className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 font-medium text-gray-700 hover:text-[#414FA8] hover:border-[#414FA8]">
              Exact 100KB <ArrowRight className="h-3 w-3" />
            </Link>
            <Link prefetch={false} href="/tools/compress-image-to-150kb" className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 font-medium text-gray-700 hover:text-[#414FA8] hover:border-[#414FA8]">
              Exact 150KB <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      }
    />
  );
}
