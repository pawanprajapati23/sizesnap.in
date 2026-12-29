import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ArrowLeft, AlertTriangle, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Disclaimer - Independent Utility Platform | SizeSnap',
  description:
    'Read the official SizeSnap disclaimer regarding independent operation, non-affiliation with Indian government exam portals, accuracy of photo/PDF specifications, and Google AdSense.',
  alternates: {
    canonical: 'https://www.sizesnap.in/disclaimer',
  },
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <Link
          prefetch={false}
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#414FA8] hover:underline mb-4"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Tools
        </Link>

        <div className="bg-white p-6 sm:p-8 rounded-[4px] border border-gray-200 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="h-6 w-6 text-[#414FA8]" />
            <h1 className="text-2xl font-bold text-gray-900">Disclaimer</h1>
          </div>
          <p className="text-xs text-gray-500 mb-6">Last updated: April 2026</p>

          <section className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <div className="p-4 rounded bg-amber-50/70 border border-amber-200 text-amber-950">
              <h2 className="text-sm sm:text-base font-bold text-amber-900 mb-1.5">
                1. Non-Government Affiliation Notice
              </h2>
              <p>
                <strong>SizeSnap.in is an independent, privately owned web utility platform</strong> developed and maintained by Pawan Prajapati. SizeSnap is <strong>NOT affiliated with, endorsed by, authorized by, or officially connected to</strong> the Staff Selection Commission (SSC), Union Public Service Commission (UPSC), National Testing Agency (NTA — NEET, JEE, CUET), IBPS, SBI, Railway Recruitment Boards (RRB), Indian Armed Forces (Agniveer), Ministry of Road Transport &amp; Highways (Sarathi Parivahan), NSDL / UTIITSL (PAN Card), State Police Recruitment Boards, or any other Central or State Government agency.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">
                2. Accuracy of Exam Specifications &amp; Guides
              </h2>
              <p>
                All photo dimensions, file-size limits (KB/MB), DPI specs, and form instructions published across SizeSnap&apos;s tools, exam presets, guides, and blog articles are researched from publicly available recruitment notifications for educational and convenience purposes only. Examination authorities can update their upload guidelines at any time without prior notice. Candidates are strongly advised to verify final requirements directly from the official recruitment portal before submitting any application form.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">
                3. Client-Side Tool Operation &amp; User Responsibility
              </h2>
              <p className="flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Every image compressor, photo resizer, signature tool, and PDF utility on SizeSnap runs 100% locally in your browser. We never upload, inspect, store, or transmit your personal photos, signatures, or PDFs. You are solely responsible for reviewing your downloaded output file (dimensions, clarity, and KB size) before uploading it to any third-party portal.
                </span>
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">
                4. Trademarks &amp; Official Portal Names
              </h2>
              <p>
                All examination names, organization acronyms (such as SSC, UPSC, NEET, JEE, CUET, IBPS, RRB, PAN, Sarathi), and portal titles mentioned on this website are used strictly for descriptive identification so students can locate the right photo or document format. All trademarks and official names belong to their respective authorities.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">
                5. Advertising Disclosure (Google AdSense)
              </h2>
              <p>
                To keep all tools and guides 100% free with zero watermarks or paywalls, SizeSnap participates in third-party advertising programs, including <strong>Google AdSense</strong>. Advertisements displayed on the site are served automatically by Google and its certified partners and do not constitute an endorsement by SizeSnap. Learn more in our{' '}
                <Link prefetch={false} href="/privacy-policy" className="text-[#414FA8] font-semibold hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">6. Contact &amp; Corrections</h2>
              <p>
                If you notice an outdated exam photo/PDF specification or wish to request a correction, please email us at{' '}
                <a
                  href="mailto:diplomawithbtech@gmail.com"
                  className="text-[#414FA8] font-semibold hover:underline"
                >
                  diplomawithbtech@gmail.com
                </a>{' '}
                or visit our{' '}
                <Link prefetch={false} href="/contact" className="text-[#414FA8] font-semibold hover:underline">
                  Contact Us
                </Link>{' '}
                page. We review and update specifications promptly.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
