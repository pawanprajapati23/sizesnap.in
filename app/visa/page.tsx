import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { VisaHubDirectory } from '@/components/VisaHubDirectory';
import { VISA_PRESETS } from '@/data/visa-presets';
import {
  ChevronRight,
  Globe,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  ShieldCheck,
  Printer,
  Sliders,
  FileDown,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'International Visa, Passport & Test Photo Maker (US, UK, Schengen, Canada) | SizeSnap',
  description:
    'Free embassy-compliant photo maker for US Visa DS-160 (2×2 in, ≤240KB), DV Lottery, UK Passport (35×45 mm), Canada PR (50×70 mm), Schengen Visa, IELTS & SAT. 300 DPI JPEG & 4×6 print sheet.',
  alternates: {
    canonical: 'https://www.sizesnap.in/visa',
  },
  openGraph: {
    title: 'Global Visa, Passport & Admission Test Photo Hub | SizeSnap',
    description:
      'Resize portrait photos to official dimensions (inches, mm, pixels, 300 DPI) for USA, United Kingdom, Canada, Schengen Europe, Australia, IELTS & SAT—100% private in browser.',
    url: 'https://www.sizesnap.in/visa',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Global Visa, Passport & Admission Test Photo Hub | SizeSnap',
    description:
      'Free 2×2 inch, 35×45 mm, and 50×70 mm biometric passport & visa photo tool with live eye-line guides and 300 DPI export.',
  },
};

const COMPANION_GLOBAL_TOOLS = [
  {
    title: 'Custom 300 DPI & Pixel Resizer',
    description: 'Set exact inches, millimeters, or custom pixel dimensions at 300 DPI resolution.',
    href: '/tools/resize-image-pixel',
    icon: 'sliders' as const,
  },
  {
    title: 'White Background Studio Cutter',
    description: 'Remove dark or cluttered indoor backgrounds to clean #FFFFFF in one click.',
    href: '/tools/white-background-passport-photo',
    icon: 'shield' as const,
  },
  {
    title: '4×6 & A4 Passport Print Sheet',
    description: 'Arrange multiple passport copies cleanly onto a standard 4×6 or printable sheet.',
    href: '/tools/passport-photo-maker',
    icon: 'printer' as const,
  },
  {
    title: 'Visa Application PDF Compressor',
    description: 'Shrink embassy supporting statements, itineraries, and bank PDFs under portal limits.',
    href: '/tools/compress-pdf',
    icon: 'pdf' as const,
  },
];

export default function VisaHubPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'International Visa, Passport & Global Test Photo Maker Hub',
        url: 'https://www.sizesnap.in/visa',
        description:
          'Official biometric photo resizer presets in inches, millimeters, and 300 DPI pixels for US Visa DS-160, DV Lottery, UK Passport, Canada IRCC PR, Schengen Visa, Australia ImmiAccount, IELTS, and SAT.',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: VISA_PRESETS.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            url: `https://www.sizesnap.in/visa/${item.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'Visa & Passport', item: 'https://www.sizesnap.in/visa' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are glasses allowed in US, UK, Australian, or Schengen visa photos?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Eyeglasses are strictly prohibited for U.S. Visas (DS-160 / DV Lottery), U.S. Passports, and Australian Passports unless supported by a rare signed medical exemption. UK, Schengen, and Canadian authorities also strongly recommend removing glasses to avoid frame shadows or lens reflections.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the difference between 2×2 inches (US) and 35×45 mm (UK/Schengen) photos?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'U.S. visas and passports require an exact 1:1 square frame (2×2 inches / 51×51 mm, 600×600 px minimum at 300 DPI). UK, Schengen Europe, and Australian visas use a taller rectangular portrait frame measuring 35 mm wide by 45 mm high.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does SizeSnap embed true 300 DPI metadata and support printable 4×6 sheets?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Every digital visa photograph writes ITU-compliant 300 DPI JFIF metadata directly into the JPEG file, and every template lets you export a ready-to-print 4×6 inch (1800×1200 px) photo lab sheet at zero cost.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are my passport or visa portraits ever uploaded to an external server?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Never. All cropping, eye-line calibration, AI background replacement, DPI metadata embedding, and JPEG compression happen 100% locally inside your web browser.',
            },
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

      <main className="flex-1 w-full max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-7">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">Visa &amp; Passport Photo Hub</span>
        </nav>

        {/* Hero Section */}
        <section className="bg-white p-6 sm:p-8 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
          <div className="max-w-3xl space-y-2.5">
            <div className="flex items-center gap-1.5 text-[#414FA8] text-xs font-bold uppercase tracking-wider">
              <Globe className="h-4 w-4 shrink-0" />
              <span>Embassy &amp; Global Biometric Specifications · 300 DPI Precision</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#333333] tracking-tight text-balance">
              International Visa, Passport &amp; Admission Test Photo Maker
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Prepare compliant biometric photographs for U.S. Visas (DS-160 &amp; DV Lottery), UK Passports &amp; UKVI, Canada IRCC Permanent Residence, Schengen Consulates, Australia, IELTS, and SAT. Align eyes with live framing guides, replace indoor backgrounds, export under strict KB ceilings, and generate printable 4×6 inch studio sheets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100 text-xs text-gray-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>2×2 in, 35×45 mm &amp; 50×70 mm Standards</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Live Eye-Line &amp; Crown-to-Chin Overlay</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>100% Private Browser Processing</span>
            </div>
          </div>
        </section>

        {/* Companion Global Utilities */}
        <section aria-label="Supporting Passport and Document Tools" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {COMPANION_GLOBAL_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              prefetch={false}
              href={tool.href}
              className="bg-white p-4 rounded-[4px] border border-gray-200 hover:border-[#414FA8] hover:shadow-sm transition-all flex flex-col justify-between gap-2 group"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#414FA8]">
                  {tool.icon === 'sliders' && <Sliders className="h-4 w-4 shrink-0" />}
                  {tool.icon === 'shield' && <ShieldCheck className="h-4 w-4 shrink-0" />}
                  {tool.icon === 'printer' && <Printer className="h-4 w-4 shrink-0" />}
                  {tool.icon === 'pdf' && <FileDown className="h-4 w-4 shrink-0" />}
                  <span className="group-hover:underline text-gray-900 group-hover:text-[#414FA8]">
                    {tool.title}
                  </span>
                </div>
                <p className="text-[11px] text-gray-600 leading-relaxed">{tool.description}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#414FA8]">
                <span>Launch Tool</span>
                <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </section>

        {/* Interactive Visa Search & Category Cards */}
        <VisaHubDirectory />

        {/* Global Specs Comparison Matrix */}
        <section className="bg-white p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-gray-900">
            Quick Comparison: Official Digital &amp; Print Visa Photo Dimensions
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-700 border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-800 font-bold">
                  <th className="py-2.5 px-3">Country / Program</th>
                  <th className="py-2.5 px-3">Physical Dimensions</th>
                  <th className="py-2.5 px-3">Digital Pixels</th>
                  <th className="py-2.5 px-3">File Size Limit</th>
                  <th className="py-2.5 px-3">Background</th>
                  <th className="py-2.5 px-3">Open</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 tabular-nums">
                {VISA_PRESETS.map((item) => {
                  const primary = item.formats[0];
                  return (
                    <tr key={item.id} className="hover:bg-gray-50/70">
                      <td className="py-2.5 px-3 font-semibold text-gray-900">
                        <Link prefetch={false} href={`/visa/${item.slug}`} className="hover:text-[#414FA8] hover:underline">
                          {item.shortTitle}
                        </Link>
                      </td>
                      <td className="py-2.5 px-3 font-mono">{primary.physicalLabel}</td>
                      <td className="py-2.5 px-3 font-mono">
                        {primary.widthPx}×{primary.heightPx} px
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-[#414FA8] font-mono">
                        {primary.minKb}–{primary.maxKb} KB
                      </td>
                      <td className="py-2.5 px-3 text-gray-600">{primary.backgroundLabel}</td>
                      <td className="py-2.5 px-3">
                        <Link
                          prefetch={false}
                          href={`/visa/${item.slug}`}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#414FA8] hover:underline"
                        >
                          <span>Resize</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-[#414FA8]" /> Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1">
              <h3 className="font-bold text-gray-900">
                Are glasses allowed in US, UK, Australian, or Schengen visa photos?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Eyeglasses are strictly prohibited for U.S. Visas (DS-160 / DV Lottery), U.S. Passports, and Australian Passports unless backed by a medical exemption. UK, Schengen, and Canadian portals also strongly advise removing glasses to prevent glare and shadow defects.
              </p>
            </div>
            <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1">
              <h3 className="font-bold text-gray-900">
                What is the difference between 2×2 inches (US) and 35×45 mm (UK/Schengen) photos?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                U.S. applications require a 1:1 square crop (2×2 inches / 51×51 mm, minimum 600×600 px). UK, Schengen Europe, and Australian authorities require a portrait rectangle measuring 35 mm wide by 45 mm tall.
              </p>
            </div>
            <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1">
              <h3 className="font-bold text-gray-900">
                Does SizeSnap embed 300 DPI metadata and support 4×6 lab print sheets?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Yes. Every digital export embeds standard 300 DPI JFIF headers directly into the JPEG, and each tool lets you download a 4×6 inch (1800×1200 px) studio sheet for local photo lab printing.
              </p>
            </div>
            <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1">
              <h3 className="font-bold text-gray-900">
                Are my passport or visa portraits ever uploaded to an external server?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Never. Cropping, biometric overlay positioning, white/light-grey backdrop cleanup, and exact JPEG compression run 100% inside your device’s browser.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="visa" />
    </div>
  );
}
