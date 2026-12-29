import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { ImageToWebpConverter } from '@/components/tool-ui/ImageToWebpConverter';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Convert Image to WebP - Convert JPG & PNG to WebP Online Free | SizeSnap',
  description:
    'Convert JPG, PNG, and other images to next-gen WebP format online for free. Reduce file size up to 70% with high visual fidelity. Batch convert multiple files and download as a single ZIP archive.',
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/image-to-webp',
  },
  openGraph: {
    title: 'Convert Image to WebP - Convert JPG & PNG to WebP Online Free | SizeSnap',
    description:
      'Next-generation WebP image conversion online with quality control and bulk ZIP export.',
    url: 'https://www.sizesnap.in/tools/image-to-webp',
  },
};

const RELATED_SLUGS = [
  'image-to-avif',
  'jpg-to-png',
  'png-to-jpg',
  'compress-image',
  'reduce-image-size-in-kb',
  'bulk-image-resizer',
];

const FAQS = [
  {
    q: 'Why should I convert my images to WebP format?',
    a: 'WebP provides superior lossless and lossy compression for web graphics and photos. WebP images are typically 26% smaller than PNGs and 25-34% smaller than comparable JPEGs at equivalent visual quality, improving website loading speed and PageSpeed scores.',
  },
  {
    q: 'Do all modern browsers support WebP?',
    a: 'Yes. All modern browsers including Google Chrome, Apple Safari (iOS & macOS), Mozilla Firefox, Microsoft Edge, and Opera natively support WebP.',
  },
  {
    q: 'Can I convert multiple images to WebP at once?',
    a: 'Yes. You can select or drop multiple JPG or PNG images, adjust the WebP quality level once, convert all of them in batch, and download them individually or packed in a single ZIP file.',
  },
  {
    q: 'Are my private photos uploaded to a remote server?',
    a: 'No. All conversions happen entirely in your browser using HTML5 Canvas. Your files are never sent over the internet.',
  },
];

export default function ImageToWebpPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': 'https://www.sizesnap.in/tools/image-to-webp#webapp',
        name: 'SizeSnap Image to WebP Converter',
        url: 'https://www.sizesnap.in/tools/image-to-webp',
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript. Requires HTML5.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        featureList: [
          'Next-gen WebP conversion with up to 70% compression savings',
          'Batch convert multiple JPG and PNG files',
          'One-click ZIP archive export',
          '100% Client-side browser processing',
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.sizesnap.in/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Image Tools',
            item: 'https://www.sizesnap.in/#directory',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Image to WebP',
            item: 'https://www.sizesnap.in/tools/image-to-webp',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
      {
        '@type': 'HowTo',
        name: 'How to Convert Image to WebP Online Free',
        description: 'Convert JPG, JPEG, and PNG images into modern, lightweight WebP files in batch.',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Upload Photos',
            text: 'Select or drag-and-drop your JPG, JPEG, or PNG images.',
            position: 1,
          },
          {
            '@type': 'HowToStep',
            name: 'Adjust WebP Quality',
            text: 'Set your preferred compression quality (default 85% recommended for web).',
            position: 2,
          },
          {
            '@type': 'HowToStep',
            name: 'Download WebP Files',
            text: 'Click Convert to WebP and download individual files or a combined ZIP archive.',
            position: 3,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <Link prefetch={false} href="/#directory" className="hover:text-[#414FA8] font-medium transition-colors">
            Image Tools
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">Image to WebP</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                Convert Image to WebP Online
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Convert JPG, PNG, and GIF images to next-gen WebP format. Shrink image file sizes without noticeable quality loss, convert in batch, and download as a ZIP file.
              </p>
            </div>

            <ImageToWebpConverter />

            <div className="bg-white p-4 rounded-[4px] border border-gray-200">
              <span className="text-xs font-bold text-gray-800 block mb-2">
                Frequently Paired Conversion Tools:
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  prefetch={false}
                  href="/tools/image-to-avif"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Image to AVIF →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/compress-image"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Compress Image →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/bulk-image-resizer"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Bulk Image Resizer →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-[4px] border border-gray-200 text-xs text-gray-700">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Lock className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">100% Private</span>
                  <span className="text-[11px] text-gray-500">Processed locally in browser</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Up to 70% Smaller</span>
                  <span className="text-[11px] text-gray-500">Next-gen web compression</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">ZIP Export</span>
                  <span className="text-[11px] text-gray-500">1-click bulk batch download</span>
                </div>
              </div>
            </div>

            {relatedTools.length > 0 && (
              <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">
                  Related Conversion Tools
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                  {relatedTools.map((relTool) => (
                    <ToolButton key={relTool.id} tool={relTool} />
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                <HelpCircle className="h-4 w-4 text-[#414FA8]" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3.5">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-800 mb-1">
                      {faq.q}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full lg:col-span-4 xl:col-span-3">
            <Sidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
