import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EXAM_PRESETS } from '@/data/exam-presets';
import {
  FileCheck,
  ChevronRight,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Award,
  Layers,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Govt Exam Photo & Signature Resizer (SSC, UPSC, MPSC, TNPSC, AFCAT) | SizeSnap',
  description:
    'Free 1-click photo & signature resizer for SSC, UPSC, NDA/CDS, AFCAT, MPSC, TNPSC, UPSSSC PET, UGC NET, CAT, CLAT, CUET, Police, Railway, Bank, PAN & Voter ID Form 6.',
  alternates: {
    canonical: 'https://www.sizesnap.in/exams',
  },
  openGraph: {
    title: 'Govt Exam Photo & Signature Resizer Hub (2026–27) | SizeSnap',
    description:
      'Official presets for SSC, UPSC, NDA/CDS, AFCAT, MPSC, TNPSC, UPSSSC PET, UGC NET, CAT, CLAT, CUET, Police, Bank, PAN & Voter ID Form 6. 100% free & private.',
    url: 'https://www.sizesnap.in/exams',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Govt Exam Photo & Signature Resizer Hub (2026–27) | SizeSnap',
    description:
      '1-click presets for SSC, UPSC, NDA/CDS, AFCAT, MPSC, TNPSC, UPSSSC PET, Railway, PAN & Voter ID Form 6.',
  },
};

export default function ExamsHubPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Indian Govt Exam Photo & Signature Resizer Hub',
        url: 'https://www.sizesnap.in/exams',
        description:
          'Official 2026–27 dimension and KB presets for SSC, UPSC, NDA/CDS, AFCAT, MPSC, TNPSC, UPSSSC PET, UGC NET, CAT, CLAT, CUET, Agniveer, Railway RRB, Police, IBPS, PAN, Voter ID Form 6, and Sarathi Parivahan portals.',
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
            name: 'Can I resize my signature on mobile phone?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! SizeSnap runs 100% locally in your mobile browser. Take a photo of your signature with your phone camera, upload it here, and our tool auto-crops and compresses it to the exact 10KB-20KB limit.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does SizeSnap add Name & Date of Photo (DOP)?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our tool draws a crisp white bar across the bottom of your photograph and writes your full name and date in bold black uppercase text, meeting official UPSC OTR, NEET, and State Commission norms.',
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

      <main className="flex-1 w-full max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">Government Exam Presets</span>
        </nav>

        {/* Hero Header */}
        <div className="bg-white p-6 sm:p-8 rounded-[4px] border border-gray-200 shadow-xs relative overflow-hidden">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#EEF1FB] text-[#414FA8] text-xs font-bold uppercase tracking-wider">
              <Award className="h-3.5 w-3.5" />
              <span>Official Recruitment Specifications 2026–27</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#333333] tracking-tight">
              Indian Govt Exam Photo &amp; Signature Resizer Hub
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Every month, thousands of SSC, UPSC, and State Police job application forms get rejected due to incorrect photo dimensions, blurry signatures, or missing Date of Photo (DOP). SizeSnap provides 1-click official presets guaranteed to pass online portal validation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-5 border-t border-gray-100 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Zero Rejection Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Name &amp; Date (DOP) Stamp Generator</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>100% In-Browser Privacy</span>
            </div>
          </div>
        </div>

        {/* 1-Click Multi-Document Exam Kit Banner */}
        <div className="bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#1E293B] text-white p-6 sm:p-7 rounded-[4px] border border-slate-700 shadow-md relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold border border-blue-400/30">
                <Sparkles className="h-3.5 w-3.5" />
                <span>New Multi-Document Suite</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                1-Click Multi-Document Exam Application Kit
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Resize your <strong>Photo, Signature, and Left Thumb Impression</strong> together in a single window. No need to visit separate pages. Official portal dimensions with individual 1-click downloads.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link
                prefetch={false}
                href="/exams/exam-application-kit"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#414FA8] hover:bg-[#34408A] text-white text-xs sm:text-sm font-bold shadow-lg transition-all"
              >
                <span>Open Multi-Document Kit</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Exam Cards Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#414FA8]" /> Select Your Target Examination
            </h2>
            <span className="text-xs text-gray-500 font-medium">
              {EXAM_PRESETS.length} Official Presets Available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EXAM_PRESETS.map((exam) => (
              <div
                key={exam.id}
                className="bg-white rounded-[4px] border border-gray-200 hover:border-[#414FA8] hover:shadow-md transition-all flex flex-col justify-between group p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#EEF1FB] text-[#414FA8]">
                      {exam.badge}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">
                      {exam.documents.length} Formats
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-[#414FA8] transition-colors">
                      {exam.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5 font-medium">
                      {exam.authority}
                    </p>
                  </div>

                  <p className="text-xs text-gray-600 leading-normal line-clamp-2">
                    {exam.summary}
                  </p>

                  {/* Documents Summary Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exam.documents.map((doc) => (
                      <span
                        key={doc.id}
                        className="text-[10px] bg-gray-50 border border-gray-200 text-gray-700 px-2 py-0.5 rounded font-mono"
                      >
                        {doc.title}: {doc.minKb}-{doc.maxKb}KB
                      </span>
                    ))}
                  </div>

                  {/* Popular For */}
                  <div className="text-[11px] text-gray-500 pt-2 border-t border-gray-100">
                    <span className="font-semibold text-gray-700">Covers:</span>{' '}
                    {exam.popularFor.join(', ')}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100">
                  <Link
                    prefetch={false}
                    href={`/exams/${exam.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 bg-[#414FA8] group-hover:bg-[#343f88] text-white text-xs font-semibold rounded-[4px] shadow-xs transition-colors"
                  >
                    <span>Open {exam.shortTitle} Resizer</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Official Dimension Reference Table */}
        <div className="bg-white p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              Quick Reference: India Govt Exam &amp; ID Portal Photo &amp; Signature Specs (2026)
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
        </div>

        {/* Common FAQs */}
        <div className="bg-white p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-[#414FA8]" /> Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-gray-50 rounded border border-gray-100 space-y-1">
              <h3 className="font-bold text-gray-800">
                Can I resize my signature on mobile phone?
              </h3>
              <p className="text-gray-600">
                Yes! SizeSnap runs 100% locally in your mobile browser. Simply take a photo of your signature with your phone camera, upload it here, and our tool auto-crops and compresses it to the exact 10KB-20KB limit.
              </p>
            </div>
            <div className="p-3 bg-gray-50 rounded border border-gray-100 space-y-1">
              <h3 className="font-bold text-gray-800">
                How does SizeSnap add Name &amp; Date of Photo (DOP)?
              </h3>
              <p className="text-gray-600">
                Our tool draws a crisp white bar across the bottom 20% of your photograph and writes your full name and date in bold black uppercase text, meeting official UPSC OTR and State Commission norms.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function CheckCircle2({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className || 'h-4 w-4'}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
