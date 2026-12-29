import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { FlipImageTool } from '@/components/tool-ui/FlipImageTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Flip Image Online Free - Vertical to Horizontal Mirror Photo | SizeSnap',
  description:
    'Flip image vertical to horizontal or horizontal to vertical online for free. Mirror selfie photos horizontally or flip pictures vertically upside-down. Batch flip multiple images and download as ZIP. 100% private in browser.',
  keywords: [
    'vertical to horizontal',
    'flip image',
    'flip photo horizontally',
    'horizontal to vertical image',
    'mirror image online',
    'mirror photo online free',
    'flip image vertically',
    'flip picture upside down',
    'invert photo horizontally',
    'flip picture',
    'mirror image',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/flip-image',
  },
  openGraph: {
    title: 'Flip Image Online Free - Vertical to Horizontal Mirror Photo | SizeSnap',
    description:
      'Mirror photos horizontally or flip vertically with instant live preview and bulk ZIP download.',
    url: 'https://www.sizesnap.in/tools/flip-image',
  },
};

const RELATED_SLUGS = [
  'rotate-image',
  'crop-image',
  'resize-image-pixel',
  'passport-photo-maker',
  'reduce-image-size-in-kb',
  'bulk-image-resizer',
];

const FAQS = [
  {
    q: 'What is the difference between horizontal and vertical image flipping?',
    a: 'Horizontal flipping produces a mirror reflection (left becomes right, which is ideal for correcting inverted front-camera selfie photos). Vertical flipping turns the picture upside-down (top becomes bottom).',
  },
  {
    q: 'Can I flip multiple photos at once?',
    a: 'Yes. SizeSnap allows you to upload multiple JPG, PNG, or WebP images, toggle horizontal or vertical flip on individual photos or all photos simultaneously, and download them individually or as a single ZIP archive.',
  },
  {
    q: 'Does flipping an image decrease its resolution or quality?',
    a: 'No. The pixel data is transformed along coordinate axes without resizing or downscaling, preserving the full sharpness of the original image.',
  },
  {
    q: 'Are my pictures uploaded to any remote server?',
    a: 'No. All processing happens entirely inside your browser using HTML5 Canvas. Your photos never leave your device.',
  },
];

export default function FlipImagePage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Flip Image Online (Vertical to Horizontal)',
        url: 'https://www.sizesnap.in/tools/flip-image',
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description:
          'Free online tool to flip images vertical to horizontal or horizontal to vertical and mirror selfie photos.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.sizesnap.in',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Image Tools',
            item: 'https://www.sizesnap.in/image-tools',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Flip Image',
            item: 'https://www.sizesnap.in/tools/flip-image',
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Flip Image Vertical to Horizontal Online',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Upload Photo',
            text: 'Drop or select one or more photos (JPG, PNG, WebP).',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Flip Horizontally or Vertically',
            text: 'Click "Flip Horizontal" to mirror or "Flip Vertical" to invert upside down.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Download Flipped Image',
            text: 'Download individual flipped photos or save all as a ZIP archive.',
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
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
        <Navbar />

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
          <span className="text-gray-800 font-semibold">Flip Image</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                Flip Image Online
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Mirror photos horizontally or flip vertically with instant live preview. Fix inverted selfies or flip multiple photos at once and download as a ZIP archive.
              </p>
            </div>

            <FlipImageTool />

            <div className="bg-white p-4 rounded-[4px] border border-gray-200">
              <span className="text-xs font-bold text-gray-800 block mb-2">
                Frequently Paired Image Tools:
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  prefetch={false}
                  href="/tools/rotate-image"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Rotate Image →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/crop-image"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Crop Image →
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
                  <span className="font-semibold block text-gray-800">Mirror &amp; Flip</span>
                  <span className="text-[11px] text-gray-500">Horizontal and vertical axes</span>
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
                  Related Editing Tools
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
    </>
  );
}
