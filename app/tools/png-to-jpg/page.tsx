import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { PngToJpgConverter } from '@/components/tool-ui/PngToJpgConverter';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'PNG to JPG Converter - Convert PNG to JPG Online Free | SizeSnap',
  description:
    'Convert PNG and WebP images to lightweight JPG format online. Custom background fill for transparency, adjustable quality slider, batch conversion, and 1-click ZIP download. 100% private.',
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/png-to-jpg',
  },
  openGraph: {
    title: 'PNG to JPG Converter - Convert PNG to JPG Online Free | SizeSnap',
    description:
      'Fast client-side PNG to JPG conversion with transparency background fill controls and bulk ZIP download.',
    url: 'https://www.sizesnap.in/tools/png-to-jpg',
  },
};

const RELATED_SLUGS = [
  'jpg-to-png',
  'bulk-image-resizer',
  'compress-image',
  'reduce-image-size-in-kb',
  'image-to-pdf',
  'passport-photo-maker',
];

const FAQS = [
  {
    q: 'Why convert PNG to JPG?',
    a: 'PNG files are often 3x to 10x larger than JPGs because PNG preserves lossless data. Converting to JPG drastically reduces file size for websites, emails, and government upload forms (like SSC, UPSC, and passport applications).',
  },
  {
    q: 'What happens to transparent backgrounds in PNG when converted to JPG?',
    a: 'JPEG format does not support transparency. SizeSnap allows you to select a background fill color (default pure white or black) so that transparent areas do not turn into dark or ugly black boxes.',
  },
  {
    q: 'Can I convert multiple PNG files at the same time?',
    a: 'Yes. You can upload dozens of PNG images, adjust the JPEG quality and background color once, and convert all of them simultaneously with a single click. Download individually or as a single ZIP archive.',
  },
  {
    q: 'Is my data secure and private?',
    a: 'All conversions happen 100% locally in your web browser using HTML5 Canvas. Your photos never leave your device.',
  },
];

export default function PngToJpgPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': 'https://www.sizesnap.in/tools/png-to-jpg#webapp',
        name: 'SizeSnap PNG to JPG Converter',
        url: 'https://www.sizesnap.in/tools/png-to-jpg',
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript. Requires HTML5.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        featureList: [
          'High-speed PNG to JPG conversion',
          'Custom background color for transparency fill',
          'Adjustable JPEG compression quality slider',
          'Batch conversion with 1-click ZIP export',
          '100% Client-side browser privacy',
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
            name: 'PNG to JPG',
            item: 'https://www.sizesnap.in/tools/png-to-jpg',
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
        name: 'How to Convert PNG to JPG Online Free',
        description: 'Convert heavy PNG images to compact JPGs with custom transparency background fill in batch.',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Upload PNG Files',
            text: 'Drag and drop or browse to select your PNG or WebP images.',
            position: 1,
          },
          {
            '@type': 'HowToStep',
            name: 'Set Background & Quality',
            text: 'Choose white or custom background fill for transparent areas and adjust JPEG quality level.',
            position: 2,
          },
          {
            '@type': 'HowToStep',
            name: 'Convert & Download',
            text: 'Click Convert to JPG. Download single JPG files or get all images together in a ZIP file.',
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
          <span className="text-gray-800 font-semibold">PNG to JPG</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                PNG to JPG Converter Online
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Convert heavy PNG images to compact JPGs in seconds. Choose background color for transparent pixels, configure compression quality, and download individual JPGs or packed in a ZIP file.
              </p>
            </div>

            <PngToJpgConverter />

            <div className="bg-white p-4 rounded-[4px] border border-gray-200">
              <span className="text-xs font-bold text-gray-800 block mb-2">
                Frequently Paired Tools:
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  prefetch={false}
                  href="/tools/jpg-to-png"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  JPG to PNG →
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
                  href="/tools/reduce-image-size-in-kb"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Reduce Image in KB →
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
                  <span className="text-[11px] text-gray-500">Processed entirely in browser</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Alpha Fill Control</span>
                  <span className="text-[11px] text-gray-500">No ugly black backgrounds</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">ZIP Download</span>
                  <span className="text-[11px] text-gray-500">Batch download in one archive</span>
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
