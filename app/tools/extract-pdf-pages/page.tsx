import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { ExtractPdfPagesTool } from '@/components/tool-ui/ExtractPdfPagesTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Extract PDF Pages - Save PDF Pages Online Free | SizeSnap',
  description:
    'Extract specific pages or page ranges from any PDF document into a new PDF or download each page separately in a ZIP archive. Fast, free, 100% private in browser.',
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/extract-pdf-pages',
  },
  openGraph: {
    title: 'Extract PDF Pages - Save PDF Pages Online Free | SizeSnap',
    description:
      'Save selected pages from a PDF document into a separate PDF file or ZIP archive without server uploads.',
    url: 'https://www.sizesnap.in/tools/extract-pdf-pages',
  },
};

const RELATED_SLUGS = [
  'delete-pdf-pages',
  'split-pdf',
  'merge-pdf',
  'rotate-pdf',
  'compress-pdf',
  'pdf-to-images',
];

const FAQS = [
  {
    q: 'How do I extract specific pages from a PDF document?',
    a: 'Upload your PDF to SizeSnap. Click on the visual cards of the pages you want or type custom page ranges (such as "1-3, 5"). Choose whether to merge them into one new PDF or download each page separately as a ZIP file, then click Extract.',
  },
  {
    q: 'Does extracting pages affect document quality or text searchability?',
    a: 'Not at all. SizeSnap copies the underlying vector page streams without rasterization. Text remains selectable, search works normally, and vector illustrations stay crisp.',
  },
  {
    q: 'Can I extract each page as its own individual PDF file?',
    a: 'Yes. Switch the mode to "Separate Pages (ZIP)". SizeSnap will create a separate 1-page PDF for every selected page and package them inside a single downloadable ZIP archive.',
  },
  {
    q: 'Is my PDF uploaded to any external server?',
    a: 'No. SizeSnap runs completely client-side in your browser using WebAssembly. Your documents are never uploaded to any remote server.',
  },
];

export default function ExtractPdfPagesPage() {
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
          <span className="text-gray-800 font-semibold">Extract PDF Pages</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                Extract PDF Pages Online
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Extract selected pages or custom ranges from your PDF into a brand-new PDF or save each page as an individual PDF inside a ZIP archive.
              </p>
            </div>

            <ExtractPdfPagesTool />

            <div className="bg-white p-4 rounded-[4px] border border-gray-200">
              <span className="text-xs font-bold text-gray-800 block mb-2">
                Frequently Paired PDF Tools:
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  prefetch={false}
                  href="/tools/delete-pdf-pages"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Delete PDF Pages →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/split-pdf"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Split PDF →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/merge-pdf"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Merge PDF →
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
                  <span className="font-semibold block text-gray-800">1 PDF or ZIP</span>
                  <span className="text-[11px] text-gray-500">Combined or separate outputs</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Lossless Vector</span>
                  <span className="text-[11px] text-gray-500">Original fonts &amp; text preserved</span>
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
