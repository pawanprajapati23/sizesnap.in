import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { ProtectPdfTool } from '@/components/tool-ui/ProtectPdfTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Protect PDF with Password Online Free — Encrypt PDF | SizeSnap',
  description:
    'Lock and password-protect PDF files online for free. Encrypt Aadhaar copies, salary slips, contracts & bank PDFs with print/copy permissions 100% in your browser.',
  keywords: [
    'protect pdf with password',
    'lock pdf online free',
    'encrypt pdf file',
    'password protect pdf without upload',
    'add password to pdf',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/protect-pdf',
  },
  openGraph: {
    title: 'Protect PDF with Password Online Free — Encrypt PDF | SizeSnap',
    description:
      'Add real password encryption and print/copy restrictions to any PDF locally inside your browser. Zero server uploads.',
    url: 'https://www.sizesnap.in/tools/protect-pdf',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Protect PDF with Password Online Free | SizeSnap',
    description:
      'Lock and encrypt sensitive PDF documents with a strong password 100% locally in your browser.',
  },
};

const RELATED_SLUGS = [
  'unlock-pdf',
  'sign-pdf',
  'add-watermark-pdf',
  'compress-pdf',
  'merge-pdf',
  'split-pdf',
];

const FAQS = [
  {
    q: 'How do I password-protect a PDF file before sending it on WhatsApp or Email?',
    a: 'Upload your PDF into SizeSnap Protect PDF, type your desired open password twice, choose whether recipients can print or copy the document, and click "Lock & Encrypt PDF Now". Share the downloaded PDF safely and send the password separately.',
  },
  {
    q: 'Does SizeSnap see or store my password or confidential PDF?',
    a: 'Never. All encryption happens 100% locally in your web browser. Your PDF file and encryption password never leave your device or touch any external server.',
  },
  {
    q: 'Will the password-protected PDF work on Android, iPhone, Windows, and Mac?',
    a: 'Yes! SizeSnap applies standard PDF encryption recognized natively by Adobe Acrobat Reader, Google Chrome, Microsoft Edge, Apple Preview, Android Drive PDF Viewer, and WhatsApp document viewers.',
  },
  {
    q: 'Can I later remove the password from my locked PDF?',
    a: 'Yes — as long as you remember your password, you can remove it anytime using our free client-side Unlock PDF tool.',
  },
];

export default function ProtectPdfPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'SizeSnap Protect PDF — Free Online PDF Password Locker',
        url: 'https://www.sizesnap.in/tools/protect-pdf',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: 'https://www.sizesnap.in/pdf-tools' },
          { '@type': 'ListItem', position: 3, name: 'Protect PDF', item: 'https://www.sizesnap.in/tools/protect-pdf' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <Link prefetch={false} href="/pdf-tools" className="hover:text-[#414FA8] font-medium transition-colors">
            PDF Tools
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">Protect PDF</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                Protect PDF with Password Online Free
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Lock sensitive PDFs — <strong>salary slips, KYC documents, rental agreements, invoices, and financial statements</strong> — with strong password encryption and print/copy permissions right inside your browser.
              </p>
            </div>

            <ProtectPdfTool />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-[4px] border border-gray-200 text-xs text-gray-700">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Lock className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Local Encryption</span>
                  <span className="text-[11px] text-gray-500">Zero cloud transfer or logs</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Universal Viewer Support</span>
                  <span className="text-[11px] text-gray-500">Chrome, Adobe, Phone &amp; Mac</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Permission Locks</span>
                  <span className="text-[11px] text-gray-500">Control print, copy &amp; edit</span>
                </div>
              </div>
            </div>

            <article className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">
                Best Practices for Securing Personal &amp; Business PDFs Before Sharing
              </h2>
              <p>
                Whenever you email or WhatsApp confidential files such as <strong>ITR acknowledgements, salary slips, PAN/Aadhaar KYC packets, or client quotations</strong>, encrypting the PDF ensures unauthorized viewers cannot open it even if the message is forwarded or leaked.
              </p>
              <ul className="space-y-1.5">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Use a separate channel for the password:</strong> Send the encrypted PDF via email and share the password via SMS or WhatsApp call.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Combine with Watermarking:</strong> For rental agreements or ID copies, first stamp &ldquo;FOR KYC VERIFICATION ONLY&rdquo; with our <Link prefetch={false} href="/tools/add-watermark-pdf" className="text-[#414FA8] font-semibold hover:underline">Add Watermark to PDF</Link> tool, then lock it with a password here.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Never upload private documents to unknown servers:</strong> SizeSnap runs encryption inside your browser sandbox so your file never leaves your system.</span>
                </li>
              </ul>
            </article>

            {relatedTools.length > 0 && (
              <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">
                  Related PDF Security &amp; Utility Tools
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
                <h2 className="text-sm sm:text-base font-bold text-gray-900">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-3.5">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-800 mb-1">{faq.q}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{faq.a}</p>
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
