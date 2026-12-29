import React from 'react';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const ProductImageMakerTool = dynamic(
  () => import('@/components/tool-ui/ProductImageMakerTool').then((mod) => mod.ProductImageMakerTool),
  { loading: () => <div className="p-12 text-center">Loading editor...</div> }
);

export const metadata: Metadata = {
  title: 'Product Image Maker & Editor | E-commerce Seller Tools | SizeSnap',
  description: 'Resize, pad, and format product photos for Amazon, Flipkart, Meesho, and Shopify. Free client-side bulk product image factory.',
  alternates: { canonical: 'https://www.sizesnap.in/tools/product-image-maker' },
};

export default function ProductImageMakerPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Is this tool really free?',
        acceptedAnswer: { '@type': 'Answer', text: 'Yes, SizeSnap tools are completely free to use with no hidden fees.' }
      },
      {
        '@type': 'Question',
        name: 'How does the background replacement work?',
        acceptedAnswer: { '@type': 'Answer', text: 'If your image has a transparent background (like a PNG), you can select a solid background color like White or Black, and the tool will fill the transparent areas before exporting to your desired format.' }
      },
      {
        '@type': 'Question',
        name: 'Does it support bulk processing?',
        acceptedAnswer: { '@type': 'Answer', text: 'Yes, you can select and process up to 50 images at once, apply the same marketplace preset to all of them, and download the results in a single ZIP file.' }
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6 max-w-6xl mx-auto" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <Link prefetch={false} href="/ecommerce-tools" className="hover:text-[#414FA8] font-medium transition-colors">Seller Workbench</Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">Product Image Maker</span>
        </nav>

        <div className="max-w-6xl mx-auto mb-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#333333] tracking-tight mb-2">
            Product Image Factory
          </h1>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            Prepare product images for different e-commerce platforms in one workflow. Resize, pad, and check compliance entirely in your browser.
          </p>
        </div>

        <ProductImageMakerTool />

        <div className="max-w-6xl mx-auto mt-12 space-y-8 mb-8">
          <section className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Marketplace Product Photo Requirements (India &amp; Global)
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              E-commerce marketplaces reject or suppress product listings whose main photos have blurry resolution, non-white backgrounds, or wrong aspect ratios. Use the presets above to pad, center, and resize product shots to exact seller portal rules locally in your browser without uploading catalog assets.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="py-2.5 px-3 font-semibold text-gray-800">Marketplace</th>
                    <th className="py-2.5 px-3 font-semibold text-gray-800">Recommended Size</th>
                    <th className="py-2.5 px-3 font-semibold text-gray-800">Main Image Rules</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-600">
                  <tr>
                    <td className="py-2.5 px-3 font-medium text-gray-900">Amazon India / US</td>
                    <td className="py-2.5 px-3">2000 × 2000 px (1:1)</td>
                    <td className="py-2.5 px-3">Pure white (#FFFFFF) background; product should fill ~85% of the frame.</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium text-gray-900">Flipkart Seller</td>
                    <td className="py-2.5 px-3">1000 × 1000 px (min 500 px)</td>
                    <td className="py-2.5 px-3">Clean light/white backdrop; no promotional badges or watermarks on primary slot.</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium text-gray-900">Meesho Supplier</td>
                    <td className="py-2.5 px-3">1000 × 1000 px or 1200 × 1600 px</td>
                    <td className="py-2.5 px-3">Sharp lighting, consistent margin padding, JPEG/PNG under 5 MB.</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium text-gray-900">Shopify / D2C Store</td>
                    <td className="py-2.5 px-3">2048 × 2048 px (1:1 or 4:5)</td>
                    <td className="py-2.5 px-3">Uniform aspect ratio across all collection cards so grid rows align cleanly.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Is this tool really free?</h3>
                <p className="text-sm text-gray-600">Yes, SizeSnap tools are completely free to use with no hidden fees or watermarks.</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">How does the background replacement work?</h3>
                <p className="text-sm text-gray-600">If your image has a transparent background (like a PNG), you can select a solid background color like White or Black, and the tool will fill the transparent areas before exporting to your desired format. Note: This does not automatically remove complex backgrounds using AI.</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Does it support bulk processing?</h3>
                <p className="text-sm text-gray-600">Yes, you can select and process up to 50 images at once, apply the same marketplace preset to all of them, and download the results in a single ZIP file.</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">How do I shrink oversized seller photos without losing zoom quality?</h3>
                <p className="text-sm text-gray-600">After resizing and padding your product shot here, you can run high-resolution JPEGs through our 200KB or 100KB Image Compressor to keep fast mobile storefront loading while preserving crisp fabric and label details.</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
