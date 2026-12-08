import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EXAM_PRESETS, getExamBySlug } from '@/data/exam-presets';
import { ExamPhotoResizer } from '@/components/tool-ui/ExamPhotoResizer';
import {
  ChevronRight,
  ShieldCheck,
  Zap,
  HelpCircle,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  Award,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { HindiExamGuide } from '@/components/HindiExamGuides';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

const EXAM_BLOG_GUIDES: Record<string, { title: string; href: string }> = {
  ssc: {
    title: 'SSC CGL 2026: Photo Size, Name & Date Guidelines',
    href: '/blog/ssc-cgl-photo-size-name-date-guidelines-2026',
  },
  upsc: {
    title: 'UPSC CSE & OTR 2026: Photo and Signature Size Guide',
    href: '/blog/upsc-photo-signature-size-otr-guidelines-2026',
  },
  'ibps-bank': {
    title: 'IBPS & SBI Upload: Photo, Signature, Thumb & Declaration',
    href: '/blog/ibps-sbi-photo-signature-thumb-declaration-guidelines',
  },
  'up-police': {
    title: 'UP Police Constable & SI 2026 Photo & Signature Guide',
    href: '/blog/up-police-photo-signature-size-guidelines-2026',
  },
  'delhi-police': {
    title: 'Delhi Police Constable 2026: Photo & Signature Guide',
    href: '/blog/delhi-police-photo-signature-size-guidelines-2026',
  },
  'rrb-railway': {
    title: 'RRB Railway 2026: Photo & Signature Size Guidelines',
    href: '/blog/rrb-railway-photo-signature-size-guidelines-2026',
  },
  'neet-jee': {
    title: 'Photo Par Naam Aur Date (DOP) Kaise Likhe — Complete Guide',
    href: '/guides/ssc-upsc-photo-par-naam-aur-date-kaise-likhe',
  },
  'ctet-kvs': {
    title: 'Mobile Se Photo Ka Size 20KB–50KB Kaise Kare Guide',
    href: '/guides/photo-ka-size-20kb-kaise-kare-mobile-se',
  },
  'bihar-bpsc': {
    title: 'Signature Size 10KB–20KB (No Blur) Mobile Scan Guide',
    href: '/guides/signature-size-10kb-to-20kb-kaise-banaye',
  },
  'rajasthan-rsmssb': {
    title: 'Mobile Se Photo & Signature Exact KB Kaise Banaye Guide',
    href: '/guides/photo-ka-size-20kb-kaise-kare-mobile-se',
  },
  'mpesb-vyapam': {
    title: 'MPESB & Exam Photo Par Naam Aur Date (DOP) Guide',
    href: '/guides/ssc-upsc-photo-par-naam-aur-date-kaise-likhe',
  },
  'india-post-gds': {
    title: 'GDS 140×60 px Signature (10KB–20KB) Complete Guide',
    href: '/guides/signature-size-10kb-to-20kb-kaise-banaye',
  },
  'gate-jam': {
    title: 'How to Compress & Resize Exam Photos Without Blur',
    href: '/guides/how-to-compress-image',
  },
  'pan-card-nsdl': {
    title: 'PAN Card Photo (213×213 px, 300 DPI) & Signature Guide',
    href: '/guides/pan-card-photo-signature-size-nsdl-utiitsl-guide',
  },
  cuet: {
    title: 'CUET 2026, Agniveer & Parivahan Photo & Signature Guide',
    href: '/guides/cuet-agniveer-driving-licence-photo-signature-size-guide',
  },
  agniveer: {
    title: 'Agniveer Slate DOP Photo & Signature Size Guide (2026)',
    href: '/guides/cuet-agniveer-driving-licence-photo-signature-size-guide',
  },
  'sarathi-dl': {
    title: 'Sarathi Parivahan Driving Licence 20KB Photo & Sign Guide',
    href: '/guides/cuet-agniveer-driving-licence-photo-signature-size-guide',
  },
  'passport-visa': {
    title: 'Indian Passport Seva, US DS-160, UK & Schengen Visa Photo Guide (2026)',
    href: '/blog/indian-passport-seva-us-uk-schengen-visa-photo-size-guide-2026',
  },
  'epfo-nsp': {
    title: 'EPFO Cheque (100–500KB) & NSP Scholarship Upload Guide (2026)',
    href: '/blog/epfo-pf-cheque-passbook-photo-size-nsp-scholarship-pdf-guide-2026',
  },
};

interface ExamPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return EXAM_PRESETS.map((exam) => ({
    slug: exam.slug,
  }));
}

export async function generateMetadata({ params }: ExamPageProps): Promise<Metadata> {
  const { slug } = await params;
  const exam = getExamBySlug(slug);

  if (!exam) {
    return {
      title: 'Exam Resizer Not Found | SizeSnap',
    };
  }

  return {
    title: exam.metaTitle,
    description: exam.metaDescription,
    alternates: {
      canonical: `https://www.sizesnap.in/exams/${exam.slug}`,
    },
    openGraph: {
      title: exam.metaTitle,
      description: exam.metaDescription,
      url: `https://www.sizesnap.in/exams/${exam.slug}`,
      siteName: 'SizeSnap',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: exam.metaTitle,
      description: exam.metaDescription,
    },
  };
}

export default async function DedicatedExamPage({ params }: ExamPageProps) {
  const { slug } = await params;
  const exam = getExamBySlug(slug);

  if (!exam) {
    notFound();
  }

  // Schema.org SoftwareApplication + HowTo + FAQPage + BreadcrumbList
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: exam.name,
        url: `https://www.sizesnap.in/exams/${exam.slug}`,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        description: exam.metaDescription,
      },
      {
        '@type': 'HowTo',
        name: `How to Resize Photo and Signature for ${exam.shortTitle}`,
        description: exam.summary,
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Select Document Tab',
            text: `Choose between ${exam.documents.map((d) => d.title).join(', ')} at the top of the resizer.`,
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Upload Your Image',
            text: 'Select your photo or signature from your mobile gallery or computer.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Configure Name & Date or White Background',
            text: 'Optionally enable the Name & Date (DOP) bar or 1-click AI White Background.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Verify Compliance & Download',
            text: 'Check the green Exact Portal Compliant badge and download your JPEG file.',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: exam.faqs.map((faq) => ({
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
            name: 'Govt Exams',
            item: 'https://www.sizesnap.in/exams',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: exam.shortTitle,
            item: `https://www.sizesnap.in/exams/${exam.slug}`,
          },
        ],
      },
    ],
  };

  const otherExams = EXAM_PRESETS.filter((e) => e.slug !== exam.slug);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-1 w-full max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <Link href="/exams" className="hover:text-[#414FA8] font-medium transition-colors">
            Govt Exams
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">{exam.shortTitle}</span>
        </nav>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Content Area (8/9 cols) */}
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Header Box */}
            <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-[#414FA8] uppercase tracking-wider bg-[#EEF1FB] px-2.5 py-0.5 rounded">
                  {exam.authority}
                </span>
                <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {exam.badge}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight">
                {exam.name}
              </h1>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {exam.summary}
              </p>

              <div className="pt-2">
                <WhatsAppShareButton
                  url={`https://www.sizesnap.in/exams/${exam.slug}`}
                  title={exam.name}
                  message={`${exam.shortTitle} form bhar rahe ho? Yahan se 1 click me exact KB photo & signature ban jayega (100% free & private):`}
                  showCopyLink
                />
              </div>
            </div>

            {/* Interactive Resizing Engine */}
            <ExamPhotoResizer exam={exam} />

            {/* Official Requirements Breakdown Card */}
            <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Award className="h-4 w-4 text-[#414FA8]" /> Official Notification Guidelines Checklist
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {exam.documents.map((doc) => (
                  <div key={doc.id} className="p-3.5 bg-gray-50 rounded border border-gray-200 space-y-2 text-xs">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-1.5">
                      <span className="font-bold text-gray-900">{doc.title}</span>
                      <span className="font-bold text-[#414FA8] bg-white px-2 py-0.5 rounded border border-gray-200">
                        {doc.minKb} - {doc.maxKb} KB
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-600 space-y-1">
                      <div>
                        <strong className="text-gray-700">Dimensions:</strong> {doc.widthPx} × {doc.heightPx} px
                        {doc.widthCm ? ` (${doc.widthCm}cm × ${doc.heightCm}cm)` : ''}
                      </div>
                      <div>
                        <strong className="text-gray-700">Background:</strong> {doc.backgroundRequirement}
                      </div>
                      <ul className="list-disc list-inside space-y-0.5 pt-1 text-gray-500">
                        {doc.instructions.slice(0, 2).map((inst, i) => (
                          <li key={i}>{inst}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-amber-50/80 border border-amber-200 rounded text-xs text-amber-900 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Common Rejection Warning:</span> Ensure that your photo does not contain camera flash reflections on spectacles, tilted head, or dark colored background. SizeSnap strictly outputs high-quality JPEG files under the maximum threshold.
                </div>
              </div>
            </div>

            {/* Custom Hindi/Hinglish Deep Content Guides */}
            <HindiExamGuide slug={slug} />

            {/* FAQs */}
            <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-[#414FA8]" /> Frequently Asked Questions
              </h2>

              <div className="space-y-3">
                {exam.faqs.map((faq, idx) => (
                  <div key={idx} className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1">
                    <h3 className="text-xs font-bold text-gray-900">{faq.q}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Sidebar (4/3 cols) */}
          <aside className="w-full lg:col-span-4 xl:col-span-3 space-y-4">
            {/* Quick Actions Card */}
            <div className="bg-white p-4 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider text-[#414FA8]">
                Recruitment Board
              </h3>
              <p className="text-xs text-gray-600">
                {exam.authority}
              </p>
              <div className="pt-2 border-t border-gray-100 text-xs text-gray-600 space-y-1.5">
                <div className="font-semibold text-gray-800">Popular Post Categories:</div>
                <div className="flex flex-wrap gap-1">
                  {exam.popularFor.map((item, i) => (
                    <span key={i} className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Official Notification Guide Link */}
            {EXAM_BLOG_GUIDES[exam.id] && (
              <div className="bg-[#EEF1FB] p-4 rounded-[4px] border border-[#414FA8]/20 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#414FA8]">
                  <BookOpen className="h-4 w-4" />
                  <span>Official Guide & Instructions</span>
                </div>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  Read our full breakdown of notification rules, Name &amp; Date guidelines, and rejection fixes.
                </p>
                <Link
                  href={EXAM_BLOG_GUIDES[exam.id].href}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#414FA8] hover:underline"
                >
                  <span>{EXAM_BLOG_GUIDES[exam.id].title}</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            )}

            {/* Other Exams Links */}
            <div className="bg-white p-4 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
              <h3 className="text-xs font-bold text-gray-900 flex items-center justify-between">
                <span>Other Govt Exam Resizers</span>
                <Link href="/exams" className="text-[10px] text-[#414FA8] font-normal hover:underline">
                  View All
                </Link>
              </h3>
              <div className="space-y-1.5">
                {otherExams.map((other) => (
                  <Link
                    key={other.id}
                    href={`/exams/${other.slug}`}
                    className="p-2 rounded bg-gray-50 hover:bg-[#EEF1FB] hover:text-[#414FA8] text-xs font-medium text-gray-700 flex items-center justify-between transition-colors group"
                  >
                    <span>{other.shortTitle}</span>
                    <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-[#414FA8] transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Exact KB Resizers for Exams */}
            <div className="bg-white p-4 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider text-[#414FA8]">
                Exact KB Compressors
              </h3>
              <div className="space-y-1.5">
                <Link
                  href="/tools/compress-image-to-10kb"
                  className="p-2 rounded bg-gray-50 hover:bg-[#EEF1FB] hover:text-[#414FA8] text-xs font-medium text-gray-700 flex items-center justify-between transition-colors group"
                >
                  <span>Compress to 10KB (Sign &amp; Thumb)</span>
                  <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-[#414FA8] transition-colors" />
                </Link>
                <Link
                  href="/tools/compress-image-to-20kb"
                  className="p-2 rounded bg-gray-50 hover:bg-[#EEF1FB] hover:text-[#414FA8] text-xs font-medium text-gray-700 flex items-center justify-between transition-colors group"
                >
                  <span>Compress to 20KB (Photo &amp; Sign)</span>
                  <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-[#414FA8] transition-colors" />
                </Link>
                <Link
                  href="/tools/compress-image-to-50kb"
                  className="p-2 rounded bg-gray-50 hover:bg-[#EEF1FB] hover:text-[#414FA8] text-xs font-medium text-gray-700 flex items-center justify-between transition-colors group"
                >
                  <span>Compress to 50KB (Passport Photo)</span>
                  <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-[#414FA8] transition-colors" />
                </Link>
              </div>
            </div>

            {/* Privacy Guarantee */}
            <div className="bg-white p-4 rounded-[4px] border border-gray-200 text-xs text-gray-600 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-gray-800">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>100% Private &amp; Secure</span>
              </div>
              <p className="text-[11px] leading-relaxed text-gray-500">
                Your photograph and signature are rendered directly inside your web browser. No files are uploaded to any external server.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
