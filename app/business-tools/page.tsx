import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { ChevronRight, ArrowRight, Briefcase, HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free Indian Business, GST Invoice, HR & Office PDF Tools | SizeSnap',
  description:
    'Generate GST Invoices with UPI QR, HRA Rent Receipts, Monthly Salary Slips, ATS Resumes, Marriage Biodata PDF, Sign PDFs & WhatsApp Direct links free in browser.',
  keywords: [
    'free gst invoice generator india',
    'hra rent receipt generator pdf',
    'salary slip generator online',
    'indian marriage biodata maker pdf',
    'upi qr code generator business',
    'sign pdf online free',
    'business pdf tools india',
  ],
  alternates: { canonical: 'https://www.sizesnap.in/business-tools' },
  openGraph: {
    title: 'Free Indian Business, GST Invoice, HR & Office PDF Tools | SizeSnap',
    description:
      'Create print-ready GST invoices, HRA rent receipts, salary slips, resumes, marriage biodata PDFs, UPI QR codes, and signed PDFs locally with zero watermarks.',
    url: 'https://www.sizesnap.in/business-tools',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Business, GST Invoice & Office PDF Tools | SizeSnap',
    description: 'Zero-watermark Indian business document generators, QR tools, and e-commerce utilities.',
  },
};

const BUSINESS_SECTIONS = [
  {
    heading: 'Billing, Tax & HR Document Generators (PDF)',
    subtitle: 'Generate clean, print-ready A4 PDFs with zero watermarks or signup.',
    items: [
      { title: 'Free GST Invoice PDF Generator', href: '/tools/gst-invoice-generator', meta: 'CGST / SGST / IGST · UPI QR', desc: 'Create professional Indian GST tax invoices with HSN/SAC codes, amount in words, and scannable UPI payment QR.' },
      { title: 'GST Calculator (Add / Remove GST)', href: '/tools/gst-calculator', meta: '3% · 5% · 12% · 18% · 28%', desc: 'Quickly compute GST-inclusive or exclusive billing amounts with instant CGST/SGST and IGST breakdown.' },
      { title: 'HRA Rent Receipt Generator PDF', href: '/tools/rent-receipt-generator', meta: '1–12 Months · Landlord PAN', desc: 'Generate monthly or quarterly HRA tax-saving rent receipts in a single clean PDF for HR proof submission.' },
      { title: 'Monthly Salary Slip PDF Generator', href: '/tools/salary-slip-generator', meta: 'Basic · HRA · PF · Net Pay', desc: 'Create structured employee payslips with earnings, statutory deductions, and net pay in Indian words.' },
      { title: 'ATS Resume & Biodata Maker PDF', href: '/tools/resume-biodata-maker', meta: 'Clean A4 · ATS-Friendly', desc: 'Build clean, recruiter-ready single-column resumes and professional biodata PDFs in minutes.' },
      { title: 'Indian Marriage Biodata Maker PDF', href: '/tools/marriage-biodata-maker', meta: 'Traditional Borders · Photo Frame', desc: 'Design elegant traditional marriage biodata PDFs with personal, family, and contact sections.' },
    ],
  },
  {
    heading: 'QR Codes, WhatsApp & Shop Utilities',
    subtitle: 'Essential daily tools for shopkeepers, freelancers, cafes, and offices.',
    items: [
      { title: 'UPI QR Code Generator (Custom Amount)', href: '/tools/upi-qr-generator', meta: 'GPay · PhonePe · Paytm', desc: 'Create printable UPI payment QR posters with locked bill amounts and shop name.' },
      { title: 'Wi-Fi QR Code Generator', href: '/tools/wifi-qr-generator', meta: 'Guest Wi-Fi Card · Instant Scan', desc: 'Generate scannable WPA/WPA2 Wi-Fi QR cards for offices, cafes, and homestays.' },
      { title: 'WhatsApp Direct Chat & Link Generator', href: '/tools/whatsapp-direct-chat', meta: 'No Contact Save · QR Code', desc: 'Message customers on WhatsApp without saving their phone number and create pre-filled wa.me links.' },
      { title: 'Free URL Shortener & QR Code', href: '/tools/url-shortener', meta: 'Short Link · Shareable QR', desc: 'Create compact shareable URLs paired with downloadable QR codes for flyers and invoices.' },
    ],
  },
  {
    heading: 'PDF Signing, Security & Seller Tools',
    subtitle: 'Sign agreements, protect confidential PDFs, and prepare marketplace photos.',
    items: [
      { title: 'Sign PDF Online Free', href: '/tools/sign-pdf', meta: 'Draw / Upload · Transparent Ink', desc: 'Stamp your handwritten signature onto contracts, offer letters, and self-attested forms with vector clarity.' },
      { title: 'Protect PDF with Password', href: '/tools/protect-pdf', meta: 'Client-Side Encryption', desc: 'Lock salary slips, invoices, and confidential client contracts with a password locally.' },
      { title: 'Unlock PDF (Remove Password)', href: '/tools/unlock-pdf', meta: 'Bank Statements · e-Aadhaar', desc: 'Remove known passwords from PDF statements so you can print or merge them smoothly.' },
      { title: 'Shipping Label to A4 Cropper', href: '/tools/shipping-label-to-a4', meta: 'Amazon · Flipkart · Meesho', desc: 'Arrange 4 marketplace shipping labels neatly on a single A4 page to save paper and toner.' },
      { title: 'E-commerce Product Image Maker', href: '/tools/product-image-maker', meta: 'White Padding · Square Fit', desc: 'Resize and pad catalog product photos cleanly for Amazon, Flipkart, Meesho, and Shopify.' },
      { title: 'Visa & International Passport Photo Maker', href: '/tools/visa-photo-maker', meta: 'US · UK · Schengen · Dubai', desc: 'Prepare business travel visa photos to exact embassy dimensions and 4×6 printable sheets.' },
    ],
  },
];

const FAQS = [
  {
    q: 'Are GST invoices, rent receipts, and salary slips completely free without watermarks?',
    a: 'Yes. Every PDF generated on SizeSnap is 100% free, unlimited, and carries zero promotional watermarks or SizeSnap branding so you can send them directly to clients, landlords, or HR teams.',
  },
  {
    q: 'Does SizeSnap store my business GSTIN, client list, or salary figures?',
    a: 'No. All PDFs are compiled directly inside your web browser using client-side JavaScript (jsPDF and pdf-lib). Your financial records, signatures, and client details never leave your device.',
  },
  {
    q: 'Can I print the generated UPI QR and GST invoices directly on A4 paper?',
    a: 'Yes. All document generators output standard A4 portrait PDFs with crisp vector text and high-resolution QR codes that print cleanly on inkjet, laser, and thermal-compatible workflows.',
  },
];

export default function BusinessToolsHubPage() {
  const allItems = BUSINESS_SECTIONS.flatMap((s) => s.items);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Free Indian Business, GST Invoice & Office PDF Tools',
        url: 'https://www.sizesnap.in/business-tools',
        description:
          'Collection of free, zero-watermark Indian business PDF generators, QR makers, PDF signing tools, and e-commerce seller utilities.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'Business & Office Tools', item: 'https://www.sizesnap.in/business-tools' },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'SizeSnap Business & Office Tools',
        itemListElement: allItems.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.title,
          url: `https://www.sizesnap.in${item.href}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">Business &amp; Office Tools</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <header className="bg-white p-5 sm:p-7 rounded-[4px] border border-gray-200">
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                <Briefcase className="h-3.5 w-3.5 text-[#414FA8]" />
                <span>Freelancers, SMBs &amp; Office Productivity</span>
                <span aria-hidden="true">·</span>
                <span>Zero Watermarks</span>
                <span aria-hidden="true">·</span>
                <span>16 Free Tools</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1F2937] tracking-tight text-balance mb-2">
                Free Indian Business, GST Billing &amp; Office PDF Tools
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">
                Create GST tax invoices with UPI QR codes, monthly HRA rent receipts, salary slips, marriage biodata PDFs, signed contracts, and marketplace product sheets directly in your browser.
              </p>
            </header>

            {BUSINESS_SECTIONS.map((section) => (
              <section key={section.heading} className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 space-y-4">
                <div className="border-b border-gray-100 pb-3">
                  <h2 className="text-lg font-bold text-gray-900">{section.heading}</h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-0.5">{section.subtitle}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {section.items.map((item) => (
                    <Link
                      prefetch={false}
                      key={item.href}
                      href={item.href}
                      className="group flex flex-col justify-between p-4 rounded-[4px] border border-gray-200 hover:border-[#414FA8] hover:bg-[#F9FAFF] transition-colors"
                    >
                      <div>
                        <p className="text-[11px] text-gray-500 mb-1">{item.meta}</p>
                        <h3 className="text-sm sm:text-[15px] font-semibold text-gray-900 group-hover:text-[#414FA8] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">{item.desc}</p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-medium text-[#414FA8]">
                        <span>Open Tool</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}

            <section className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                <HelpCircle className="h-4 w-4 text-[#414FA8]" />
                <h2 className="text-base font-bold text-gray-900">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-3.5">
                {FAQS.map((faq) => (
                  <div key={faq.q} className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                    <h3 className="text-sm font-semibold text-gray-800 mb-1">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="w-full lg:col-span-4 xl:col-span-3">
            <Sidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
