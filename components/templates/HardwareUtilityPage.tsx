import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { ALL_TOOLS } from '@/data/tools';
import { HINDI_TOOL_SLUGS } from '@/data/hindi-tools';
import { ToolButton } from '@/components/ToolButton';
import {
  ChevronRight,
  HelpCircle,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Smartphone,
} from 'lucide-react';
import { AdsterraBanner300x250, AdsterraNativeBanner } from '@/components/AdsterraAds';

export interface UtilitySeoConfig {
  slug: string;
  breadcrumbName: string;
  badgeText: string;
  trustBadge?: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  schemaName: string;
  schemaDescription: string;
  features: Array<{ title: string; desc: string }>;
  guideHeading: string;
  guideLeft: { title: string; points: string[] };
  guideRight: { title: string; points: string[] };
  howToName: string;
  howToSteps: Array<{ name: string; text: string }>;
  faqs: Array<{ q: string; a: string }>;
  relatedSlugs: string[];
  applicationCategory?: string;
  relatedHeading?: string;
}

export function buildUtilityMetadata(config: UtilitySeoConfig): Metadata {
  const canonicalUrl = `https://www.sizesnap.in/tools/${config.slug}`;
  return {
    title: config.metaTitle,
    description: config.metaDescription,
    keywords: config.keywords,
    alternates: {
      canonical: canonicalUrl,
      ...(HINDI_TOOL_SLUGS.has(config.slug)
        ? {
            languages: {
              'en-IN': canonicalUrl,
              'hi-IN': `https://www.sizesnap.in/hi/tools/${config.slug}`,
              'x-default': canonicalUrl,
            },
          }
        : {}),
    },
    openGraph: {
      title: config.metaTitle,
      description: config.metaDescription,
      url: canonicalUrl,
      siteName: 'SizeSnap',
      type: 'website',
      images: [
        {
          url: 'https://www.sizesnap.in/opengraph-image',
          width: 1200,
          height: 630,
          alt: config.metaTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: config.metaTitle,
      description: config.metaDescription,
      images: ['https://www.sizesnap.in/twitter-image'],
    },
  };
}

interface HardwareUtilityPageProps {
  config: UtilitySeoConfig;
  children: React.ReactNode;
}

export function HardwareUtilityPage({ config, children }: HardwareUtilityPageProps) {
  const canonicalUrl = `https://www.sizesnap.in/tools/${config.slug}`;
  const relatedTools = ALL_TOOLS.filter(
    (t) => t.status === 'production' && config.relatedSlugs.includes(t.slug)
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: config.schemaName,
        url: canonicalUrl,
        applicationCategory: config.applicationCategory || 'UtilityApplication',
        operatingSystem: 'All',
        description: config.schemaDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in' },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.sizesnap.in/tools' },
          {
            '@type': 'ListItem',
            position: 3,
            name: config.breadcrumbName,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: config.howToName,
        step: config.howToSteps.map((s) => ({
          '@type': 'HowToStep',
          name: s.name,
          text: s.text,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };

  const featureIcons = [Zap, Smartphone, ShieldCheck];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <main className="lg:col-span-3 space-y-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium">
              <Link prefetch={false} href="/" className="hover:text-[#414FA8] transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-gray-400" />
              <Link prefetch={false} href="/tools" className="hover:text-[#414FA8] transition-colors">
                Tools
              </Link>
              <ChevronRight className="h-3 w-3 text-gray-400" />
              <span className="text-gray-900 font-semibold">{config.breadcrumbName}</span>
            </nav>

            {/* Title & Header Card */}
            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#EEF1FB] text-[#414FA8] text-xs font-bold uppercase tracking-wider">
                  {config.badgeText}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                  <CheckCircle2 className="h-3 w-3" />
                  {config.trustBadge || '100% Free & In-Browser'}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 leading-tight">
                {config.title}
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
                {config.intro}
              </p>
            </div>

            {/* Interactive Tool UI */}
            {children}

            <AdsterraBanner300x250 />

            {/* 3 Feature Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {config.features.slice(0, 3).map((feat, idx) => {
                const Icon = featureIcons[idx % featureIcons.length];
                return (
                  <div
                    key={feat.title}
                    className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3"
                  >
                    <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-xs font-bold text-gray-900">{feat.title}</h2>
                      <p className="text-[11px] text-gray-500 mt-0.5 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Practical Guide & Tips */}
            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-sm sm:text-base font-bold text-gray-900">
                {config.guideHeading}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600 leading-relaxed">
                <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1.5">
                  <span className="font-bold text-gray-900 block">{config.guideLeft.title}</span>
                  {config.guideLeft.points.map((pt, i) => (
                    <p key={i}>• {pt}</p>
                  ))}
                </div>
                <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1.5">
                  <span className="font-bold text-gray-900 block">{config.guideRight.title}</span>
                  {config.guideRight.points.map((pt, i) => (
                    <p key={i}>• {pt}</p>
                  ))}
                </div>
              </div>
            </div>

            <AdsterraNativeBanner />

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
                  {config.relatedHeading || 'Related Device & Utility Tools'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {relatedTools.map((tool) => (
                    <ToolButton key={tool.id} tool={tool} />
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                <HelpCircle className="h-4 w-4 text-[#414FA8]" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900">
                  Frequently Asked Questions (FAQs)
                </h2>
              </div>
              <div className="space-y-4 divide-y divide-gray-100">
                {config.faqs.map((faq, idx) => (
                  <div key={idx} className={idx > 0 ? 'pt-4' : ''}>
                    <h3 className="text-xs sm:text-sm font-bold text-gray-800 mb-1">{faq.q}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </main>

          <aside className="lg:col-span-1 space-y-6">
            <Sidebar />
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
