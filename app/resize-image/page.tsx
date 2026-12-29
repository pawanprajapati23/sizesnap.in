import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CategoryHubPage } from '@/components/templates/CategoryHubPage';

export const metadata: Metadata = {
  title: 'Resize Image Online | Free Pixel, CM & Passport Resizer | SizeSnap',
  description:
    'Free online tool to resize images in pixels, cm, mm, and inches. Match official dimensions for exams, passports, visas, and social media.',
  alternates: {
    canonical: 'https://www.sizesnap.in/resize-image',
  },
};

export default function ResizeImageHubPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'Resize Image', url: '/resize-image' },
  ];

  const editorialContent = (
    <>
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
          Quick CM / Inch to Pixel Conversion Reference (200 DPI &amp; 300 DPI)
        </h2>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          Recruitment notifications often list physical sizes like <strong>3.5 × 4.5 cm</strong> or <strong>2 × 2 inches</strong>, while upload forms validate pixel dimensions. Use this reference to pick the right pixel size without stretching or distorting your face.
        </p>
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2 px-3 font-semibold text-gray-800">Standard Size</th>
                <th className="py-2 px-3 font-semibold text-gray-800">At 200 DPI</th>
                <th className="py-2 px-3 font-semibold text-gray-800">At 300 DPI</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Common Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">3.5 × 4.5 cm</td>
                <td className="py-2 px-3">276 × 354 px</td>
                <td className="py-2 px-3">413 × 531 px</td>
                <td className="py-2 px-3">Indian passport, SSC, State PSC</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">2 × 2 inch (51 × 51 mm)</td>
                <td className="py-2 px-3">400 × 400 px</td>
                <td className="py-2 px-3">600 × 600 px</td>
                <td className="py-2 px-3">US Visa, Passport Seva OCI</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">3.5 × 1.5 cm (Signature)</td>
                <td className="py-2 px-3">276 × 118 px</td>
                <td className="py-2 px-3">413 × 177 px</td>
                <td className="py-2 px-3">Standard wide signature box</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">4 × 6 inch (Postcard)</td>
                <td className="py-2 px-3">800 × 1200 px</td>
                <td className="py-2 px-3">1200 × 1800 px</td>
                <td className="py-2 px-3">NEET UG postcard photo &amp; printing</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
        <h2 className="text-base sm:text-lg font-bold text-gray-900">
          Avoiding Stretched Faces &amp; Rejected Crops
        </h2>
        <p>
          Changing width and height independently stretches a portrait and can fail automated face-detection checks on exam portals. Always crop to match the target aspect ratio first (for example, portrait 7:9 for 3.5×4.5 cm), then resize to the exact pixels or DPI requested in the official notice.
        </p>
        <p>
          Looking for exam-specific presets? Visit the <Link prefetch={false} href="/exams" className="text-[#414FA8] font-semibold hover:underline">Govt Exam Photo Resizers Hub</Link> for ready-to-use templates.
        </p>
      </section>
    </>
  );

  return (
    <CategoryHubPage
      title="Resize Image"
      description="Resize images by dimensions (pixels, cm, mm, inches) or to specific standard preset sizes."
      breadcrumbs={breadcrumbs}
      category="Resize"
      editorialContent={editorialContent}
    />
  );
}
