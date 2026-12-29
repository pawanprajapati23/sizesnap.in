import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { MergePdfTool } from '@/components/tool-ui/MergePdfTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Merge PDF - Combine PDF Files Online Free | SizeSnap',
  description:
    'Merge multiple PDF documents into one single PDF file online. Reorder pages and files with simple arrow buttons, preserve bookmarks and fonts, and download instantly. 100% private in browser.',
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/merge-pdf',
  },
  openGraph: {
    title: 'Merge PDF - Combine PDF Files Online Free | SizeSnap',
    description:
      'Combine multiple PDF files into one clean document without size limits or server uploads.',
    url: 'https://www.sizesnap.in/tools/merge-pdf',
  },
};

const RELATED_SLUGS = [
  'split-pdf',
  'compress-pdf',
  'image-to-pdf',
  'pdf-to-images',
  'reduce-image-size-in-kb',
  'compress-image',
];

const FAQS = [
  {
    q: 'How do I merge multiple PDF files into one document?',
    a: 'Upload two or more PDF files using the upload zone or file picker. Arrange their order using the Move Up and Move Down buttons, then click "Merge PDF Files" to download your combined PDF immediately.',
  },
  {
    q: 'Can I reorder the sequence of documents before merging?',
    a: 'Yes. Each document displays its original page count and position number with accessible up and down arrows. SizeSnap binds them together strictly according to your selected sequence.',
  },
  {
    q: 'Are my confidential documents uploaded to any remote server?',
    a: 'No. SizeSnap runs the merging engine locally inside your browser using WebAssembly. Your documents never touch external servers or cloud storage.',
  },
  {
    q: 'Will bookmarks, vector text, and hyperlinks be preserved?',
    a: 'Yes. Unlike rasterizing tools that turn PDFs into flat images, SizeSnap copies pure PDF vector page streams, preserving sharp vector fonts, links, and original page geometry.',
  },
];

export default function MergePdfPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />

      <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <Link prefetch={false} href="/#directory" className="hover:text-[#414FA8] font-medium transition-colors">
            PDF Tools
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">Merge PDF</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                Merge PDF Files Online
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Combine two or more PDF files into a single organized document. Reorder files with one click, retain crisp vector fonts, and download directly in your browser.
              </p>
            </div>

            <MergePdfTool />

            <div className="bg-white p-4 rounded-[4px] border border-gray-200">
              <span className="text-xs font-bold text-gray-800 block mb-2">
                Frequently Paired PDF Tools:
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  prefetch={false}
                  href="/tools/split-pdf"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Split PDF →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/compress-pdf"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Compress PDF →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/image-to-pdf"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Image to PDF →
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
                  <span className="text-[11px] text-gray-500">Merged locally on your machine</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Vector Preservation</span>
                  <span className="text-[11px] text-gray-500">Crisp fonts &amp; selectable text</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Unlimited Files</span>
                  <span className="text-[11px] text-gray-500">No restrictions or watermarks</span>
                </div>
              </div>
            </div>

            {relatedTools.length > 0 && (
              <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">
                  Related PDF Tools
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
