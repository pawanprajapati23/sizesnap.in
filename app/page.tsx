import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Award, BookOpen, ArrowRight, FileText, Smartphone, Landmark, Briefcase } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { HeroQuickDropzone } from '@/components/HeroQuickDropzone';
import { ToolDirectory } from '@/components/ToolDirectory';
import { ExactPixelLinks } from '@/components/tool-ui/ExactPixelLinks';
import { Sidebar } from '@/components/Sidebar';
import { Footer } from '@/components/Footer';
import FAQSection from '@/components/FAQSection';
import { EXAM_PRESETS } from '@/data/exam-presets';
import { GUIDES_LIST } from '@/data/guides';
import { getPublishedArticles } from '@/lib/blog';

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
  'upsssc-pet-vdo-photo-signature-resizer',
  'ugc-net-csir-net-photo-signature-resizer',
  'cat-xat-mba-photo-signature-resizer',
  'clat-ailet-law-photo-signature-resizer',
  'mpsc-photo-signature-resizer',
  'tnpsc-photo-signature-resizer',
  'afcat-air-force-photo-signature-resizer',
  'nda-cds-upsc-defence-photo-signature-resizer',
  'voter-id-form-6-nvsp-photo-resizer',
  'kerala-psc-thulasi-photo-signature-resizer',
  'hssc-cet-haryana-photo-signature-resizer',
  'wbpsc-wbp-photo-signature-resizer',
  'pan-card-nsdl-uti-photo-signature-resizer',
];

const TRENDING_DEVICE_TOOLS = [
  { name: 'Internet Speed & Ping Test', desc: 'Check Mbps, Ping & Jitter', href: '/tools/internet-speed-test' },
  { name: 'UPI QR Code Generator', desc: 'Custom ₹ Amount QR Card', href: '/tools/upi-qr-generator' },
  { name: 'Wi-Fi QR Code Generator', desc: 'Instant Scan-to-Connect', href: '/tools/wifi-qr-generator' },
  { name: 'Speaker Water Ejector', desc: '165Hz Sound Cleaner', href: '/tools/speaker-water-ejector' },
  { name: 'On-Screen Digital Ruler', desc: 'Calibrated cm & inch', href: '/tools/online-ruler' },
  { name: 'QR & Barcode Scanner', desc: 'Live Camera & Image Scan', href: '/tools/qr-barcode-scanner' },
  { name: 'Decibel (dB) Sound Meter', desc: 'Real-Time Noise Check', href: '/tools/sound-level-meter' },
  { name: 'Screen Ring Light', desc: 'Warm/Cool Selfie Light', href: '/tools/screen-ring-light' },
  { name: 'Refresh Rate (Hz) Test', desc: '60/120/144Hz FPS Meter', href: '/tools/refresh-rate-test' },
  { name: 'Digital Compass & Vastu', desc: 'Live Azimuth Degrees', href: '/tools/digital-compass' },
  { name: 'Online Mirror Mode', desc: 'HD Front Camera + Light', href: '/tools/mirror-mode' },
  { name: 'Magnifying Glass (8x)', desc: 'Zoom + Freeze + Torch', href: '/tools/magnifying-glass' },
];

const FINANCE_AND_PDF_TOOLS = [
  { name: 'Income Tax Calculator (FY 26–27)', desc: 'Old vs New + ₹12.75L Rule', href: '/tools/income-tax-calculator', badge: 'Tax 2026' },
  { name: 'SIP & Step-Up SIP Calculator', desc: 'Mutual Fund Wealth Plan', href: '/tools/sip-calculator', badge: 'Finance' },
  { name: 'CTC to In-Hand Salary (FY 26–27)', desc: 'Monthly Take-Home & PF', href: '/tools/salary-in-hand-calculator', badge: 'Salary' },
  { name: 'Home Loan EMI & Prepayment', desc: 'Save Lakhs in Interest', href: '/tools/home-loan-emi-calculator', badge: 'Home Loan' },
  { name: 'Car, Personal & Study Loan EMI', desc: 'Down Payment + CSV Export', href: '/tools/loan-emi-calculator', badge: 'Loan EMI' },
  { name: 'GST Calculator India', desc: 'Add/Remove · CGST & SGST', href: '/tools/gst-calculator', badge: 'Business' },
  { name: 'Fixed Deposit (FD) Calculator', desc: 'Quarterly + Senior +0.5%', href: '/tools/fd-calculator', badge: 'Bank FD' },
  { name: '15-Year Tax-Free PPF Calculator', desc: 'EEE Passbook Schedule', href: '/tools/ppf-calculator', badge: 'Tax-Free' },
  { name: 'Unlock PDF (Remove Password)', desc: 'Aadhaar & Bank PDFs', href: '/tools/unlock-pdf', badge: 'PDF Safe' },
  { name: 'Sign PDF Online Free', desc: 'Draw or Stamp eSignature', href: '/tools/sign-pdf', badge: 'PDF Safe' },
];

const BUSINESS_EXAM_HEALTH_TOOLS = [
  { name: 'Free GST Invoice Generator', desc: 'A4 Tax Bill PDF + UPI QR', href: '/tools/gst-invoice-generator', badge: 'Business' },
  { name: 'Indian Marriage Biodata PDF', desc: 'Traditional Frame + Photo', href: '/tools/marriage-biodata-maker', badge: 'Biodata' },
  { name: 'Visa & Passport Photo Maker', desc: 'US 2×2, UK, Schengen, UAE', href: '/tools/visa-photo-maker', badge: 'Visa 300DPI' },
  { name: 'HRA Rent Receipt PDF Maker', desc: 'Monthly Tax Proof + Stamp Box', href: '/tools/rent-receipt-generator', badge: 'Tax Proof' },
  { name: 'Monthly Salary Slip PDF', desc: 'Corporate Payslip + UAN/EPF', href: '/tools/salary-slip-generator', badge: 'Payroll' },
  { name: 'ATS Resume & Biodata Maker', desc: 'Watermark-Free Clean A4 PDF', href: '/tools/resume-biodata-maker', badge: 'Resume' },
  { name: 'Typing Speed Test (WPM)', desc: 'SSC CGL/CHSL & CPCT Mode', href: '/tools/typing-speed-test', badge: 'Exam Prep' },
  { name: '2026 Exam Age Eligibility', desc: 'SSC, UPSC, Agniveer, RRB', href: '/tools/exam-age-eligibility-calculator', badge: 'Exam Prep' },
  { name: 'Kruti Dev ↔ Mangal Unicode', desc: 'Instant 2-Way Hindi Converter', href: '/tools/kruti-dev-to-unicode', badge: 'Hindi Font' },
  { name: 'Gold Jewellery + 3% GST Bill', desc: '22K (916) Making Charges Check', href: '/tools/gold-jewellery-price-calculator', badge: 'Gold Bill' },
  { name: 'BMI & Daily Calorie (TDEE)', desc: 'Ideal Weight, Protein & Water', href: '/tools/bmi-calculator', badge: 'Health' },
  { name: 'ID Card A4 Print & Merger', desc: 'Aadhaar, PAN, Voter ID (1–4 Copies)', href: '/tools/id-card-front-back-merger', badge: 'Cyber Cafe' },
  { name: 'WhatsApp Direct Chat + QR', desc: 'Message Without Saving Number', href: '/tools/whatsapp-direct-chat', badge: 'Daily Use' },
];

export default async function HomePage() {
  const featuredExams = FEATURED_EXAM_SLUGS.map((slug) =>
    EXAM_PRESETS.find((e) => e.slug === slug)
  ).filter((e): e is (typeof EXAM_PRESETS)[number] => Boolean(e));

  const featuredGuides = GUIDES_LIST.slice(0, 4);
  const allPublished = await getPublishedArticles();
  const featuredArticles = allPublished
    .filter((a) => !a.noIndex)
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
            <ExactPixelLinks />

            {/* Showcase Hub 1: Trending Daily Utilities & Device Tools */}
            <section className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#333333] flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-[#414FA8]" />
                    Trending Daily Utilities &amp; Device Tools
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Zero-download browser utilities for Wi-Fi speed, UPI QR, speaker water ejection, sensors &amp; display tests.
                  </p>
                </div>
                <Link
                  href="/device-tools"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#414FA8] hover:underline"
                >
                  <span>All 25+ Device Tools</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {TRENDING_DEVICE_TOOLS.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group p-3 rounded-[4px] border border-gray-200 bg-gray-50/70 hover:bg-[#EEF1FB] hover:border-[#414FA8] transition-colors flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-gray-900 group-hover:text-[#414FA8] truncate">
                        {tool.name}
                      </span>
                      <span className="block text-[11px] text-gray-500 truncate mt-0.5">
                        {tool.desc}
                      </span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-gray-400 group-hover:text-[#414FA8] shrink-0" />
                  </Link>
                ))}
              </div>
            </section>

            {/* Showcase Hub 2: Personal Finance Calculators & Private PDF Security */}
            <section className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#333333] flex items-center gap-2">
                    <Landmark className="h-4 w-4 text-[#414FA8]" />
                    Personal Finance Calculators &amp; Private PDF Security
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Indian SIP, FD, PPF, Home Loan EMI, FY 2026–27 Salary Tax calculators &amp; 100% private PDF password tools.
                  </p>
                </div>
                <Link
                  href="/finance-calculators"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#414FA8] hover:underline"
                >
                  <span>All Finance Calculators</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FINANCE_AND_PDF_TOOLS.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group p-3 rounded-[4px] border border-gray-200 bg-gray-50/70 hover:bg-[#EEF1FB] hover:border-[#414FA8] transition-colors flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#414FA8] truncate">
                          {tool.name}
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                          {tool.badge}
                        </span>
                      </div>
                      <span className="block text-[11px] text-gray-500 truncate mt-0.5">
                        {tool.desc}
                      </span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-gray-400 group-hover:text-[#414FA8] shrink-0" />
                  </Link>
                ))}
              </div>
            </section>

            {/* Showcase Hub 3: Business PDF Makers, Typing Test & Health Tools */}
            <section className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#333333] flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-[#414FA8]" />
                    Business PDF Makers, Typing Test &amp; Daily Life Tools
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    GST Invoices, HRA Rent Receipts, Salary Slips, Marriage Biodata, SSC Typing Test, Kruti Dev &amp; Fitness tools.
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <Link href="/business-tools" className="inline-flex items-center gap-1 text-[#414FA8] hover:underline">
                    <span>All Business Tools</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/tools/buy-vs-rent-calculator" className="text-[#414FA8] hover:underline">
                    Buy vs Rent →
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {BUSINESS_EXAM_HEALTH_TOOLS.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group p-3 rounded-[4px] border border-gray-200 bg-gray-50/70 hover:bg-[#EEF1FB] hover:border-[#414FA8] transition-colors flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-gray-900 group-hover:text-[#414FA8] truncate">
                          {tool.name}
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                          {tool.badge}
                        </span>
                      </div>
                      <span className="block text-[11px] text-gray-500 truncate mt-0.5">
                        {tool.desc}
                      </span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-gray-400 group-hover:text-[#414FA8] shrink-0" />
                  </Link>
                ))}
              </div>
            </section>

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

          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              Quick Reference: Typical Photo, Signature &amp; PDF Limits
            </h3>
            <div className="overflow-x-auto border border-gray-200 rounded-md">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="py-2.5 px-3 font-semibold text-gray-800">Portal / Exam</th>
                    <th className="py-2.5 px-3 font-semibold text-gray-800">Passport Photo</th>
                    <th className="py-2.5 px-3 font-semibold text-gray-800">Signature</th>
                    <th className="py-2.5 px-3 font-semibold text-gray-800">Recommended Tool</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  <tr>
                    <td className="py-2.5 px-3 font-medium text-gray-900">SSC (CGL / CHSL / GD / MTS)</td>
                    <td className="py-2.5 px-3">20 KB – 50 KB JPG</td>
                    <td className="py-2.5 px-3">10 KB – 20 KB JPG</td>
                    <td className="py-2.5 px-3"><Link href="/exams/ssc-photo-signature-resizer" className="text-[#414FA8] font-medium hover:underline">SSC Resizer</Link></td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium text-gray-900">UPSC (OTR / CSE / NDA)</td>
                    <td className="py-2.5 px-3">20 KB – 300 KB JPG</td>
                    <td className="py-2.5 px-3">20 KB – 300 KB JPG</td>
                    <td className="py-2.5 px-3"><Link href="/exams/upsc-photo-signature-resizer" className="text-[#414FA8] font-medium hover:underline">UPSC Resizer</Link></td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium text-gray-900">NTA (NEET / JEE / CUET)</td>
                    <td className="py-2.5 px-3">10 KB – 200 KB JPG</td>
                    <td className="py-2.5 px-3">4 KB – 30 KB JPG</td>
                    <td className="py-2.5 px-3"><Link href="/exams/neet-jee-photo-signature-resizer" className="text-[#414FA8] font-medium hover:underline">NEET / JEE Tool</Link></td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium text-gray-900">RRB Railway (NTPC / Group D)</td>
                    <td className="py-2.5 px-3">30 KB – 70 KB JPG</td>
                    <td className="py-2.5 px-3">30 KB – 70 KB JPG</td>
                    <td className="py-2.5 px-3"><Link href="/exams/rrb-railway-photo-signature-resizer" className="text-[#414FA8] font-medium hover:underline">RRB Resizer</Link></td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium text-gray-900">PAN Card (NSDL / UTIITSL)</td>
                    <td className="py-2.5 px-3">Under 50 KB / 30 KB</td>
                    <td className="py-2.5 px-3">Under 30 KB JPG</td>
                    <td className="py-2.5 px-3"><Link href="/exams/pan-card-nsdl-uti-photo-signature-resizer" className="text-[#414FA8] font-medium hover:underline">PAN Card Tool</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-gray-500 mt-2">
              Note: Specs are provided for convenience and can change between recruitment cycles. Always verify final rules on the official exam portal before submission. Read more in our <Link href="/disclaimer" className="text-[#414FA8] hover:underline">Disclaimer</Link>.
            </p>
          </div>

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
                      text: 'Yes. All file compression, resizing, and PDF processing runs locally in your browser so your documents are never uploaded to our servers. Standard analytics and advertising cookies used to keep the site free are detailed in our Privacy Policy.',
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
