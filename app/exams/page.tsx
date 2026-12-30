import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ExamsHubDirectory } from '@/components/ExamsHubDirectory';
import { EXAM_PRESETS } from '@/data/exam-presets';
import {
  ChevronRight,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Award,
  CheckCircle2,
  ShieldCheck,
  FileSignature,
  Fingerprint,
  Languages,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Indian Govt Exam Photo & Signature Resizer Hub (36+ Official Presets) | SizeSnap',
  description:
    'Free 1-click photo & signature resizer for SSC, UPSC, DSSSB, AIIMS NORCET, MHT-CET, RBI Grade B, Coast Guard, Police, Railway, Bank, PAN & Voter ID. 100% browser private.',
  alternates: {
    canonical: 'https://www.sizesnap.in/exams',
  },
  openGraph: {
    title: 'Govt Exam Photo & Signature Resizer Hub (2026–27) | SizeSnap',
    description:
      'Official presets for 36+ Indian exams including SSC, UPSC, DSSSB, NORCET, MHT-CET, RBI, IBPS, RRB, NDA/CDS, Police, PAN & Voter ID Form 6.',
    url: 'https://www.sizesnap.in/exams',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Govt Exam Photo & Signature Resizer Hub (2026–27) | SizeSnap',
    description:
      '1-click presets for SSC, UPSC, DSSSB, AIIMS NORCET, MHT-CET, RBI, Railway, Police, PAN & Voter ID Form 6.',
  },
};

const SPECIALIZED_EXAM_TOOLS = [
  {
    title: 'Exam Photo Compliance Checker',
    description: 'Check aspect ratio, KB limit, brightness & white background before portal upload.',
    href: '/tools/photo-compliance-checker',
    icon: 'shield' as const,
  },
  {
    title: 'UPSC Triple Signature Maker',
    description: 'Stitch 3 identical signatures vertically into a single UPSC IAS/NDA/CDS column.',
    href: '/tools/upsc-triple-signature-maker',
    icon: 'signature' as const,
  },
  {
    title: 'NEET Fingers & Thumb Sheet',
    description: 'Combine Left & Right 10-finger impressions cleanly for NTA NEET UG forms.',
    href: '/tools/neet-finger-thumb-impression-maker',
    icon: 'thumb' as const,
  },
  {
    title: 'Hindi Exam Tools Hub (/hi)',
    description: 'हिंदी में फोटो (20KB/50KB), सिग्नेचर, DOP नाम-तारीख और PDF साइज कम करें।',
    href: '/hi',
    icon: 'hindi' as const,
  },
];

export default function ExamsHubPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Indian Govt Exam Photo & Signature Resizer Hub',
        url: 'https://www.sizesnap.in/exams',
        description:
          'Official 2026–27 dimension and KB presets for 36+ Indian recruitment & entrance portals including SSC, UPSC, DSSSB, AIIMS NORCET, MHT-CET, RBI Grade B, Coast Guard, Railway RRB, Police, IBPS, PAN, and Voter ID.',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: EXAM_PRESETS.map((exam, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: exam.name,
            url: `https://www.sizesnap.in/exams/${exam.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'Govt Exams', item: 'https://www.sizesnap.in/exams' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Can I resize my signature on a mobile phone without losing clarity?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! SizeSnap runs 100% locally in your mobile browser. Upload a clear picture of your black/blue ink signature and our tool fits it inside the exact pixel box (such as 140×60 px or 280×120 px) and locks it between 10KB and 20KB without clipping edges.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does SizeSnap add Name & Date of Photo (DOP) for UPSC, SSC, and Coast Guard?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Enable the Name & Date (DOP) toggle inside any exam photo resizer to automatically render a clean white bottom strip with your uppercase name and capture date, satisfying UPSC OTR, Kerala PSC, MPESB, and NTA norms.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does DSSSB or NEET require a 4×6 or 5×7 postcard photograph?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. NEET UG requires a 4×6 inch (1200×1800 px) postcard photo alongside a 3.5×4.5 cm passport photo, while DSSSB OARS requires a 5×7 inch (480×672 px, 50–300 KB) postcard upper-half portrait. Both have dedicated pre-configured tabs on SizeSnap.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are my Aadhaar, signature, or passport photos uploaded to a server?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Never. Every image crop, white-background removal, DOP stamp, and JPEG KB compression executes strictly in your browser canvas memory. Your documents never leave your device.',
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
      <Navbar />

      <main className="flex-1 w-full max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-7">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">Government Exam Presets</span>
        </nav>

        {/* Hero Header */}
        <section className="bg-white p-6 sm:p-8 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
          <div className="max-w-3xl space-y-2.5">
            <div className="flex items-center gap-1.5 text-[#414FA8] text-xs font-bold uppercase tracking-wider">
              <Award className="h-4 w-4 shrink-0" />
              <span>Official Recruitment &amp; Entrance Specifications 2026–27</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#333333] tracking-tight text-balance">
              Indian Govt Exam Photo &amp; Signature Resizer Hub
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Every cycle, thousands of SSC, UPSC, DSSSB, State Police, and Medical entrance applications get rejected for wrong pixel dimensions, cropped signatures, or missing Date of Photo (DOP). Pick your exam board below for 1-click portal-compliant JPEG output.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100 text-xs text-gray-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{EXAM_PRESETS.length} Pre-Configured Exam Boards</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Name &amp; Date (DOP) + AI White Background</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>100% Private Browser Processing</span>
            </div>
          </div>
        </section>

        {/* 1-Click Multi-Document Exam Kit Banner */}
        <section className="bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#1E293B] text-white p-6 sm:p-7 rounded-[4px] border border-slate-700 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-1.5 text-blue-300 text-xs font-semibold">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>Multi-Document Suite · Ideal for Cyber Cafes &amp; Batch Forms</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                1-Click Multi-Document Exam Application Kit
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Resize your <strong>Photo, Signature, and Left Thumb Impression</strong> together in one workspace without switching pages. Official dimensions with instant individual downloads.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link
                prefetch={false}
                href="/exams/exam-application-kit"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#414FA8] hover:bg-[#34408A] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors whitespace-nowrap"
              >
                <span>Open Multi-Document Kit</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Specialized Companion Exam Utilities */}
        <section aria-label="Specialized Exam Utilities" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SPECIALIZED_EXAM_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              prefetch={false}
              href={tool.href}
              className="bg-white p-4 rounded-[4px] border border-gray-200 hover:border-[#414FA8] hover:shadow-sm transition-all flex flex-col justify-between gap-2 group"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#414FA8]">
                  {tool.icon === 'shield' && <ShieldCheck className="h-4 w-4 shrink-0" />}
                  {tool.icon === 'signature' && <FileSignature className="h-4 w-4 shrink-0" />}
                  {tool.icon === 'thumb' && <Fingerprint className="h-4 w-4 shrink-0" />}
                  {tool.icon === 'hindi' && <Languages className="h-4 w-4 shrink-0" />}
                  <span className="group-hover:underline text-gray-900 group-hover:text-[#414FA8]">
                    {tool.title}
                  </span>
                </div>
                <p className="text-[11px] text-gray-600 leading-relaxed">{tool.description}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#414FA8]">
                <span>Open Tool</span>
                <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </section>

        {/* Interactive Exam Search, Category Filter & Cards */}
        <ExamsHubDirectory />

        {/* Official Dimension Reference Table (Full SSR for SEO & Quick Comparison) */}
        <section className="bg-white p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              Quick Reference: India Govt Exam &amp; ID Portal Photo &amp; Signature Specs (2026–27)
            </h2>
            <Link
              prefetch={false}
              href="/guides"
              className="text-xs font-bold text-[#414FA8] hover:underline inline-flex items-center gap-1"
            >
              <span>Read Hindi / Hinglish Step-by-Step Guides</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-700 border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-800 font-bold">
                  <th className="py-2.5 px-3">Exam / Portal Board</th>
                  <th className="py-2.5 px-3">Photo Dimensions</th>
                  <th className="py-2.5 px-3">Photo File Size</th>
                  <th className="py-2.5 px-3">Signature Specs</th>
                  <th className="py-2.5 px-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 tabular-nums">
                {EXAM_PRESETS.map((exam) => {
                  const photoDoc = exam.documents.find((d) => d.id === 'photo') || exam.documents[0];
                  const signDoc = exam.documents.find((d) => d.id === 'signature');
                  return (
                    <tr key={exam.id} className="hover:bg-gray-50/70">
                      <td className="py-2.5 px-3 font-semibold text-gray-900">
                        <Link prefetch={false} href={`/exams/${exam.slug}`} className="hover:text-[#414FA8] hover:underline">
                          {exam.shortTitle}
                        </Link>
                      </td>
                      <td className="py-2.5 px-3 font-mono">
                        {photoDoc.widthPx}×{photoDoc.heightPx} px
                        {photoDoc.widthCm ? ` (${photoDoc.widthCm}×${photoDoc.heightCm}cm)` : ''}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-[#414FA8] font-mono">
                        {photoDoc.minKb} KB – {photoDoc.maxKb} KB
                      </td>
                      <td className="py-2.5 px-3 font-mono">
                        {signDoc
                          ? `${signDoc.widthPx}×${signDoc.heightPx} px (${signDoc.minKb}–${signDoc.maxKb} KB)`
                          : 'Standard'}
                      </td>
                      <td className="py-2.5 px-3">
                        <Link
                          prefetch={false}
                          href={`/exams/${exam.slug}`}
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

        {/* Common FAQs */}
        <section className="bg-white p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-[#414FA8]" /> Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1">
              <h3 className="font-bold text-gray-900">
                Can I resize my signature on a mobile phone without losing clarity?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Yes! SizeSnap runs 100% locally in your mobile browser. Upload a clear photo of your black or blue ink signature and our tool fits it neatly inside the exact pixel dimensions (such as 140×60 px or 280×120 px) at 10–20 KB without cutting off edges.
              </p>
            </div>
            <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1">
              <h3 className="font-bold text-gray-900">
                How does SizeSnap add Name &amp; Date of Photo (DOP)?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our tool draws a crisp white bar across the bottom of your photograph and writes your full name and capture date in bold uppercase text, meeting official UPSC OTR, Kerala PSC, MPESB, and State Commission norms.
              </p>
            </div>
            <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1">
              <h3 className="font-bold text-gray-900">
                Does DSSSB or NEET require a 4×6 or 5×7 postcard photograph?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Yes. NEET UG requires a 4×6 inch (1200×1800 px) postcard photo alongside a 3.5×4.5 cm passport photo, while DSSSB OARS requires a 5×7 inch (480×672 px, 50–300 KB) postcard upper-half portrait. Both have pre-configured tabs here.
              </p>
            </div>
            <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1">
              <h3 className="font-bold text-gray-900">
                Are my Aadhaar, signature, or passport photos uploaded to a server?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Never. Every image crop, white-background conversion, DOP stamp, and JPEG compression executes strictly inside your browser memory. Zero files ever leave your phone or PC.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
