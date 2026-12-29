import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { KbCompressor } from '@/components/tool-ui/KbCompressor';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, Lock, Zap, Shield, HelpCircle } from 'lucide-react';
import { RelatedTools } from '@/components/RelatedTools';
import { KbTargetPills } from '@/components/KbTargetPills';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';
import { AdsterraBanner300x250, AdsterraNativeBanner } from '@/components/AdsterraAds';

interface FaqItem {
  q: string;
  a: string;
}

interface ExactKbPageProps {
  targetKb: number;
  title: string;
  description: string;
  breadcrumbs: { name: string; url: string }[];
  relatedSlugs: string[];
  faqs: FaqItem[];
  articleHtml?: React.ReactNode;
}

export function ExactKbPage({
  targetKb,
  title,
  description,
  breadcrumbs,
  relatedSlugs,
  faqs,
  articleHtml
}: ExactKbPageProps) {
  const relatedTools = ALL_TOOLS.filter((t) => relatedSlugs.includes(t.slug));

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: title,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: crumb.url.startsWith('http') ? crumb.url : `https://www.sizesnap.in${crumb.url}`,
    })),
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to Compress Image to ${targetKb}KB Online Free`,
    description: `Step-by-step guide to compress photo or signature down to ${targetKb}KB without losing clarity.`,
    step: [
      {
        '@type': 'HowToStep',
        name: 'Upload Photo or Signature',
        text: 'Click Browse or drag and drop your JPG or PNG file into the compressor.',
        position: 1,
      },
      {
        '@type': 'HowToStep',
        name: `Set Target to ${targetKb}KB`,
        text: `Verify that target file size is set to ${targetKb}KB.`,
        position: 2,
      },
      {
        '@type': 'HowToStep',
        name: 'Compress & Download Instantly',
        text: 'SizeSnap compresses the image in your browser using smart algorithms. Click Download.',
        position: 3,
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
        <Navbar />

        <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <ChevronRight className="h-3 w-3 text-gray-400" />}
                {idx < breadcrumbs.length - 1 ? (
                  <Link prefetch={false} href={crumb.url} className="hover:text-[#414FA8] font-medium transition-colors">
                    {crumb.name}
                  </Link>
                ) : (
                  <span className="text-gray-800 font-semibold">{crumb.name}</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">

              {/* Header section */}
              <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
                <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                  {title}
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                  {description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                      <Lock className="h-3 w-3" /> 100% Secure
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-blue-700 bg-blue-50 px-2 py-1 rounded">
                      <Zap className="h-3 w-3" /> Local Processing
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-purple-700 bg-purple-50 px-2 py-1 rounded">
                      <Shield className="h-3 w-3" /> No Watermark
                    </div>
                  </div>
                  <WhatsAppShareButton
                    title={title}
                    message={`Free ${targetKb}KB photo compressor (no blur, 100% private) for exam forms:`}
                    showCopyLink
                  />
                </div>
              </div>

              {/* Tool core */}
              <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
                <React.Suspense fallback={<div className="p-8 text-center text-gray-500">Loading tool...</div>}>
                  <KbCompressor initialTargetKb={targetKb} />
                </React.Suspense>
              </div>

              <AdsterraBanner300x250 />

              {/* Quick Target KB Size Pills Network */}
              <KbTargetPills
                type="image"
                activeSlug={
                  targetKb === 14
                    ? '14kb-photo-size'
                    : targetKb === 60
                    ? '60kb-photo-size'
                    : `compress-image-to-${targetKb}kb`
                }
              />

              {/* Exam & Guides Cross-Link Bar */}
              <div className="bg-[#EEF1FB]/60 p-3.5 sm:p-4 rounded-[4px] border border-[#9AA3C8]/40 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-gray-700 font-medium">
                  Filling SSC, UPSC, CUET, Railway, Agniveer, or Driving Licence forms?
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    prefetch={false}
                    href="/exams"
                    className="px-2.5 py-1 rounded bg-[#414FA8] hover:bg-[#343f88] text-white font-semibold transition-colors"
                  >
                    1-Click Exam Presets →
                  </Link>
                  <Link
                    prefetch={false}
                    href="/guides"
                    className="px-2.5 py-1 rounded bg-white hover:bg-gray-50 text-[#414FA8] border border-[#9AA3C8]/50 font-semibold transition-colors"
                  >
                    Hindi &amp; English Guides
                  </Link>
                </div>
              </div>


              {/* Dynamic Article Section */}
              {articleHtml && (
                <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs prose prose-sm max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-[#414FA8]">
                  {articleHtml}
                </div>
              )}

              <AdsterraNativeBanner />

              {/* FAQ Section */}
              {faqs && faqs.length > 0 && (
                <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
                  <div className="flex items-center gap-2 mb-4">
                    <HelpCircle className="h-4 w-4 text-[#414FA8]" />
                    <h2 className="text-sm sm:text-base font-bold text-gray-900">FAQs</h2>
                  </div>
                  <div className="space-y-3.5">
                    {faqs.map((faq, idx) => (
                      <div key={idx} className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                        <h3 className="text-xs sm:text-sm font-semibold text-gray-800 mb-1">{faq.q}</h3>
                        <p className="text-xs text-gray-600 leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {relatedTools.length > 0 ? (
                <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
                  <h2 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">
                    Related Compression &amp; Exam Tools
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                    {relatedTools.map((tool) => (
                      <ToolButton key={tool.id} tool={tool} />
                    ))}
                  </div>
                </div>
              ) : (
                <RelatedTools category="Compress" currentSlug={`compress-image-to-${targetKb}kb`} />
              )}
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
