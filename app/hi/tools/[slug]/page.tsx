import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Globe,
  HelpCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { HindiToolRenderer } from '@/components/tool-ui/HindiToolRenderer';
import { AdsterraBanner300x250, AdsterraNativeBanner } from '@/components/AdsterraAds';
import { HINDI_TOOLS, getHindiToolBySlug } from '@/data/hindi-tools';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return HINDI_TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getHindiToolBySlug(slug);
  if (!tool) {
    return {
      title: 'Tool Not Found | SizeSnap',
      robots: { index: false, follow: false },
    };
  }

  const hiUrl = `https://www.sizesnap.in/hi/tools/${tool.slug}`;
  const enUrl = `https://www.sizesnap.in${tool.englishPath}`;

  return {
    title: tool.metaTitle,
    description: tool.metaDescription,
    keywords: tool.keywords,
    alternates: {
      canonical: hiUrl,
      languages: {
        'hi-IN': hiUrl,
        'en-IN': enUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title: tool.metaTitle,
      description: tool.metaDescription,
      url: hiUrl,
      siteName: 'SizeSnap',
      locale: 'hi_IN',
      type: 'website',
      images: [
        {
          url: 'https://www.sizesnap.in/opengraph-image',
          width: 1200,
          height: 630,
          alt: tool.metaTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: tool.metaTitle,
      description: tool.metaDescription,
      images: ['https://www.sizesnap.in/twitter-image'],
    },
  };
}

export default async function HindiToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getHindiToolBySlug(slug);
  if (!tool) {
    notFound();
  }

  const hiUrl = `https://www.sizesnap.in/hi/tools/${tool.slug}`;
  const relatedTools = tool.relatedSlugs
    .map((s) => getHindiToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: tool.hindiTitle,
        url: hiUrl,
        inLanguage: 'hi-IN',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        description: tool.metaDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'हिंदी टूल्स', item: 'https://www.sizesnap.in/hi' },
          { '@type': 'ListItem', position: 3, name: tool.shortLabel, item: hiUrl },
        ],
      },
      {
        '@type': 'HowTo',
        name: tool.hindiTitle,
        step: tool.steps.map((s) => ({
          '@type': 'HowToStep',
          name: s.title,
          text: s.desc,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: tool.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 py-5 sm:py-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <main className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Breadcrumb + Language Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <nav className="flex items-center gap-1.5 text-xs text-gray-500 font-medium" aria-label="Breadcrumb">
                <Link prefetch={false} href="/" className="hover:text-[#414FA8]">
                  Home
                </Link>
                <ChevronRight className="h-3 w-3 text-gray-400" />
                <Link prefetch={false} href="/hi" className="hover:text-[#414FA8]">
                  हिंदी टूल्स
                </Link>
                <ChevronRight className="h-3 w-3 text-gray-400" />
                <span className="text-gray-900 font-semibold">{tool.shortLabel}</span>
              </nav>

              <Link
                prefetch={false}
                href={tool.englishPath}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:border-[#414FA8] hover:text-[#414FA8] transition-colors"
              >
                <Globe className="h-3.5 w-3.5 text-[#414FA8]" />
                <span>English Version</span>
              </Link>
            </div>

            {/* Header Card */}
            <header className="bg-white p-5 sm:p-6 rounded-[6px] border border-gray-200 shadow-xs space-y-2.5">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="text-[#414FA8]">{tool.badge}</span>
                <span className="text-gray-300">•</span>
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{tool.trustText}</span>
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 leading-tight">
                {tool.hindiTitle}
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
                {tool.intro}
              </p>
            </header>

            {/* Interactive Tool UI */}
            <HindiToolRenderer widgetType={tool.widgetType} targetKb={tool.targetKb} />

            <AdsterraBanner300x250 />

            {/* Step by Step Guide in Hindi */}
            <section className="bg-white p-5 sm:p-6 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-sm sm:text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2.5">
                <Sparkles className="h-4 w-4 text-[#414FA8]" />
                <span>इस्तेमाल करने का आसान तरीका (3 आसान स्टेप्स)</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {tool.steps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="p-3.5 rounded-[4px] bg-gray-50 border border-gray-200 space-y-1.5"
                  >
                    <span className="inline-block text-xs font-bold text-[#414FA8] tabular-nums">
                      स्टेप {idx + 1}
                    </span>
                    <h3 className="text-xs font-bold text-gray-900">{step.title}</h3>
                    <p className="text-[11px] text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Tips Section */}
            <section className="bg-white p-5 sm:p-6 rounded-[6px] border border-gray-200 shadow-xs space-y-3">
              <h2 className="text-sm sm:text-base font-bold text-gray-900">
                {tool.tipsHeading}
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
                {tool.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            <AdsterraNativeBanner />

            {/* Related Hindi Tools */}
            {relatedTools.length > 0 && (
              <section className="bg-white p-5 sm:p-6 rounded-[6px] border border-gray-200 shadow-xs space-y-3.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm sm:text-base font-bold text-gray-900">
                    अन्य उपयोगी हिंदी टूल्स
                  </h2>
                  <Link
                    prefetch={false}
                    href="/hi"
                    className="text-xs font-semibold text-[#414FA8] hover:underline"
                  >
                    सभी 15 हिंदी टूल्स →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {relatedTools.map((rel) => (
                    <Link
                      prefetch={false}
                      key={rel.slug}
                      href={`/hi/tools/${rel.slug}`}
                      className="p-3 rounded-[4px] border border-gray-200 bg-gray-50/70 hover:border-[#414FA8] hover:bg-[#EEF1FB] transition-colors flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-gray-900 truncate">
                          {rel.shortLabel}
                        </span>
                        <span className="block text-[11px] text-gray-500 truncate mt-0.5">
                          {rel.hinglishSub}
                        </span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[#414FA8] shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* FAQs */}
            <section className="bg-white p-5 sm:p-6 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2.5">
                <HelpCircle className="h-4 w-4 text-[#414FA8]" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900">
                  अक्सर पूछे जाने वाले प्रश्न (FAQs)
                </h2>
              </div>
              <div className="space-y-3.5 divide-y divide-gray-100">
                {tool.faqs.map((faq, idx) => (
                  <div key={idx} className={idx > 0 ? 'pt-3.5' : ''}>
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900 mb-1">{faq.q}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </main>

          <aside className="lg:col-span-4 xl:col-span-3">
            <Sidebar />
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
