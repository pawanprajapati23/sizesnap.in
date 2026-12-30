import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { VISA_PRESETS, getVisaBySlug } from '@/data/visa-presets';
import { VisaPresetResizer } from '@/components/tool-ui/VisaPresetResizer';
import { AdsterraBanner300x250 } from '@/components/AdsterraAds';
import {
  ChevronRight,
  ShieldCheck,
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ExternalLink,
  Globe,
} from 'lucide-react';

interface VisaPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return VISA_PRESETS.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: VisaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const preset = getVisaBySlug(slug);

  if (!preset) {
    return {
      title: 'Visa & Passport Photo Tool Not Found | SizeSnap',
    };
  }

  return {
    title: preset.metaTitle,
    description: preset.metaDescription,
    alternates: {
      canonical: `https://www.sizesnap.in/visa/${preset.slug}`,
    },
    openGraph: {
      title: preset.metaTitle,
      description: preset.metaDescription,
      url: `https://www.sizesnap.in/visa/${preset.slug}`,
      siteName: 'SizeSnap',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: preset.metaTitle,
      description: preset.metaDescription,
    },
  };
}

export default async function DedicatedVisaPage({ params }: VisaPageProps) {
  const { slug } = await params;
  const preset = getVisaBySlug(slug);

  if (!preset) {
    notFound();
  }

  const otherVisaTools = VISA_PRESETS.filter((v) => v.slug !== preset.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: preset.name,
        url: `https://www.sizesnap.in/visa/${preset.slug}`,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: preset.metaDescription,
      },
      {
        '@type': 'HowTo',
        name: `How to Format Your ${preset.shortTitle} Photograph`,
        description: preset.summary,
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Upload Your Original Portrait',
            text: 'Select a front-facing photo taken in even lighting against a plain indoor wall.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Align Eyes & Head Ratio',
            text: 'Use the zoom slider and drag handles so your eyes sit along the horizontal green Eye Level guide and your head fits cleanly inside the biometric oval.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Clean Up Background & File Size',
            text: 'Optionally apply 1-click AI studio background replacement (white or light grey) and tune the target KB slider to stay under portal caps.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Download Digital JPEG or 4×6 Print Sheet',
            text: 'Export your 300 DPI JPEG for online embassy upload or generate a printable 4×6 inch sheet for lab printing.',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: preset.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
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
            name: 'Visa & Passport',
            item: 'https://www.sizesnap.in/visa',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: preset.shortTitle,
            item: `https://www.sizesnap.in/visa/${preset.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar variant="visa" />

      <main className="flex-1 w-full max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <Link prefetch={false} href="/visa" className="hover:text-[#414FA8] font-medium transition-colors">
            Visa &amp; Passport
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">{preset.shortTitle}</span>
        </nav>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Workspace Column */}
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Header Card */}
            <header className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-500">
                <span className="font-bold text-[#414FA8] uppercase tracking-wider inline-flex items-center gap-1">
                  <Globe className="h-3.5 w-3.5 shrink-0" />
                  <span>{preset.countryLabel}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-gray-600">{preset.badge}</span>
              </div>

              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight text-balance">
                {preset.name}
              </h1>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {preset.summary}
              </p>

              {/* Official Portal Verification Strip */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-[11px] text-gray-600 border-t border-gray-100 mt-2">
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>Specifications Verified: {preset.lastVerified}</span>
                </span>
                <a
                  href={preset.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-1 font-semibold text-[#414FA8] hover:underline"
                >
                  <span>Official Authority: {preset.officialPortalLabel}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
                <span className="text-gray-400">Confirm live portal instructions before final submission.</span>
              </div>
            </header>

            {/* Shared Interactive Visa Photo Tool */}
            <VisaPresetResizer preset={preset} />

            {/* CLS-safe Display Ad Banner */}
            <div className="min-h-[260px] flex items-center justify-center">
              <AdsterraBanner300x250 />
            </div>

            {/* Official Specifications Table */}
            <section className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">
                Official {preset.shortTitle} Technical Specifications Table
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-gray-700 border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-gray-800 font-bold">
                      <th className="py-2.5 px-3 w-1/3">Requirement</th>
                      <th className="py-2.5 px-3">Official Specification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 tabular-nums">
                    {preset.specsRows.map((row) => (
                      <tr key={row.label} className="hover:bg-gray-50/70">
                        <td className="py-2.5 px-3 font-semibold text-gray-900">{row.label}</td>
                        <td className="py-2.5 px-3 font-mono text-gray-700">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 350–450+ Word Official Compliance Guide */}
            <article className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#414FA8] shrink-0" />
                <span>{preset.complianceGuide.heading}</span>
              </h2>

              <div className="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                {preset.complianceGuide.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="p-4 bg-gray-50 rounded border border-gray-200 space-y-2">
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">
                  Pre-Submission Photo Checklist
                </h3>
                <ul className="space-y-1.5 text-xs text-gray-700">
                  {preset.complianceGuide.checklist.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 bg-amber-50/80 border border-amber-200 rounded text-xs text-amber-900 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Embassy Rejection Warning:</span> Digital beauty filters, portrait-mode artificial background blur, tilted shoulders, shadows behind ears, and spectacle reflections are the primary causes of online portal rejections.
                </div>
              </div>
            </article>

            {/* 4 FAQs */}
            <section className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-[#414FA8]" /> Frequently Asked Questions
              </h2>

              <div className="space-y-3">
                {preset.faqs.map((faq, idx) => (
                  <div key={idx} className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1">
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900">{faq.q}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar (Strictly Global Tools & Links) */}
          <aside className="w-full lg:col-span-4 xl:col-span-3 space-y-4">
            {/* Authority Card */}
            <div className="bg-white p-4 rounded-[4px] border border-gray-200 shadow-xs space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#414FA8]">
                Issuing Authority
              </h3>
              <p className="text-xs text-gray-700 font-medium">{preset.authority}</p>
              <div className="pt-2 border-t border-gray-100 text-xs text-gray-600 space-y-1">
                <div className="font-semibold text-gray-800">Supported Applications:</div>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  {preset.popularFor.join(' · ')}
                </p>
              </div>
            </div>

            {/* Other Global Visa & Passport Tools */}
            <div className="bg-white p-4 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
              <h3 className="text-xs font-bold text-gray-900 flex items-center justify-between">
                <span>Global Visa &amp; Test Tools</span>
                <Link prefetch={false} href="/visa" className="text-[11px] text-[#414FA8] font-semibold hover:underline">
                  View All
                </Link>
              </h3>
              <div className="space-y-1.5">
                {otherVisaTools.map((other) => (
                  <Link
                    prefetch={false}
                    key={other.id}
                    href={`/visa/${other.slug}`}
                    className="p-2 rounded bg-gray-50 hover:bg-[#EEF1FB] hover:text-[#414FA8] text-xs font-medium text-gray-700 flex items-center justify-between transition-colors group"
                  >
                    <span className="truncate pr-2">{other.shortTitle}</span>
                    <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-[#414FA8] transition-colors shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Global Supporting Utilities (300 DPI, White BG, PDF Compressor) */}
            <div className="bg-white p-4 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#414FA8]">
                Supporting Global Tools
              </h3>
              <div className="space-y-1.5">
                <Link
                  prefetch={false}
                  href="/tools/resize-image-pixel"
                  className="p-2 rounded bg-gray-50 hover:bg-[#EEF1FB] hover:text-[#414FA8] text-xs font-medium text-gray-700 flex items-center justify-between transition-colors group"
                >
                  <span>300 DPI &amp; Custom Pixel Converter</span>
                  <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-[#414FA8] transition-colors shrink-0" />
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/white-background-passport-photo"
                  className="p-2 rounded bg-gray-50 hover:bg-[#EEF1FB] hover:text-[#414FA8] text-xs font-medium text-gray-700 flex items-center justify-between transition-colors group"
                >
                  <span>White Background Studio Cutter</span>
                  <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-[#414FA8] transition-colors shrink-0" />
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/compress-pdf"
                  className="p-2 rounded bg-gray-50 hover:bg-[#EEF1FB] hover:text-[#414FA8] text-xs font-medium text-gray-700 flex items-center justify-between transition-colors group"
                >
                  <span>Compress Visa Application PDF</span>
                  <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-[#414FA8] transition-colors shrink-0" />
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/passport-photo-maker"
                  className="p-2 rounded bg-gray-50 hover:bg-[#EEF1FB] hover:text-[#414FA8] text-xs font-medium text-gray-700 flex items-center justify-between transition-colors group"
                >
                  <span>4×6 &amp; A4 Studio Sheet Maker</span>
                  <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-[#414FA8] transition-colors shrink-0" />
                </Link>
              </div>
            </div>

            {/* Privacy Guarantee */}
            <div className="bg-white p-4 rounded-[4px] border border-gray-200 text-xs text-gray-600 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-gray-800">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>100% Client-Side Privacy</span>
              </div>
              <p className="text-[11px] leading-relaxed text-gray-500">
                Your passport and visa photographs are processed strictly inside your browser. Zero images are transmitted or stored on external servers.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <Footer variant="visa" />
    </div>
  );
}
