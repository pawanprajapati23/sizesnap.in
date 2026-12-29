import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CategoryHubPage } from '@/components/templates/CategoryHubPage';

export const metadata: Metadata = {
  title: 'Free Image Tools | Compress, Resize & Edit Online | SizeSnap',
  description:
    'Free online image tools to compress, resize, crop, convert, and enhance pictures directly in your browser with zero server uploads.',
  alternates: {
    canonical: 'https://www.sizesnap.in/image-tools',
  },
};

export default function ImageToolsPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'Image Tools', url: '/image-tools' },
  ];

  const editorialContent = (
    <>
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
          Choosing the Right Image Format (JPG vs PNG vs WebP)
        </h2>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          Before compressing or resizing an image, picking the right file format prevents unnecessary quality loss and upload rejections on government portals, e-commerce sites, and blogs.
        </p>
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2 px-3 font-semibold text-gray-800">Format</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Best For</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Portal Acceptance</th>
                <th className="py-2 px-3 font-semibold text-gray-800">File Size Efficiency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">JPG / JPEG</td>
                <td className="py-2 px-3">Passport photos, signatures, scanned IDs</td>
                <td className="py-2 px-3">Accepted on virtually all Indian exam portals</td>
                <td className="py-2 px-3">High (ideal for 10KB–100KB targets)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">PNG</td>
                <td className="py-2 px-3">Logos, transparent backgrounds, crisp text graphics</td>
                <td className="py-2 px-3">Sometimes rejected for exam photos due to size</td>
                <td className="py-2 px-3">Low–Medium (lossless, larger files)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">WebP</td>
                <td className="py-2 px-3">Modern websites, blogs, product listings</td>
                <td className="py-2 px-3">Rarely accepted on legacy govt forms</td>
                <td className="py-2 px-3">Very High (25–35% smaller than JPG)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-gray-900">
          Practical Workflow for Clear Photos &amp; Signatures
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <li><strong>Start with natural daylight:</strong> Avoid flash glare and dark room shadows when photographing ID cards, marksheets, or signatures on white paper.</li>
          <li><strong>Crop tightly before compressing:</strong> Removing empty walls or desk background lets the compressor spend every available KB on the face or ink strokes.</li>
          <li><strong>Resize dimensions first, then hit target KB:</strong> Use exact pixel/cm tools when a portal specifies width and height (such as 3.5×4.5 cm or 200×230 px).</li>
          <li><strong>Convert to JPG last:</strong> Convert PNG/HEIC/WebP images to standard JPEG so older recruitment portals accept them without format errors.</li>
        </ol>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <Link prefetch={false} href="/exams" className="p-3.5 rounded bg-gray-50 border border-gray-200 hover:border-[#414FA8] transition-colors">
          <strong className="block text-gray-900 mb-1">1-Click Govt Exam Photo Presets →</strong>
          <span className="text-gray-600">Pre-configured KB and dimension presets for SSC, UPSC, NEET, CUET, Railway, PAN, and Driving Licence.</span>
        </Link>
        <Link prefetch={false} href="/blog/how-to-reduce-image-size-in-kb-without-losing-quality" className="p-3.5 rounded bg-gray-50 border border-gray-200 hover:border-[#414FA8] transition-colors">
          <strong className="block text-gray-900 mb-1">Read the Image Compression Guide →</strong>
          <span className="text-gray-600">Learn how quantization, EXIF metadata removal, and cropping keep compressed portraits sharp.</span>
        </Link>
      </section>
    </>
  );

  return (
    <CategoryHubPage
      title="Image Tools"
      description="All your essential image compression, resizing, format conversion, and photo editing tools in one place. Fast, local, and private."
      breadcrumbs={breadcrumbs}
      category="image"
      editorialContent={editorialContent}
    />
  );
}
