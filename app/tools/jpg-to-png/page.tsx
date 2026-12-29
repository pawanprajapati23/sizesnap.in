import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { JpgToPngConverter } from '@/components/tool-ui/JpgToPngConverter';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'JPG to PNG Converter - Convert JPG to Lossless PNG Online Free | SizeSnap',
  description:
    'Convert JPG, JPEG, and WebP images to high-quality PNG format online. Batch convert multiple files, download individual PNGs or as a single ZIP archive. 100% private in browser.',
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/jpg-to-png',
  },
  openGraph: {
    title: 'JPG to PNG Converter - Convert JPG to Lossless PNG Online Free | SizeSnap',
    description:
      'Fast, free, and batch client-side conversion from JPG to PNG without quality degradation.',
    url: 'https://www.sizesnap.in/tools/jpg-to-png',
  },
};

const RELATED_SLUGS = [
  'png-to-jpg',
  'bulk-image-resizer',
  'compress-image',
  'resize-image-pixel',
  'image-to-pdf',
  'reduce-image-size-in-kb',
];

const FAQS = [
  {
    q: 'Why should I convert JPG to PNG?',
    a: 'PNG is a lossless image format. Converting to PNG allows you to edit or save graphics, logos, screenshots, and text graphics repeatedly without introducing JPEG compression artifacts or color smearing.',
  },
  {
    q: 'Does converting JPG to PNG create transparency?',
    a: 'No. Original JPG files do not possess an alpha transparency channel. The resulting PNG retains the exact pixel colors of the original JPG with full lossless color depth.',
  },
  {
    q: 'Can I convert multiple JPG images at once?',
    a: 'Yes. SizeSnap lets you select or drop multiple JPG photos, convert all of them simultaneously in your browser, and download them individually or packed in a convenient ZIP file.',
  },
  {
    q: 'Are my private photos uploaded to a cloud server?',
    a: 'No. All image processing takes place completely within your web browser using HTML5 Canvas technology. No images are sent over the network or saved on remote servers.',
  },
];

export default function JpgToPngPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': 'https://www.sizesnap.in/tools/jpg-to-png#webapp',
        name: 'SizeSnap JPG to PNG Converter',
        url: 'https://www.sizesnap.in/tools/jpg-to-png',
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript. Requires HTML5.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        featureList: [
          'Lossless JPG to PNG conversion',
          'Batch convert multiple files simultaneously',
          'One-click ZIP archive export',
          '100% Client-side privacy protection',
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
            name: 'JPG to PNG',
            item: 'https://www.sizesnap.in/tools/jpg-to-png',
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
        name: 'How to Convert JPG to PNG Online Free',
        description: 'Convert JPG, JPEG, and WebP images to lossless PNG format in batch without quality loss.',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Upload JPG Files',
            text: 'Drag and drop or browse to select one or multiple JPG or JPEG files.',
            position: 1,
          },
          {
            '@type': 'HowToStep',
            name: 'Batch Convert to PNG',
            text: 'Click Convert to PNG. The conversion is processed instantly inside your web browser.',
            position: 2,
          },
          {
            '@type': 'HowToStep',
            name: 'Download PNG or ZIP',
            text: 'Download individual lossless PNG files or click Download All as ZIP for 1-click archiving.',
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
          <span className="text-gray-800 font-semibold">JPG to PNG</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                JPG to PNG Converter Online
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Easily convert JPG, JPEG, and WebP images into lossless PNG format. Select multiple photos, convert in batch, and download individual PNGs or as a single ZIP archive.
              </p>
            </div>

            <JpgToPngConverter />

            <div className="bg-white p-4 rounded-[4px] border border-gray-200">
              <span className="text-xs font-bold text-gray-800 block mb-2">
                Frequently Paired Tools:
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  prefetch={false}
                  href="/tools/png-to-jpg"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  PNG to JPG →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/bulk-image-resizer"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Bulk Image Resizer →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/compress-image"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Compress Image →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-[4px] border border-gray-200 text-xs text-gray-700">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Lock className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">100% Client-Side</span>
                  <span className="text-[11px] text-gray-500">Fast local browser conversion</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Batch Processing</span>
                  <span className="text-[11px] text-gray-500">Convert multiple images together</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">ZIP Export</span>
                  <span className="text-[11px] text-gray-500">1-click bulk archive download</span>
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
