import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { ChevronRight, ArrowRight, ShieldCheck, Calculator, HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Indian Personal Finance & Tax Calculators (FY 2026–27) | SizeSnap',
  description:
    'Free Indian finance calculators: Income Tax (FY 2026–27 Old vs New), SIP & Step-Up SIP, Home & Car Loan EMI, GST, In-Hand Salary, FD, PPF, EPF, Gratuity & Gold.',
  keywords: [
    'indian finance calculators',
    'income tax calculator fy 2026-27',
    'sip calculator india',
    'home loan emi calculator',
    'gst calculator india',
    'salary in hand calculator',
    'ppf fd epf gratuity calculator',
  ],
  alternates: { canonical: 'https://www.sizesnap.in/finance-calculators' },
  openGraph: {
    title: 'Indian Personal Finance & Tax Calculators (FY 2026–27) | SizeSnap',
    description:
      'Compare Old vs New Tax Regime, calculate SIP, EMI, GST, In-Hand Salary, FD, PPF, EPF & Gratuity privately in your browser.',
    url: 'https://www.sizesnap.in/finance-calculators',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Indian Personal Finance & Tax Calculators | SizeSnap',
    description:
      '15+ free Indian tax, investment, loan & salary calculators with instant ₹ formatting and zero login.',
  },
};

const FINANCE_SECTIONS = [
  {
    heading: 'Tax, Salary & GST Calculators',
    subtitle: 'Updated for FY 2026–27 Indian Income Tax slabs and standard GST rates.',
    items: [
      {
        title: 'Income Tax Calculator (FY 2026–27)',
        href: '/tools/income-tax-calculator',
        meta: 'Old vs New · ₹12L Rebate',
        desc: 'Compare New Regime (0–4L–8L–12L slabs + marginal relief) against Old Regime deductions (80C, 80D, HRA).',
      },
      {
        title: 'CTC to In-Hand Salary Calculator',
        href: '/tools/salary-in-hand-calculator',
        meta: 'Monthly Take-Home · EPF & Tax',
        desc: 'Break down your annual CTC into monthly in-hand salary after PF, professional tax, and income tax.',
      },
      {
        title: 'GST Calculator India',
        href: '/tools/gst-calculator',
        meta: 'Add / Remove · CGST & SGST',
        desc: 'Calculate GST-exclusive and GST-inclusive prices with instant CGST, SGST, and IGST splits for 3%–28% slabs.',
      },
      {
        title: 'Gold Jewellery Price + 3% GST',
        href: '/tools/gold-jewellery-price-calculator',
        meta: '24K / 22K / 18K · Making Charges',
        desc: 'Verify jeweller bills with gram weight, making charges (% or per gram), hallmarking, and mandatory 3% GST.',
      },
    ],
  },
  {
    heading: 'Mutual Funds, SIP & Retirement Wealth',
    subtitle: 'Plan long-term compounding, regular withdrawals, and government-backed savings.',
    items: [
      {
        title: 'SIP & Step-Up SIP Calculator',
        href: '/tools/sip-calculator',
        meta: 'Mutual Funds · Yearly Schedule',
        desc: 'Model flat monthly SIPs and annual Step-Up SIPs to see how compounding builds ₹1 Crore+ faster.',
      },
      {
        title: 'Lumpsum & CAGR Calculator',
        href: '/tools/lumpsum-calculator',
        meta: 'One-Time · Annualized Return',
        desc: 'Project one-time investment growth or compute exact historical CAGR between start and end values.',
      },
      {
        title: 'SWP (Systematic Withdrawal Plan)',
        href: '/tools/swp-calculator',
        meta: 'Monthly Pension · Corpus Life',
        desc: 'Estimate monthly retirement cash flow and remaining corpus balance from your mutual fund portfolio.',
      },
      {
        title: '15-Year PPF Calculator',
        href: '/tools/ppf-calculator',
        meta: '7.1% p.a. · EEE Tax-Free',
        desc: 'Calculate tax-free Public Provident Fund maturity across 15 years and 5-year extension blocks.',
      },
      {
        title: 'EPF & VPF Corpus Calculator',
        href: '/tools/epf-calculator',
        meta: '8.25% p.a. · Retirement Fund',
        desc: 'Estimate Employees Provident Fund maturity with annual salary hikes, employer share, and VPF top-ups.',
      },
      {
        title: 'Fixed Deposit (FD) Calculator',
        href: '/tools/fd-calculator',
        meta: 'Quarterly Compounding · Senior Rates',
        desc: 'Compute bank FD maturity amounts and interest earned across quarterly, monthly, or annual payouts.',
      },
      {
        title: 'Recurring Deposit (RD) Calculator',
        href: '/tools/rd-calculator',
        meta: 'Monthly Saving · Bank & Post Office',
        desc: 'Calculate Recurring Deposit maturity values using Indian quarterly compounding rules.',
      },
      {
        title: 'Gratuity Calculator India',
        href: '/tools/gratuity-calculator',
        meta: '15/26 Formula · Tax Exemption',
        desc: 'Check statutory gratuity payout for employees completing 5+ years of continuous service.',
      },
    ],
  },
  {
    heading: 'Loans, EMI & Home Decisions',
    subtitle: 'Compare EMIs, prepayment interest savings, and renting vs buying math.',
    items: [
      {
        title: 'Home Loan EMI & Prepayment',
        href: '/tools/home-loan-emi-calculator',
        meta: 'Amortization · Tenure Reduction',
        desc: 'See how paying one extra EMI per year or a lumpsum prepayment cuts years off your home loan.',
      },
      {
        title: 'Car, Personal & Education Loan EMI',
        href: '/tools/loan-emi-calculator',
        meta: 'Down Payment · Processing Fee',
        desc: 'Calculate monthly EMIs, total interest outgo, and full yearly schedule for auto, personal, or study loans.',
      },
      {
        title: 'Buy vs Rent Home Calculator',
        href: '/tools/buy-vs-rent-calculator',
        meta: 'Opportunity Cost · 10–25 Years',
        desc: 'Compare buying a flat on loan against renting and investing the down payment + EMI difference in SIP.',
      },
    ],
  },
];

const FAQS = [
  {
    q: 'Are SizeSnap finance calculators updated for FY 2026–27 Indian tax rules?',
    a: 'Yes. Our Income Tax and CTC to In-Hand Salary calculators reflect the updated New Tax Regime slabs (0–4L at 0%, 4–8L at 5%, 8–12L at 10%, 12–16L at 15%, 16–20L at 20%, 20–24L at 25%, and above 24L at 30%), ₹75,000 Standard Deduction for salaried taxpayers, Section 87A rebate up to ₹12 Lakh taxable income, and Marginal Relief.',
  },
  {
    q: 'Is my salary, loan, or investment data uploaded to any server?',
    a: 'No. Every financial formula runs 100% locally inside your browser using JavaScript. We never ask for your phone number, PAN, or email, and you will never receive spam calls from loan or insurance agents.',
  },
  {
    q: 'How accurate are the Indian numbering and compounding formulas?',
    a: 'All calculators format numbers in Indian Lakh/Crore notation (₹12,50,000) and follow standard Indian banking conventions—quarterly compounding for Bank FD/RD, monthly reducing balance for Home/Car/Personal Loan EMIs, and April–March financial year rules for PPF and EPF.',
  },
];

export default function FinanceCalculatorsHubPage() {
  const allItems = FINANCE_SECTIONS.flatMap((s) => s.items);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Indian Personal Finance & Tax Calculators Hub',
        url: 'https://www.sizesnap.in/finance-calculators',
        description:
          'Collection of 15+ free, privacy-first Indian personal finance, income tax, GST, SIP, EMI, FD, PPF, and retirement calculators.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'Finance Calculators', item: 'https://www.sizesnap.in/finance-calculators' },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'SizeSnap Finance Calculators',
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
          <span className="text-gray-800 font-semibold">Finance Calculators</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <header className="bg-white p-5 sm:p-7 rounded-[4px] border border-gray-200">
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                <Calculator className="h-3.5 w-3.5 text-[#414FA8]" />
                <span>Personal Finance &amp; Tax Suite</span>
                <span aria-hidden="true">·</span>
                <span>FY 2026–27 Ready</span>
                <span aria-hidden="true">·</span>
                <span>15 Free Tools</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1F2937] tracking-tight text-balance mb-2">
                Indian Personal Finance, Tax &amp; Loan Calculators
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">
                Make smarter salary, investment, GST, and loan decisions with transparent Indian Rupee (<span className="tabular-nums">₹</span>) math. Every calculator runs privately in your browser with zero login and zero broker spam.
              </p>
            </header>

            {FINANCE_SECTIONS.map((section) => (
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
                        <span>Open Calculator</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}

            <section className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                <ShieldCheck className="h-4 w-4 text-[#414FA8]" />
                <h2 className="text-base font-bold text-gray-900">Recommended Finance Reading &amp; Guides</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <Link prefetch={false} href="/blog/income-tax-slab-fy-2026-27-old-vs-new-regime-guide" className="p-3.5 rounded-[4px] border border-gray-200 hover:border-[#414FA8] transition-colors">
                  <span className="font-semibold text-gray-900 block">Income Tax Slabs FY 2026–27: Old vs New Regime</span>
                  <span className="text-xs text-gray-500 mt-1 block">₹12.75 Lakh tax-free math, marginal relief &amp; breakeven table.</span>
                </Link>
                <Link prefetch={false} href="/blog/sip-emi-fd-ppf-smart-financial-calculators-india-2026-guide" className="p-3.5 rounded-[4px] border border-gray-200 hover:border-[#414FA8] transition-colors">
                  <span className="font-semibold text-gray-900 block">SIP vs FD vs PPF &amp; Home Loan Prepayment Guide</span>
                  <span className="text-xs text-gray-500 mt-1 block">How 10% Step-Up SIP and 1 extra EMI/year save Lakhs.</span>
                </Link>
                <Link prefetch={false} href="/blog/hra-rent-receipt-tax-saving-rules-india-2026" className="p-3.5 rounded-[4px] border border-gray-200 hover:border-[#414FA8] transition-colors">
                  <span className="font-semibold text-gray-900 block">HRA Rent Receipt &amp; Tax Exemption Rules</span>
                  <span className="text-xs text-gray-500 mt-1 block">Landlord PAN rule, ₹1 revenue stamp &amp; exact 3-rule formula.</span>
                </Link>
                <Link prefetch={false} href="/business-tools" className="p-3.5 rounded-[4px] border border-gray-200 hover:border-[#414FA8] transition-colors">
                  <span className="font-semibold text-gray-900 block">Explore Business &amp; Billing PDF Tools</span>
                  <span className="text-xs text-gray-500 mt-1 block">GST Invoice PDF, Rent Receipts, Salary Slips &amp; UPI QR.</span>
                </Link>
              </div>
            </section>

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
