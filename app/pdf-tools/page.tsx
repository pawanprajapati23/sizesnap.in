import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CategoryHubPage } from '@/components/templates/CategoryHubPage';

export const metadata: Metadata = {
  title: 'Free PDF Tools | Compress, Merge & Convert PDF | SizeSnap',
  description:
    'Free online PDF tools to compress, merge, split, rotate, unlock, and sign PDF documents directly in your browser. 100% private and secure.',
  alternates: {
    canonical: 'https://www.sizesnap.in/pdf-tools',
  },
};

export default function PdfToolsPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'PDF Tools', url: '/pdf-tools' },
  ];

  const editorialContent = (
    <>
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
          Common PDF File Size Limits in India (Job, Bank &amp; Scholarship Portals)
        </h2>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          Government portals, universities, and e-filing websites restrict PDF attachments to save bandwidth and storage. Knowing the typical target for each document type helps you avoid repeated upload failures.
        </p>
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2 px-3 font-semibold text-gray-800">Document Type</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Typical Portal Limit</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Recommended Tool</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">10th / 12th Marksheet &amp; Caste Certificate</td>
                <td className="py-2 px-3">100 KB – 200 KB</td>
                <td className="py-2 px-3"><Link prefetch={false} href="/tools/compress-pdf-140kb" className="text-[#414FA8] hover:underline">Compress PDF to 140KB</Link></td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">Multi-page Scan (Aadhaar + Degree + Resume)</td>
                <td className="py-2 px-3">300 KB – 500 KB</td>
                <td className="py-2 px-3"><Link prefetch={false} href="/tools/compress-pdf-300kb" className="text-[#414FA8] hover:underline">Compress PDF to 300KB</Link></td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">Combined Application Pack</td>
                <td className="py-2 px-3">Under 1 MB – 2 MB</td>
                <td className="py-2 px-3"><Link prefetch={false} href="/tools/merge-pdf" className="text-[#414FA8] hover:underline">Merge PDF Online</Link></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-gray-900">
          Why Browser-Side PDF Processing Matters for Sensitive Records
        </h2>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          Documents such as e-Aadhaar PDFs, PAN acknowledgements, bank statements, salary slips, and university degrees contain private personal numbers. Because every PDF utility on SizeSnap executes inside local browser memory (no backend upload queue), your files are never transmitted to or stored on external cloud servers.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-gray-700">
          <li><strong>Remove passwords safely:</strong> Unlock downloaded bank or Aadhaar PDFs locally once you enter the valid password.</li>
          <li><strong>Check readability after compression:</strong> Always zoom into stamp seals, dates, and roll numbers before submitting an application.</li>
          <li><strong>Merge in the right order:</strong> Combine front/back ID scans into a single clean PDF when portals only allow one upload field.</li>
        </ul>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <Link prefetch={false} href="/blog/how-to-compress-pdf-to-100kb-140kb-for-govt-portals" className="p-3.5 rounded bg-gray-50 border border-gray-200 hover:border-[#414FA8] transition-colors">
          <strong className="block text-gray-900 mb-1">PDF Compression Guide (100KB–140KB) →</strong>
          <span className="text-gray-600">Step-by-step advice for keeping scanned text sharp while shrinking certificates under portal limits.</span>
        </Link>
        <Link prefetch={false} href="/blog/how-to-merge-pdf-files-online-free-guide" className="p-3.5 rounded bg-gray-50 border border-gray-200 hover:border-[#414FA8] transition-colors">
          <strong className="block text-gray-900 mb-1">How to Merge Multiple PDFs Cleanly →</strong>
          <span className="text-gray-600">Organize marksheets, experience letters, and ID proofs into one submission-ready document.</span>
        </Link>
      </section>
    </>
  );

  return (
    <CategoryHubPage
      title="PDF Tools"
      description="Easily compress PDFs to exact KB targets, merge, split, rotate, extract, and convert PDF documents locally and privately."
      breadcrumbs={breadcrumbs}
      category="pdf"
      editorialContent={editorialContent}
    />
  );
}
