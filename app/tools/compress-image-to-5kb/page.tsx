import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ExactKbPage } from '@/components/templates/ExactKbPage';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Compress Image to 5KB Online Free - 5KB Signature & Photo Maker | SizeSnap',
  description:
    'Compress photo and signature to exact 5KB online for free without blur. Lightweight 5KB JPG resizer for online portals, exam forms, and signatures. 100% private.',
  keywords: [
    'compress image to 5kb',
    'compress photo to 5kb',
    'resize image to 5kb',
    '5kb photo size',
    '5kb signature resize',
    'signature under 5kb',
    'reduce image size to 5kb',
    '5 kb photo converter',
    'photo ko 5kb me kaise convert kare',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/compress-image-to-5kb',
  },
  openGraph: {
    title: 'Compress Image to 5KB Online Free - 5KB Photo & Signature Maker | SizeSnap',
    description:
      'Free online tool to compress image and signature to exact 5KB or under without losing stroke clarity. Ideal for portal submissions.',
    url: 'https://www.sizesnap.in/tools/compress-image-to-5kb',
    type: 'website',
  },
};

const RELATED_SLUGS = [
  'compress-image-to-10kb',
  'compress-image-to-12kb',
  'compress-image-to-15kb',
  'compress-image-to-20kb',
  'generate-signature',
  'reduce-image-size-in-kb',
];

const FAQS = [
  {
    q: 'How to compress an image or signature to 5KB online for free?',
    a: 'Upload your photo or signature into SizeSnap. Target size is pre-configured to 5KB. Our client-side algorithm optimizes dimensions and color quantization to generate a clean, legible 5KB JPG.',
  },
  {
    q: 'Signature ko 5KB me kaise banayein (सिग्नेचर 5KB कैसे बनाएं)?',
    a: 'SizeSnap par apni signature upload karein. Tool automatically extra bytes remove karke aur stroke sharpness preserve karte hue exact 5KB ka bana dega. "Download" par click karke turant save karein.',
  },
  {
    q: 'Will my signature remain legible at 5KB?',
    a: 'Yes. SizeSnap uses specialized thresholding for signatures that ensures black pen strokes stand out clearly against white backgrounds without compression pixelation.',
  },
  {
    q: 'Is my upload safe and secure?',
    a: '100% private. All processing takes place locally in your web browser. No files are uploaded to any server or cloud database.',
  },
];

export default function CompressImageTo5KbPage() {
  return (
    <ExactKbPage
      targetKb={5}
      title="Compress Image to 5KB Online Free"
      description="Compress your photo, stamp, or signature to exact 5KB online without losing readability. Ideal for online exam portals, judicial recruitment, and government forms requiring small file sizes."
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Compress Image', url: '/compress-image' },
        { name: 'Compress to 5KB', url: '/tools/compress-image-to-5kb' },
      ]}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={
        <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-base sm:text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-3">
              How to Compress Signatures Down to 5KB Without Blurriness
            </h2>
            <p className="mb-3">
              Certain state recruitment portals, judicial court services, high court clerk forms, and scholarship boards enforce ultra-strict upload caps of <strong>Max 5 KB to 10 KB</strong> for signatures, initials, and rubber stamps.
            </p>
            <p>
              When shrinking a smartphone photo (2MB–5MB) down to 5KB, naive compressors smear black ink into grey blocks. SizeSnap strips invisible EXIF metadata first and carefully balances resolution and JPEG quality inside your browser so strokes remain dark, readable, and compliant.
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
              Recommended Setup Before Compressing to 5KB
            </h2>
            <div className="overflow-x-auto border border-gray-200 rounded-md">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="py-2 px-3 font-semibold text-gray-800">Step</th>
                    <th className="py-2 px-3 font-semibold text-gray-800">Best Practice</th>
                    <th className="py-2 px-3 font-semibold text-gray-800">Why It Matters at 5KB</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-2 px-3 font-medium text-gray-900">1. Paper &amp; Ink</td>
                    <td className="py-2 px-3">Plain unruled white paper, thick black pen</td>
                    <td className="py-2 px-3">Ruled lines and faint ink waste scarce JPEG bytes</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-medium text-gray-900">2. Tight Crop</td>
                    <td className="py-2 px-3">Leave only 3–5 mm margin around ink</td>
                    <td className="py-2 px-3">Prevents blurry tiny signatures after resizing</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-medium text-gray-900">3. Bright Light</td>
                    <td className="py-2 px-3">Capture near a window without flash glare</td>
                    <td className="py-2 px-3">Clean white backgrounds compress much smaller</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-indigo-50/50 border border-indigo-100 rounded-md p-4 text-xs sm:text-sm">
            <strong>Hindi Quick Tip (सिग्नेचर को 5KB कैसे बनाएं):</strong> सादे सफेद कागज़ पर मोटे काले पेन से साइन करके अच्छी रोशनी में फोटो लें और चारों तरफ से क्रॉप कर लें। ऊपर अपलोड करने पर SizeSnap बिना सर्वर पर भेजे आपका साइन 5KB से नीचे साफ JPG में तैयार कर देगा।
          </section>
        </div>
      }
    />
  );
}
