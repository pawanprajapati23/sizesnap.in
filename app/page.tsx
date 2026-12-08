import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Award, BookOpen, ArrowRight, FileText } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { HeroQuickDropzone } from '@/components/HeroQuickDropzone';
import { ToolDirectory } from '@/components/ToolDirectory';
import { Sidebar } from '@/components/Sidebar';
import { Footer } from '@/components/Footer';
import FAQSection from '@/components/FAQSection';
import { EXAM_PRESETS } from '@/data/exam-presets';
import { GUIDES_LIST } from '@/data/guides';
import { BUILTIN_ARTICLES } from '@/data/blog';

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://www.sizesnap.in/',
  },
};

const FEATURED_EXAM_SLUGS = [
  'ssc-photo-signature-resizer',
  'upsc-photo-signature-resizer',
  'indian-passport-seva-visa-photo-resizer',
  'epfo-pf-scholarship-document-resizer',
  'cuet-ug-pg-photo-signature-resizer',
  'agniveer-army-navy-airforce-photo-signature-resizer',
  'sarathi-parivahan-driving-licence-photo-signature-resizer',
  'rrb-railway-photo-signature-resizer',
  'neet-jee-photo-signature-resizer',
  'pan-card-nsdl-uti-photo-signature-resizer',
];

export default function HomePage() {
  const featuredExams = FEATURED_EXAM_SLUGS.map((slug) =>
    EXAM_PRESETS.find((e) => e.slug === slug)
  ).filter((e): e is (typeof EXAM_PRESETS)[number] => Boolean(e));

  const featuredGuides = GUIDES_LIST.slice(0, 4);
  const featuredArticles = [...BUILTIN_ARTICLES]
    .filter((a) => a.status === 'PUBLISHED')
    .sort((a, b) => (b.publishedAt || b.createdAt) - (a.publishedAt || a.createdAt))
    .slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      {/* Full-width blue navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Main content: ~70% width on desktop, 100% on mobile */}
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-5">
            {/* Primary Semantic H1 Above the Fold */}
            <header className="bg-white px-4 py-3.5 sm:px-5 sm:py-4 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-lg sm:text-2xl font-bold text-[#333333] tracking-tight">
                Free Exact-KB Photo Compressor, Exam Resizer &amp; PDF Tools
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-normal">
                Compress photos to <strong>10KB, 20KB, 50KB</strong>, shrink PDFs under <strong>100KB–140KB</strong>, and format SSC, UPSC, CUET, Agniveer &amp; Driving Licence documents 100% locally in your browser.
              </p>
            </header>

            <HeroQuickDropzone />
            <ToolDirectory hideHeroHeading />

            {/* High-Authority Internal Link Hub: 2026 Indian Exam & Portal Presets */}
            <section className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#333333] flex items-center gap-2">
                    <Award className="h-4 w-4 text-[#414FA8]" />
                    2026 Govt Exam &amp; Portal Photo Resizers
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    1-click official KB, pixel &amp; DPI presets verified for Indian recruitment portals.
                  </p>
                </div>
                <Link
                  href="/exams"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#414FA8] hover:underline"
                >
                  <span>View All {EXAM_PRESETS.length} Exams</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {featuredExams.map((exam) => {
                  const specsLabel = exam.documents
                    .slice(0, 2)
                    .map((d) => `${d.title.split(' ')[0]}: ${d.minKb}-${d.maxKb}KB`)
                    .join(' • ');
                  return (
                    <Link
                      key={exam.slug}
                      href={`/exams/${exam.slug}`}
                      className="group p-3 rounded-[4px] border border-gray-200 bg-gray-50/70 hover:bg-[#EEF1FB] hover:border-[#414FA8] transition-colors flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <span className="block text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#414FA8] truncate">
                          {exam.shortTitle}
                        </span>
                        <span className="block text-[11px] text-gray-500 truncate mt-0.5">
                          {specsLabel || exam.authority}
                        </span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-gray-400 group-hover:text-[#414FA8] shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Crawl-Friendly Hindi/English Guides & Exam Blog Hub */}
            <section className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#333333] flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-[#414FA8]" />
                    Hindi &amp; English Exam Guides &amp; Tutorials
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Step-by-step mobile tutorials to avoid form photo or signature rejection.
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <Link href="/guides" className="text-[#414FA8] hover:underline">
                    All Guides →
                  </Link>
                  <Link href="/blog" className="text-[#414FA8] hover:underline">
                    Exam Blog →
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {featuredGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="group p-3.5 rounded-[4px] border border-gray-200 hover:border-[#414FA8] bg-white transition-colors"
                  >
                    <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-[#EEF1FB] text-[#414FA8] mb-1.5">
                      {guide.badge}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#414FA8] leading-snug">
                      {guide.hindiTitle}
                    </h3>
                    <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">
                      {guide.summary}
                    </p>
                  </Link>
                ))}
              </div>

              {featuredArticles.length > 0 && (
                <div className="pt-3 border-t border-gray-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-[#414FA8]" />
                    Latest Exam Documentation Articles
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {featuredArticles.map((article) => (
                      <Link
                        key={article.slug}
                        href={`/blog/${article.slug}`}
                        className="text-xs font-medium text-gray-700 hover:text-[#414FA8] hover:underline py-1 flex items-start gap-1.5"
                      >
                        <span className="text-[#414FA8] shrink-0">•</span>
                        <span>{article.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Right sidebar: ~30% width on desktop, hidden on mobile */}
          <div className="w-full lg:col-span-4 xl:col-span-3">
            <Sidebar />
          </div>
        </div>
      </main>

      {/* SEO Rich Content Section */}
      <section className="w-full bg-white border-t border-gray-200 mt-6 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Choose SizeSnap?</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Welcome to SizeSnap, India&apos;s trusted suite of free online photo, PDF, and exam utilities for students, cyber cafes, and job applicants.
            Whether you are applying for SSC, UPSC, CUET, Agniveer, Railway RRB, NEET, PAN Card, or Driving Licence (Sarathi Parivahan), matching strict file size rules (like 10KB–20KB signature, 20KB–50KB photo, or under 140KB PDF) is mandatory.
            Unlike server-based websites, SizeSnap runs 100% locally inside your browser—your photos, signatures, and Aadhaar/ID documents never leave your device.
          </p>

          <FAQSection />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'Is SizeSnap really free to use?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Yes! SizeSnap is completely free. No hidden fees, no premium subscriptions, and no watermarks added to your exported files.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Do any files get uploaded to a server?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'No. All processing happens 100% in the browser using WebAssembly and HTML5 APIs. Your files never leave your device.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Can I use SizeSnap for government exam photo requirements?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Absolutely. We provide exact-KB presets (10KB-50KB) to meet the strict size limits required by SSC, UPSC, CUET, Agniveer, Railway, NEET, and other Indian examination portals.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Is it safe for professional use?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Yes. The app is client-side only, contains no tracking pixels, and follows modern security practices. It can be used for business-critical PDF compression without data leakage.',
                    },
                  },
                ],
              }),
            }}
          />
        </div>
      </section>

      {/* Compact footer */}
      <Footer />
    </div>
  );
}
