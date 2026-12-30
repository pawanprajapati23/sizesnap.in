import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { UnlockPdfTool } from '@/components/tool-ui/UnlockPdfTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Unlock PDF Online Free — Remove Aadhaar & Bank PDF Password | SizeSnap',
  description:
    'Remove password from e-Aadhaar PDF, e-PAN, and Bank Statement PDFs permanently online free. 100% private in-browser decryption with zero server uploads.',
  keywords: [
    'unlock pdf online free',
    'remove pdf password',
    'aadhaar pdf password remover',
    'unlock bank statement pdf',
    'remove password from epan pdf',
    'pdf password remover without upload',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/unlock-pdf',
    languages: {
      'en-IN': 'https://www.sizesnap.in/tools/unlock-pdf',
      'hi-IN': 'https://www.sizesnap.in/hi/tools/unlock-pdf',
      'x-default': 'https://www.sizesnap.in/tools/unlock-pdf',
    },
  },
  openGraph: {
    title: 'Unlock PDF Online Free — Remove Aadhaar & Bank PDF Password | SizeSnap',
    description:
      'Permanently remove PDF passwords from e-Aadhaar, e-PAN, and bank statements 100% locally in your browser. Zero uploads.',
    url: 'https://www.sizesnap.in/tools/unlock-pdf',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unlock PDF Online Free — Remove PDF Password | SizeSnap',
    description:
      'Unlock e-Aadhaar, e-PAN & Bank Statement PDFs permanently inside your browser with zero server uploads.',
  },
};

const RELATED_SLUGS = [
  'protect-pdf',
  'sign-pdf',
  'compress-pdf-140kb',
  'compress-pdf',
  'merge-pdf',
  'add-watermark-pdf',
];

const FAQS = [
  {
    q: 'How do I remove the password from my e-Aadhaar PDF permanently?',
    a: 'Select your downloaded e-Aadhaar PDF, enter the 8-character UIDAI password (first 4 CAPITAL letters of your name followed by your Year of Birth, e.g., RAJU1998), and click "Unlock PDF Permanently". Download the unlocked PDF — it will never ask for a password again.',
  },
  {
    q: 'Is it safe to unlock my Aadhaar or Bank Statement PDF on SizeSnap?',
    a: 'Yes! Unlike cloud websites that upload your sensitive Aadhaar, PAN, or bank statement and password to remote servers, SizeSnap decrypts and rebuilds the PDF 100% locally inside your web browser. Zero bytes are transmitted over the internet.',
  },
  {
    q: 'What is the default password format for e-PAN and Indian Bank Statement PDFs?',
    a: 'For NSDL/UTIITSL e-PAN PDFs, the password is your Date of Birth in DDMMYYYY format (e.g., 15081998). For Indian banks (SBI, HDFC, ICICI, Axis), it is usually your Customer ID, registered mobile number, or first 4 letters of name + DDMM.',
  },
  {
    q: 'Can this tool unlock a PDF if I forgot the password?',
    a: 'For legally protected documents with an open password, you must know the authorized password once to decrypt and permanently remove protection. For PDFs that only restrict printing or copying (owner-only lock), you can leave the password field blank to strip restrictions immediately.',
  },
];

export default function UnlockPdfPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'SizeSnap Unlock PDF — Free Online PDF Password Remover',
        url: 'https://www.sizesnap.in/tools/unlock-pdf',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: 'https://www.sizesnap.in/pdf-tools' },
          { '@type': 'ListItem', position: 3, name: 'Unlock PDF', item: 'https://www.sizesnap.in/tools/unlock-pdf' },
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
      {
        '@type': 'HowTo',
        name: 'How to Remove Password from e-Aadhaar or Bank Statement PDF Online',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Upload Locked PDF', text: 'Drop or select your password-protected e-Aadhaar, e-PAN, or Bank Statement PDF.' },
          { '@type': 'HowToStep', position: 2, name: 'Enter Current Password', text: 'Type the document password once to decrypt it safely inside your browser.' },
          { '@type': 'HowToStep', position: 3, name: 'Download Unlocked PDF', text: 'Click Unlock PDF Permanently and save a clean, password-free PDF.' },
        ],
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
          <span className="text-gray-800 font-semibold">Unlock PDF</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                Unlock PDF Online Free — Remove PDF Password Permanently
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Permanently remove open passwords and print restrictions from <strong>e-Aadhaar PDFs, e-PAN cards, SBI/HDFC/ICICI bank statements, and credit card bills</strong> — 100% locally in your browser with zero server uploads.
              </p>
            </div>

            <UnlockPdfTool />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-[4px] border border-gray-200 text-xs text-gray-700">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Lock className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Zero Server Uploads</span>
                  <span className="text-[11px] text-gray-500">Safe for Aadhaar &amp; bank PDFs</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">AES-256 &amp; RC4 Support</span>
                  <span className="text-[11px] text-gray-500">Works on UIDAI &amp; bank encryption</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Portal &amp; Print Ready</span>
                  <span className="text-[11px] text-gray-500">Upload freely to govt portals</span>
                </div>
              </div>
            </div>

            {/* Rich Editorial Guide for AdSense & SEO */}
            <article className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">
                Why Government Portals Reject Password-Protected PDFs (And How to Fix It Safely)
              </h2>
              <p>
                Most Indian government recruitment portals (SSC, UPSC, IBPS, Scholarship NSP, Parivahan, and Visa portals) automatically reject uploaded <strong>e-Aadhaar, e-PAN, or Bank Passbook PDFs</strong> if they still have a password lock attached. Even cyber-cafe printers often fail to batch-print encrypted statements.
              </p>
              <p>
                Uploading your personal Aadhaar or bank statement along with your password to random online PDF servers is a serious privacy risk. <strong>SizeSnap Unlock PDF</strong> decrypts the file strictly inside your browser&apos;s RAM using WebAssembly/PDF.js and rebuilds a clean, unlocked PDF on your own device — so neither your file nor your password is ever sent over the network.
              </p>

              <h3 className="text-sm sm:text-base font-bold text-gray-900 pt-1">
                Quick Reference: Common Indian PDF Password Formats
              </h3>
              <ul className="space-y-1.5">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>UIDAI e-Aadhaar PDF:</strong> First 4 CAPITAL letters of your name + Birth Year (YYYY). Example: Name <em>Amit Verma</em>, DOB <em>12/05/1997</em> → <code>AMIT1997</code>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>NSDL / UTIITSL e-PAN PDF:</strong> Complete Date of Birth in <code>DDMMYYYY</code> format (no slashes or dashes).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>SBI / HDFC / ICICI / Axis Bank Statements:</strong> Typically your Customer ID, Account Number digits, or first 4 letters of name + DDMM of birth.</span>
                </li>
              </ul>
            </article>

            {relatedTools.length > 0 && (
              <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">
                  Related PDF Security &amp; Compression Tools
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
