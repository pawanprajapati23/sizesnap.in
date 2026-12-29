import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { PixelResizer } from '@/components/tool-ui/PixelResizer';
import { ExactPixelLinks } from '@/components/tool-ui/ExactPixelLinks';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';
import { ChevronRight, HelpCircle, ShieldCheck, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

export interface ExactPixelPageConfig {
  slug: string;
  title: string;
  h1: string;
  subtitle: string;
  widthPx: number;
  heightPx: number;
  dpi: number;
  targetKb: number;
  kbRangeLabel: string;
  usedFor: string[];
  badge: string;
  faqs: { q: string; a: string }[];
  relatedExams: { label: string; href: string }[];
  tips: string[];
}

export function ExactPixelToolPage({ config }: { config: ExactPixelPageConfig }) {
  const canonicalUrl = `https://www.sizesnap.in/tools/${config.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: config.h1,
        url: canonicalUrl,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Web',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        description: config.subtitle,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'Image Tools', item: 'https://www.sizesnap.in/image-tools' },
          { '@type': 'ListItem', position: 3, name: `${config.widthPx}×${config.heightPx} px`, item: canonicalUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((faq) => ({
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
        <Navbar />

        <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
            <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-gray-400" />
            <Link prefetch={false} href="/tools/resize-image-pixel" className="hover:text-[#414FA8] font-medium transition-colors">
              Pixel Resizer
            </Link>
            <ChevronRight className="h-3 w-3 text-gray-400" />
            <span className="text-gray-800 font-semibold">
              {config.widthPx} × {config.heightPx} px
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
              {/* Hero Header */}
              <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#EEF1FB] text-[#414FA8] rounded">
                    {config.badge}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 rounded">
                    {config.widthPx} × {config.heightPx} px · {config.dpi} DPI · {config.kbRangeLabel}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight">
                  {config.h1}
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                  {config.subtitle}
                </p>
                <div className="pt-1">
                  <WhatsAppShareButton
                    url={canonicalUrl}
                    title={config.h1}
                    message={`Exact ${config.widthPx}×${config.heightPx} px (${config.kbRangeLabel}) image 1 click me ban jayega — 100% free & private:`}
                    showCopyLink
                  />
                </div>
              </div>

              {/* Pre-configured PixelResizer */}
              <PixelResizer
                defaultUnit="px"
                defaultWidth={config.widthPx}
                defaultHeight={config.heightPx}
                defaultDpi={config.dpi}
                defaultTargetKb={config.targetKb}
                defaultLockKb
                defaultLockAspectRatio={false}
              />

              {/* Cross-links to Sister Exact-Pixel Tools */}
              <ExactPixelLinks activeSlug={config.slug} />

              {/* Spec Summary & Used For */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
                  <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-[#414FA8]" />
                    <span>Where {config.widthPx} × {config.heightPx} px Is Used</span>
                  </h2>
                  <ul className="space-y-1.5 text-xs text-gray-700">
                    {config.usedFor.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
                  <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>Tips to Avoid Portal Rejection</span>
                  </h2>
                  <ul className="space-y-1.5 text-xs text-gray-700">
                    {config.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#414FA8] shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Matching Dedicated Exam Resizers */}
              {config.relatedExams.length > 0 && (
                <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
                  <h2 className="text-sm font-bold text-gray-900">
                    Complete Form Upload Packs (Photo + Signature + Thumb)
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {config.relatedExams.map((exam) => (
                      <Link
                        prefetch={false}
                        key={exam.href}
                        href={exam.href}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#EEF1FB] hover:bg-[#E2E7F8] text-[#414FA8] border border-[#9AA3C8]/40 text-xs font-semibold transition-colors"
                      >
                        <span>{exam.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ))}
                    <Link
                      prefetch={false}
                      href="/tools/id-card-front-back-merger"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-gray-50 hover:bg-[#EEF1FB] text-gray-800 hover:text-[#414FA8] border border-gray-200 text-xs font-semibold transition-colors"
                    >
                      <span>Aadhaar / PAN A4 Print &amp; Merger</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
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
                  {config.faqs.map((faq, idx) => (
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
