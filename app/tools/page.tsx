import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ToolDirectory } from '@/components/ToolDirectory';
import { getServerToolDirectoryData } from '@/lib/tool-directory-data';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'All Image & PDF Tools | SizeSnap Free Online Utilities',
  description:
    'Browse our complete collection of free, client-side tools for compressing, resizing, and converting images and PDFs. 100% secure with no file uploads.',
  alternates: {
    canonical: 'https://www.sizesnap.in/tools',
  },
};

export default function ToolsDirectoryPage() {
  const { popularTools, categorizedTools } = getServerToolDirectoryData();
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
      { '@type': 'ListItem', position: 2, name: 'All Tools', item: 'https://www.sizesnap.in/tools' },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
        <Navbar />

        <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6 max-w-7xl mx-auto" aria-label="Breadcrumb">
            <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3 text-gray-400" />
            <span className="text-gray-800 font-semibold">All Tools</span>
          </nav>

          <div className="max-w-7xl mx-auto text-center mb-8">
             <h1 className="text-2xl sm:text-3xl font-bold text-[#333333] tracking-tight mb-2">
                SizeSnap Tools Directory
              </h1>
              <p className="text-sm text-gray-600 max-w-2xl mx-auto">
                Explore our full suite of free, privacy-first web utilities. Compress, resize, convert, and edit your images and PDFs entirely inside your browser. No server uploads.
              </p>
          </div>

          <ToolDirectory popularTools={popularTools} categorizedTools={categorizedTools} hideHeroHeading />

          <section className="max-w-7xl mx-auto mt-10 bg-white p-5 sm:p-8 rounded-[4px] border border-gray-200 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                How SizeSnap Tools Are Organized
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed max-w-4xl">
                Every utility listed above runs locally inside your browser—there is no signup, watermark, or backend upload queue. To help you finish tasks faster, tools are grouped by real-world workflow rather than generic file extensions.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded border border-gray-200 bg-gray-50/70 space-y-1.5">
                <h3 className="font-bold text-gray-900">Govt Exam &amp; ID Formatting</h3>
                <p className="text-gray-600 leading-relaxed">
                  Exact-KB photo &amp; signature compressors (5KB–200KB), passport templates, and name/date overlays built for Indian recruitment portals.
                </p>
                <Link prefetch={false} href="/exams" className="inline-block text-[#414FA8] font-semibold hover:underline pt-1">
                  Open Exam Presets →
                </Link>
              </div>
              <div className="p-4 rounded border border-gray-200 bg-gray-50/70 space-y-1.5">
                <h3 className="font-bold text-gray-900">PDF &amp; Academic Utilities</h3>
                <p className="text-gray-600 leading-relaxed">
                  Compress marksheets under 100KB–140KB, merge or unlock Aadhaar/bank PDFs safely, and calculate CGPA, SGPA, percentages, and 75% attendance.
                </p>
                <Link prefetch={false} href="/pdf-tools" className="inline-block text-[#414FA8] font-semibold hover:underline pt-1">
                  Browse PDF Tools →
                </Link>
              </div>
              <div className="p-4 rounded border border-gray-200 bg-gray-50/70 space-y-1.5">
                <h3 className="font-bold text-gray-900">Daily Business &amp; Device Tools</h3>
                <p className="text-gray-600 leading-relaxed">
                  Generate GST invoices, rent receipts, salary slips, UPI QR codes, Indian tax estimates, and quick browser-based display or speed checks.
                </p>
                <Link prefetch={false} href="/blog" className="inline-block text-[#414FA8] font-semibold hover:underline pt-1">
                  Read How-To Guides →
                </Link>
              </div>
            </div>
          </section>

        </main>

        <Footer />
      </div>
    </>
  );
}
