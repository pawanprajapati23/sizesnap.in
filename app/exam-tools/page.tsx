import React from 'react';
import Link from 'next/link';
import { CategoryHubPage } from '@/components/templates/CategoryHubPage';
import { CyberCafePresetBar } from '@/components/CyberCafePresetBar';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Exam Tools & Timers | SizeSnap',
  description:
    'Free online exam tools including exam age eligibility calculators, typing speed tests, countdown timers, and document preparation utilities.',
  alternates: {
    canonical: 'https://www.sizesnap.in/exam-tools',
  },
};

export default function ExamToolsPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'Exam Tools', url: '/exam-tools' },
  ];

  const editorialContent = (
    <>
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
          Pre-Submission Checklist for Competitive Exam Forms
        </h2>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          Most form rejections happen due to small formatting mistakes rather than eligibility issues. Run through this checklist before clicking final submit on any SSC, UPSC, Railway, Banking, Defence, or State PSC application.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <li><strong>Verify age cutoff date:</strong> Many notifications calculate age as of a specific date (e.g., 1 August or 1 January) rather than the form deadline.</li>
          <li><strong>Plain background &amp; clear ears:</strong> Keep passport photos bright, forward-facing, with no sunglasses, caps, or heavy filters.</li>
          <li><strong>Exact file extension &amp; size:</strong> Confirm photos and signatures are genuine <code>.jpg</code> files inside the allowed KB range, and certificates are readable PDFs.</li>
          <li><strong>Check the preview screen carefully:</strong> Inspect the uploaded thumbnail on the portal itself before paying the exam fee—once locked, corrections often cost extra or open only briefly.</li>
        </ul>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
        <Link prefetch={false} href="/tools/photo-compliance-checker" className="p-3.5 rounded bg-gray-50 border border-gray-200 hover:border-[#414FA8] transition-colors">
          <strong className="block text-gray-900 mb-1">Exam Photo Compliance Checker →</strong>
          <span className="text-gray-600">Test format, KB bounds, white background &amp; framing before portal upload.</span>
        </Link>
        <Link prefetch={false} href="/tools/upsc-triple-signature-maker" className="p-3.5 rounded bg-gray-50 border border-gray-200 hover:border-[#414FA8] transition-colors">
          <strong className="block text-gray-900 mb-1">UPSC Triple Signature Maker →</strong>
          <span className="text-gray-600">Stack 3 clean vertical signatures on white paper (20–100 KB JPG).</span>
        </Link>
        <Link prefetch={false} href="/tools/neet-finger-thumb-impression-maker" className="p-3.5 rounded bg-gray-50 border border-gray-200 hover:border-[#414FA8] transition-colors">
          <strong className="block text-gray-900 mb-1">NEET Fingers &amp; Thumb Maker →</strong>
          <span className="text-gray-600">Clean or join Left &amp; Right hand impressions (10–200 KB JPG).</span>
        </Link>
        <Link prefetch={false} href="/exams" className="p-3.5 rounded bg-gray-50 border border-gray-200 hover:border-[#414FA8] transition-colors">
          <strong className="block text-gray-900 mb-1">Browse All Exam Photo Presets →</strong>
          <span className="text-gray-600">Dedicated photo &amp; signature resizers matched to major Indian recruitment boards.</span>
        </Link>
        <Link prefetch={false} href="/guides" className="p-3.5 rounded bg-gray-50 border border-gray-200 hover:border-[#414FA8] transition-colors">
          <strong className="block text-gray-900 mb-1">Hindi &amp; English Step-by-Step Guides →</strong>
          <span className="text-gray-600">Mobile tutorials explaining how to fix common upload rejection errors quickly.</span>
        </Link>
      </section>
    </>
  );

  return (
    <CategoryHubPage
      title="Exam Tools"
      description="Prepare for your exams effectively with our collection of online tools designed to track deadlines, check eligibility, and format application files."
      breadcrumbs={breadcrumbs}
      category="exam-tools"
      topSlot={<CyberCafePresetBar locale="en" />}
      editorialContent={editorialContent}
    />
  );
}
