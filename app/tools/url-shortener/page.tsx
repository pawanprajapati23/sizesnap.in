import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { UrlShortenerTool } from '@/components/tool-ui/UrlShortenerTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import {
  ChevronRight,
  HelpCircle,
  Link2,
  QrCode,
  BarChart3,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Share2,
  Smartphone,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'URL Shortener Free - Shorten Links & QR Code | SizeSnap',
  description:
    'Shorten long URLs into clean links for free with SizeSnap URL Shortener. Create custom short links, track live clicks & download QR codes instantly.',
  keywords: [
    'url shortener',
    'free url shortener',
    'link shortener',
    'short url generator',
    'custom url shortener',
    'url shortener with qr code',
    'shorten link free',
    'link click counter',
    'tiny url maker',
    'free bitly alternative',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/url-shortener',
  },
  openGraph: {
    title: 'URL Shortener Free - Shorten Links & QR Code | SizeSnap',
    description:
      'Turn long messy URLs into short, memorable sizesnap.in links with free custom aliases, live click tracking, and downloadable PNG QR codes.',
    url: 'https://www.sizesnap.in/tools/url-shortener',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'URL Shortener Free - Shorten Links & QR Code | SizeSnap',
    description:
      'Free URL shortener with custom aliases, real-time click analytics, and instant PNG QR code download. No sign-up required.',
  },
};

const RELATED_SLUGS = [
  'qr-barcode-scanner',
  'wifi-qr-generator',
  'upi-qr-generator',
  'speedometer',
  'image-to-pdf',
  'reduce-image-size-in-kb',
];

const FAQS = [
  {
    q: 'How does the SizeSnap Free URL Shortener work?',
    a: 'Paste any long web address (such as Google Drive files, Amazon product links, YouTube videos, or exam portals) into the input box, optionally type a custom name like "my-link", and click Shorten Link. SizeSnap generates a compact sizesnap.in/s/... URL and an instant QR code.',
  },
  {
    q: 'Can I create a custom branded short link without logging in?',
    a: 'Yes! Unlike Bitly or paid shorteners, SizeSnap lets you pick your own custom alias (3 to 24 characters using letters, numbers, or hyphens) completely free without creating an account.',
  },
  {
    q: 'Does every short link include live click tracking and a QR code?',
    a: 'Yes. Every link you generate automatically tracks total clicks and last clicked time, and generates a crisp, high-resolution PNG QR code that you can download for posters, WhatsApp groups, flyers, or business cards.',
  },
  {
    q: 'Do SizeSnap short links expire?',
    a: 'No, your shortened links do not expire automatically and keep redirecting permanently. You can check click stats anytime under the "Check Link Clicks" tab.',
  },
  {
    q: 'Are spam, phishing, or unsafe URLs allowed?',
    a: 'No. Our API actively screens and blocks unsafe schemes, private network addresses, and duplicate shortener loops to protect users and keep sizesnap.in links trusted across WhatsApp, Instagram, and email.',
  },
];

export default function UrlShortenerPage() {
  const relatedTools = ALL_TOOLS.filter(
    (t) => t.status === 'production' && RELATED_SLUGS.includes(t.slug)
  );

  const graphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'SizeSnap Free Online URL Shortener',
        url: 'https://www.sizesnap.in/tools/url-shortener',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        description:
          'Free online URL and link shortener with custom aliases, real-time click counter analytics, and instant PNG QR code download.',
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
            name: 'Tools',
            item: 'https://www.sizesnap.in/tools',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'URL Shortener',
            item: 'https://www.sizesnap.in/tools/url-shortener',
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Shorten a Long URL Online Free',
        description: 'Create a short link and QR code in seconds without creating an account.',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Paste Long URL',
            text: 'Copy your long web link and paste it into the URL box above.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Choose Custom Name (Optional)',
            text: 'Leave blank for an auto-generated 6-character code or type a memorable custom alias.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Copy Short Link or Download QR',
            text: 'Click Shorten Link, copy your compact sizesnap.in/s/... link, and download the free PNG QR code.',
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
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }}
      />

      <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <Link prefetch={false} href="/tools" className="hover:text-[#414FA8] font-medium transition-colors">
            Tools
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">URL Shortener</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Main Workspace */}
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <div className="mb-5 border-b border-gray-100 pb-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#414FA8] uppercase tracking-wider bg-[#EEF1FB] px-2.5 py-0.5 rounded mb-2">
                  <Link2 className="w-3.5 h-3.5" /> Free Link Shortener + QR
                </span>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                  Free Online URL Shortener &amp; Custom Link Maker
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Convert long, messy links into clean, shareable URLs with custom aliases, real-time click analytics, and instant PNG QR codes — zero sign-up required.
                </p>
              </div>

              <UrlShortenerTool />
            </div>

            {/* Use Cases */}
            <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
                Why Use SizeSnap URL Shortener?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-600">
                <div className="p-3.5 rounded border border-gray-100 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-gray-900">
                    <Share2 className="w-4 h-4 text-[#414FA8]" />
                    <span>WhatsApp, Instagram Bio &amp; YouTube</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Clean short links look trustworthy in Instagram bios, YouTube descriptions, Telegram channels, and WhatsApp forwards instead of ugly 5-line tracking URLs.
                  </p>
                </div>

                <div className="p-3.5 rounded border border-gray-100 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-gray-900">
                    <QrCode className="w-4 h-4 text-indigo-600" />
                    <span>Instant Printable QR Codes</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Every shortened link automatically creates a crisp QR code ready to download as PNG for college notices, shop counters, resumes, and event posters.
                  </p>
                </div>

                <div className="p-3.5 rounded border border-gray-100 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-gray-900">
                    <BarChart3 className="w-4 h-4 text-emerald-600" />
                    <span>Real-Time Click Analytics</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Track exactly how many people clicked your link and when it was last visited using our built-in Check Link Clicks lookup tool.
                  </p>
                </div>

                <div className="p-3.5 rounded border border-gray-100 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-gray-900">
                    <Smartphone className="w-4 h-4 text-amber-600" />
                    <span>Custom Branded Aliases</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Turn random strings into readable links like <code className="font-mono text-[#414FA8]">sizesnap.in/s/resume-2026</code> or <code className="font-mono text-[#414FA8]">sizesnap.in/s/notes</code> for higher click-through rates.
                  </p>
                </div>
              </div>
            </div>

            {/* Best Practices */}
            <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
                Tips for Getting More Clicks With Short Links
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong className="text-gray-800">Use descriptive custom aliases:</strong> Short memorable words (like <code className="font-mono">ssc-notes</code>) get up to 2x more clicks than random characters.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong className="text-gray-800">Test your link before sharing widely:</strong> Always click the Test button once to confirm your destination URL opens cleanly on mobile and desktop.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong className="text-gray-800">Pair with QR Codes offline:</strong> Print the downloaded PNG QR code on pamphlets, visiting cards, or classroom slides so users can scan with any camera app.</span>
                </li>
              </ul>
            </div>

            {/* FAQs */}
            <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                <HelpCircle className="w-5 h-5 text-[#414FA8]" />
                <h2 className="text-lg font-bold text-gray-900">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-4">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="border-b border-gray-100 last:border-0 pb-3.5 last:pb-0">
                    <h3 className="text-sm font-bold text-gray-900 mb-1.5">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <div className="bg-white p-5 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-100 pb-2">
                  Related URL &amp; Developer Utilities
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {relatedTools.map((tool) => (
                    <ToolButton key={tool.id} tool={tool} />
                  ))}
                </div>
              </div>
            )}

            {/* Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-gray-600">
              <div className="bg-white p-3.5 rounded-[4px] border border-gray-200 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Spam &amp; unsafe URL filtering</span>
              </div>
              <div className="bg-white p-3.5 rounded-[4px] border border-gray-200 flex items-center gap-2.5">
                <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Fast redirect &amp; live click counter</span>
              </div>
              <div className="bg-white p-3.5 rounded-[4px] border border-gray-200 flex items-center gap-2.5">
                <QrCode className="w-4 h-4 text-[#414FA8] shrink-0" />
                <span>Free high-res QR code included</span>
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
