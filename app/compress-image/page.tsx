import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CategoryHubPage } from '@/components/templates/CategoryHubPage';

export const metadata: Metadata = {
  title: 'Compress Image Online | Free Fast Image Compressor | SizeSnap',
  description:
    'Free online tool to compress image size in KB without losing quality. Fast browser-side JPEG, PNG, and WebP compression for exact KB limits.',
  alternates: {
    canonical: 'https://www.sizesnap.in/compress-image',
  },
};

export default function CompressImageHubPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'Compress Image', url: '/compress-image' },
  ];

  const editorialContent = (
    <>
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
          Which Target KB Should You Pick?
        </h2>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          If your upload form asks for a range (like <strong>20KB–50KB</strong> or <strong>10KB–20KB</strong>), never aim right on the minimum or maximum edge—rounding differences between Windows, Android, and recruitment servers can cause rejection. Picking a midpoint target gives the highest acceptance rate.
        </p>
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2 px-3 font-semibold text-gray-800">Range on Form</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Safest Target</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Typical Document</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">Under 10 KB</td>
                <td className="py-2 px-3">5 KB – 8 KB</td>
                <td className="py-2 px-3">Small stamps, initials, legacy state signatures</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">10 KB – 20 KB</td>
                <td className="py-2 px-3">14 KB – 15 KB</td>
                <td className="py-2 px-3">SSC, IBPS, UPSC &amp; Police signatures / thumbprints</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">20 KB – 50 KB</td>
                <td className="py-2 px-3">35 KB – 40 KB</td>
                <td className="py-2 px-3">Passport-size candidate photographs</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">50 KB – 150 KB</td>
                <td className="py-2 px-3">100 KB – 110 KB</td>
                <td className="py-2 px-3">Handwritten declarations &amp; scanned ID cards</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
        <h2 className="text-base sm:text-lg font-bold text-gray-900">
          Why Smart Compression Beats Random Quality Sliders
        </h2>
        <p>
          Standard photo editors force you to guess a quality percentage (like 60% or 45%) and repeatedly check file properties until it fits. SizeSnap uses binary search over JPEG quantization and strips unnecessary EXIF metadata (camera tags, GPS coordinates, thumbnails) directly inside your browser—saving precious KB while keeping faces and ink sharp.
        </p>
      </section>
    </>
  );

  return (
    <CategoryHubPage
      title="Compress Image"
      description="Select from our range of image compression tools. Choose exactly how small you want your image file to be."
      breadcrumbs={breadcrumbs}
      category="Compress"
      editorialContent={editorialContent}
    />
  );
}
