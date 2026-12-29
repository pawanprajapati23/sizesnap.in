import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { SignPdfTool } from '@/components/tool-ui/SignPdfTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Sign PDF Online Free — Draw, Type or Upload Signature | SizeSnap',
  description:
    'Add your handwritten signature to any PDF document online free. Draw, type, or upload a paper signature with automatic transparent background & lossless quality.',
  keywords: [
    'sign pdf online free',
    'add signature to pdf',
    'esign pdf online',
    'insert handwritten signature in pdf',
    'transparent signature on pdf',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/sign-pdf',
  },
  openGraph: {
    title: 'Sign PDF Online Free — Draw, Type or Upload Signature | SizeSnap',
    description:
      'Draw, type, or upload a paper signature with automatic background removal and stamp it onto any PDF privately in your browser.',
    url: 'https://www.sizesnap.in/tools/sign-pdf',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sign PDF Online Free — Add Signature to PDF | SizeSnap',
    description:
      'Insert a crisp transparent signature onto any PDF page locally in your browser with zero uploads.',
  },
};

const RELATED_SLUGS = [
  'protect-pdf',
  'unlock-pdf',
  'generate-signature',
  'signature-resizer-10kb-to-20kb',
  'add-watermark-pdf',
  'compress-pdf',
];

const FAQS = [
  {
    q: 'How do I add my real handwritten signature from paper onto a PDF?',
    a: 'Sign with a dark blue or black pen on plain white paper, take a photo on your phone, and switch to the "Upload" tab in SizeSnap Sign PDF. Keep "Auto-remove white paper background" checked so only your clean ink strokes appear transparently over the PDF.',
  },
  {
    q: 'Does signing a PDF on SizeSnap reduce the text quality of my document?',
    a: 'No! SizeSnap embeds your transparent PNG signature directly into the original vector PDF using pdf-lib. All existing text, tables, and links remain 100% crisp and selectable.',
  },
  {
    q: 'Can I sign multiple pages or add a signing date automatically?',
    a: 'Yes. You can navigate to any specific page (such as the last page of a contract or self-attested form), toggle "Add date line under signature", or check "Apply signature to all pages" for multi-page agreements.',
  },
  {
    q: 'Is my signature image or signed agreement stored anywhere?',
    a: 'No. Everything runs 100% client-side inside your browser. Your handwritten signature and PDF contract are never uploaded to any server.',
  },
];

export default function SignPdfPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'SizeSnap Sign PDF — Free Online PDF Signature Tool',
        url: 'https://www.sizesnap.in/tools/sign-pdf',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: 'https://www.sizesnap.in/pdf-tools' },
          { '@type': 'ListItem', position: 3, name: 'Sign PDF', item: 'https://www.sizesnap.in/tools/sign-pdf' },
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
          <span className="text-gray-800 font-semibold">Sign PDF</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                Sign PDF Online Free — Add Transparent Signature
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Sign offer letters, self-attested forms, rent agreements, and college applications without printing. <strong>Draw, type, or upload your paper signature</strong> (with automatic white-paper removal) and place it on any page with 100% vector quality.
              </p>
            </div>

            <SignPdfTool />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-[4px] border border-gray-200 text-xs text-gray-700">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Lock className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Private Signature</span>
                  <span className="text-[11px] text-gray-500">Never saved on any server</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Auto Paper-BG Removal</span>
                  <span className="text-[11px] text-gray-500">Clean ink over PDF lines</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Lossless Vector PDF</span>
                  <span className="text-[11px] text-gray-500">Original text stays sharp</span>
                </div>
              </div>
            </div>

            <article className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">
                How to Self-Attest Documents &amp; Sign PDF Forms Without a Printer
              </h2>
              <p>
                Whether you need to self-attest a marksheet, sign an HR joining letter, or submit a college undertaking form, printing and re-scanning wastes time and blurs text. With SizeSnap Sign PDF, you can place a realistic transparent ink signature directly onto the original digital PDF in under 20 seconds.
              </p>
              <ul className="space-y-1.5">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>For Self-Attestation:</strong> Switch to Upload or Draw, turn on <em>&ldquo;Add date line under signature&rdquo;</em>, change the text to <code>Self Attested — [Date]</code>, and stamp cleanly in the bottom corner.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>For Multi-Page Agreements:</strong> Check <em>&ldquo;Apply signature to all pages&rdquo;</em> to initial every page at once.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Lock After Signing:</strong> Need to send the signed PDF securely? Use <Link prefetch={false} href="/tools/protect-pdf" className="text-[#414FA8] font-semibold hover:underline">Protect PDF with Password</Link> immediately after downloading.</span>
                </li>
              </ul>
            </article>

            {relatedTools.length > 0 && (
              <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">
                  Related PDF &amp; Signature Tools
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
