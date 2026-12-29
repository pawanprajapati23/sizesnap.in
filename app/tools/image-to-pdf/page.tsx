import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { ImageToPdfConverter } from '@/components/tool-ui/ImageToPdfConverter';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield, FileCheck } from 'lucide-react';
import { KbTargetPills } from '@/components/KbTargetPills';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

export const metadata: Metadata = {
  title: 'Image to PDF Converter — JPG to PDF Free (Clear)',
  description:
    'Convert JPG, PNG & WebP photos to clean PDF free in seconds. Combine multiple images, pick A4 size, zero watermark, 100% private in browser.',
  keywords: [
    'convert jpg to pdf',
    'image to pdf',
    'change jpg to pdf',
    'pic to pdf converter',
    'image convert pdf',
    'photo convert in pdf',
    'picture convert to pdf',
    'pic into pdf',
    'image file convert to pdf',
    'pdf image',
    'convert into pdf',
    'jpegs to pdf',
    'images into pdf',
    'photos into pdf',
    'pics to pdf',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/image-to-pdf',
  },
  openGraph: {
    title: 'Image to PDF Converter - Convert JPG & PNG to PDF Free | SizeSnap',
    description:
      'Merge multiple pictures into one clean PDF document without limits, watermarks, or server uploads.',
    url: 'https://www.sizesnap.in/tools/image-to-pdf',
  },
};

const RELATED_SLUGS = [
  'compress-pdf',
  'pdf-to-images',
  'passport-photo-maker',
  'compress-image',
  'reduce-image-size-in-kb',
  'merge-pdf',
];

const FAQS = [
  {
    q: 'How do I convert multiple pictures into a single PDF file?',
    a: 'Click "Select Images" or drag all your JPG, PNG, and WebP photos into the upload box. Arrange the page order using the up and down arrow buttons, pick your preferred page size (A4, Letter, or Fit Image) and margin, then click "Convert to PDF" to download immediately.',
  },
  {
    q: 'Are my uploaded documents and photos safe?',
    a: 'Absolutely. SizeSnap converts images to PDF 100% client-side inside your browser’s local sandbox using WebAssembly and canvas rendering. Your files are never sent over the internet or saved to any cloud storage.',
  },
  {
    q: 'Can I reorder the sequence of pages before creating the PDF?',
    a: 'Yes. Each uploaded image displays its assigned page number with accessible Move Up and Move Down buttons. The final PDF will match your arranged sequence precisely.',
  },
  {
    q: 'Which paper size should I select for printing in India and Europe?',
    a: 'Standard A4 is the default and universally accepted format across India, Europe, and Asia for government forms, visa applications, and office printers. For North American documents, select US Letter.',
  },
  {
    q: 'Can I convert WebP images or transparent PNG logos to PDF?',
    a: 'Yes. SizeSnap automatically translates WebP and alpha PNG images into clean PDF-compliant image streams without distortion or corrupted backgrounds.',
  },
];

export default function ImageToPdfPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': 'https://www.sizesnap.in/tools/image-to-pdf#webapp',
        name: 'SizeSnap Image to PDF Converter',
        url: 'https://www.sizesnap.in/tools/image-to-pdf',
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript. Requires HTML5.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        featureList: [
          'Convert multiple JPG, PNG, and WebP images to a single PDF',
          'Drag-and-drop page reordering',
          'Standard A4, US Letter, and Fit-Image page size options',
          'Optional target KB size limits (under 100KB, 200KB, 500KB)',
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
            name: 'PDF Tools',
            item: 'https://www.sizesnap.in/pdf-tools',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Image to PDF',
            item: 'https://www.sizesnap.in/tools/image-to-pdf',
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
        name: 'How to Convert Images to PDF Online Free',
        description: 'Combine and convert multiple JPG, JPEG, and PNG images into a clean PDF document.',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Upload Photos',
            text: 'Drop or select one or multiple JPG, PNG, or WebP images.',
            position: 1,
          },
          {
            '@type': 'HowToStep',
            name: 'Arrange Pages & Set Margins',
            text: 'Reorder pages using the arrow buttons and customize page size (A4 / Letter).',
            position: 2,
          },
          {
            '@type': 'HowToStep',
            name: 'Convert & Download PDF',
            text: 'Click Convert to PDF. Your file is compiled locally in your browser for instant download.',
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
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <Link prefetch={false} href="/#directory" className="hover:text-[#414FA8] font-medium transition-colors">
            PDF Tools
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">Image to PDF</span>
        </nav>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Header Box */}
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                Image to PDF Converter Online
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Combine multiple JPG, JPEG, PNG, and WebP images into a single professional PDF document. Reorder pages, select A4 or Letter sizes, and download directly in your browser.
              </p>
            </div>

            {/* Quick PDF Target KB Presets Network */}
            <KbTargetPills type="pdf" />

            {/* Interactive Image to PDF Converter Engine */}
            <ImageToPdfConverter />

            {/* Featured Snippet Table: Standard PDF Document Sizes */}
            <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-[#414FA8]" />
                Standard Document Page Sizes &amp; DPI Resolution Chart for PDF
              </h2>
              <p className="text-xs text-gray-600 mb-4">
                Official physical dimensions and print resolutions (300 DPI) for document compilation and printing.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border border-gray-200 rounded">
                  <thead className="bg-gray-50 text-gray-700 font-semibold border-b border-gray-200">
                    <tr>
                      <th className="p-3">Paper Format</th>
                      <th className="p-3">Millimeters (mm)</th>
                      <th className="p-3">Inches (in)</th>
                      <th className="p-3">Pixel Dimensions (300 DPI)</th>
                      <th className="p-3">Standard Usage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-600">
                    <tr className="hover:bg-gray-50/50">
                      <td className="p-3 font-bold text-gray-900">A4 Document (Standard)</td>
                      <td className="p-3 font-semibold text-[#414FA8]">210 × 297 mm</td>
                      <td className="p-3">8.27 × 11.69 in</td>
                      <td className="p-3 font-semibold">2480 × 3508 px</td>
                      <td className="p-3">Govt Forms, Marksheets, Resumes</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="p-3 font-bold text-gray-900">US Letter (North America)</td>
                      <td className="p-3 font-semibold text-[#414FA8]">216 × 279 mm</td>
                      <td className="p-3">8.50 × 11.00 in</td>
                      <td className="p-3 font-semibold">2550 × 3300 px</td>
                      <td className="p-3">US Visa, Academic Portfolios</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="p-3 font-bold text-gray-900">US Legal</td>
                      <td className="p-3 font-semibold text-[#414FA8]">216 × 356 mm</td>
                      <td className="p-3">8.50 × 14.00 in</td>
                      <td className="p-3 font-semibold">2550 × 4200 px</td>
                      <td className="p-3">Affidavits, Agreements, Deeds</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="p-3 font-bold text-gray-900">Fit to Image (Original)</td>
                      <td className="p-3 font-semibold text-emerald-700">Auto (100% Native)</td>
                      <td className="p-3">Dynamic</td>
                      <td className="p-3 font-semibold text-emerald-700">Zero Crop Loss</td>
                      <td className="p-3">Receipts, Invoices, Artwork</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
                <span className="text-[11px] text-gray-500">
                  Tip: Use the pills above to compress your generated PDF to exact KB size (under 140KB / 100KB).
                </span>
                <WhatsAppShareButton
                  title="Free Image to PDF Converter (SizeSnap)"
                  url="https://www.sizesnap.in/tools/image-to-pdf"
                />
              </div>
            </div>

            {/* Sister Tools Shortcut Links */}
            <div className="bg-white p-4 rounded-[4px] border border-gray-200">
              <span className="text-xs font-bold text-gray-800 block mb-2">
                Related PDF &amp; Document Utilities:
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  prefetch={false}
                  href="/tools/compress-pdf"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Compress PDF →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/pdf-to-images"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  PDF to Images →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/passport-photo-maker"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Passport Photo Maker →
                </Link>
              </div>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-[4px] border border-gray-200 text-xs text-gray-700">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Lock className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">100% Private</span>
                  <span className="text-[11px] text-gray-500">Processed locally on your device</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Multiple Page Sizes</span>
                  <span className="text-[11px] text-gray-500">A4, US Letter, Legal &amp; Auto</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Drag &amp; Reorder</span>
                  <span className="text-[11px] text-gray-500">Custom sequential page numbers</span>
                </div>
              </div>
            </div>

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">
                  Related PDF &amp; Image Tools
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                  {relatedTools.map((relTool) => (
                    <ToolButton key={relTool.id} tool={relTool} />
                  ))}
                </div>
              </div>
            )}

            {/* FAQ Section */}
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

          {/* Desktop Right Sidebar */}
          <div className="w-full lg:col-span-4 xl:col-span-3">
            <Sidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
