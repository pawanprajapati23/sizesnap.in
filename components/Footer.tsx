'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Zap, Lock } from 'lucide-react';

const KB_TAGS = [
  { label: '10 KB', href: '/tools/compress-image-to-10kb' },
  { label: '11 KB Photo', href: '/tools/compress-image-to-11kb' },
  { label: '12 KB Photo', href: '/tools/compress-image-to-12kb' },
  { label: '13 KB Photo', href: '/tools/compress-image-to-13kb' },
  { label: '14 KB Size', href: '/tools/14kb-photo-size' },
  { label: '15 KB Photo', href: '/tools/compress-image-to-15kb' },
  { label: '20 KB (Govt)', href: '/tools/compress-image-to-20kb' },
  { label: '28 KB', href: '/tools/compress-image-to-28kb' },
  { label: '30 KB (Sign)', href: '/tools/compress-image-to-30kb' },
  { label: '40 KB', href: '/tools/compress-image-to-40kb' },
  { label: '50 KB', href: '/tools/compress-image-to-50kb' },
  { label: '100 KB', href: '/tools/compress-image-to-100kb' },
  { label: '110 KB Photo', href: '/tools/110kb-photo-size' },
  { label: '150 KB', href: '/tools/compress-image-to-150kb' },
  { label: 'PDF Under 150 KB', href: '/tools/jpg-to-pdf-under-150kb' },
  { label: 'PDF Under 200 KB', href: '/tools/jpg-to-pdf-under-200kb' },
  { label: 'PDF Under 100 KB', href: '/tools/jpg-to-pdf-under-100kb' },
  { label: 'PDF Under 500 KB', href: '/tools/jpg-to-pdf-under-500kb' },
  { label: 'PDF 12 KB', href: '/tools/compress-pdf-12kb' },
  { label: 'PDF 100 KB', href: '/tools/compress-pdf-100kb' },
  { label: 'PDF 140 KB', href: '/tools/compress-pdf-140kb' },
  { label: 'Shadow Remover', href: '/tools/remove-shadow-from-document' },
  { label: '20-50 KB', href: '/tools/compress-image-between-20kb-to-50kb' },
  { label: '10-20 KB', href: '/tools/compress-image-between-10kb-to-20kb' },
  { label: '30-70 KB', href: '/tools/compress-image-between-30kb-to-70kb' },
  { label: '5 KB Sign', href: '/tools/compress-image-to-5kb' },
  { label: '3.5x4.5 cm', href: '/tools/resize-image-3-5cm-4-5cm' },
  { label: 'Name & Date Photo', href: '/tools/add-name-and-date-on-photo' },
  { label: 'White BG Photo', href: '/tools/white-background-passport-photo' },
  { label: 'Doc Scanner', href: '/tools/document-scanner' },
  { label: 'Unlock PDF', href: '/tools/unlock-pdf' },
  { label: 'Protect PDF', href: '/tools/protect-pdf' },
  { label: 'Sign PDF', href: '/tools/sign-pdf' },
  { label: 'GPS Speedometer', href: '/tools/speedometer' },
  { label: 'URL Shortener', href: '/tools/url-shortener' },
  { label: 'Speaker Water Ejector', href: '/tools/speaker-water-ejector' },
  { label: 'Online Ruler (cm/in)', href: '/tools/online-ruler' },
  { label: 'QR & Barcode Scanner', href: '/tools/qr-barcode-scanner' },
  { label: 'Decibel (dB) Meter', href: '/tools/sound-level-meter' },
  { label: 'Screen Ring Light', href: '/tools/screen-ring-light' },
  { label: 'Bubble Level', href: '/tools/bubble-level' },
  { label: 'Digital Compass', href: '/tools/digital-compass' },
  { label: 'Refresh Rate (Hz)', href: '/tools/refresh-rate-test' },
  { label: 'Multi-Touch Test', href: '/tools/multi-touch-test' },
  { label: 'Internet Speed Test', href: '/tools/internet-speed-test' },
  { label: 'Battery Estimator', href: '/tools/battery-health-estimator' },
  { label: 'GPS Altitude Meter', href: '/tools/altitude-meter' },
  { label: 'Step Counter', href: '/tools/pedometer-step-counter' },
  { label: 'UPI QR Generator', href: '/tools/upi-qr-generator' },
  { label: 'Wi-Fi QR Generator', href: '/tools/wifi-qr-generator' },
  { label: 'Metronome & BPM', href: '/tools/metronome' },
  { label: 'Guitar Tuner', href: '/tools/instrument-tuner' },
  { label: 'Morse Code Flash', href: '/tools/morse-code-transmitter' },
  { label: 'Online Mirror', href: '/tools/mirror-mode' },
  { label: 'Magnifying Glass', href: '/tools/magnifying-glass' },
  { label: 'SIP & Step-Up SIP', href: '/tools/sip-calculator' },
  { label: 'Fixed Deposit (FD)', href: '/tools/fd-calculator' },
  { label: '15-Year PPF', href: '/tools/ppf-calculator' },
  { label: 'Home Loan EMI', href: '/tools/home-loan-emi-calculator' },
  { label: 'Lumpsum & CAGR', href: '/tools/lumpsum-calculator' },
  { label: 'In-Hand Salary (2026)', href: '/tools/salary-in-hand-calculator' },
  { label: 'GST Invoice PDF', href: '/tools/gst-invoice-generator' },
  { label: 'HRA Rent Receipt', href: '/tools/rent-receipt-generator' },
  { label: 'Salary Slip PDF', href: '/tools/salary-slip-generator' },
  { label: 'Resume & Biodata PDF', href: '/tools/resume-biodata-maker' },
  { label: 'Typing Speed Test', href: '/tools/typing-speed-test' },
  { label: 'Exam Age Eligibility', href: '/tools/exam-age-eligibility-calculator' },
  { label: 'Kruti Dev ↔ Unicode', href: '/tools/kruti-dev-to-unicode' },
  { label: 'SWP Calculator', href: '/tools/swp-calculator' },
  { label: 'RD Calculator', href: '/tools/rd-calculator' },
  { label: 'EPF Corpus', href: '/tools/epf-calculator' },
  { label: 'Gratuity India', href: '/tools/gratuity-calculator' },
  { label: 'Gold + 3% GST', href: '/tools/gold-jewellery-price-calculator' },
  { label: 'BMI Calculator', href: '/tools/bmi-calculator' },
  { label: 'Calorie & TDEE', href: '/tools/calorie-tdee-calculator' },
  { label: 'Buy vs Rent Home', href: '/tools/buy-vs-rent-calculator' },
  { label: 'WhatsApp Direct Chat', href: '/tools/whatsapp-direct-chat' },
  { label: 'Income Tax FY 26–27', href: '/tools/income-tax-calculator' },
  { label: 'GST Calculator', href: '/tools/gst-calculator' },
  { label: 'Car & Personal Loan EMI', href: '/tools/loan-emi-calculator' },
  { label: 'Marriage Biodata PDF', href: '/tools/marriage-biodata-maker' },
  { label: 'Visa Photo Maker', href: '/tools/visa-photo-maker' },
];

export function Footer() {
  return (
    <footer className="mt-16 bg-[#0B0F19] border-t border-gray-800 text-gray-300 font-sans relative overflow-hidden">
      
      {/* 1. Value Proposition & Trust Badges Strip (Dark Theme) */}
      <div className="bg-[#111827] border-b border-gray-800 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center gap-2">
            <div className="p-2.5 bg-gray-800 rounded-full text-blue-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-gray-100">100% Client-Side Safe</h3>
            <p className="text-[11px] text-gray-400 max-w-[250px]">Files never leave your browser. Zero server uploads.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="p-2.5 bg-gray-800 rounded-full text-amber-400">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-gray-100">WASM Powered Speed</h3>
            <p className="text-[11px] text-gray-400 max-w-[250px]">Instant compression utilizing local device power.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="p-2.5 bg-gray-800 rounded-full text-emerald-400">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-gray-100">Forever Free</h3>
            <p className="text-[11px] text-gray-400 max-w-[250px]">No hidden limits, no paywalls, no watermarks.</p>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand & Description (Takes up 2 cols on lg) */}
          <div className="lg:col-span-2 space-y-5">
            <Link prefetch={false} href="/" className="inline-block group">
              <div className="flex items-center gap-2.5">
                <Image src="/logo.png" alt="SizeSnap Logo" width={32} height={32} className="w-8 h-8 opacity-90 group-hover:opacity-100 transition-opacity" />
                <span className="text-xl font-bold text-white tracking-tight">Size<span className="text-[#6366F1]">Snap</span></span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              The smartest, fastest, and most secure toolkit for resizing images and PDFs perfectly tailored for Indian Government Exams, University portals, and quick daily utility.
            </p>
          </div>

          {/* Compress Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-gray-100 tracking-wide">Image Resizer</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link prefetch={false} href="/tools/compress-image-between-20kb-to-50kb" className="hover:text-[#6366F1] transition-colors">Between 20KB to 50KB</Link></li>
              <li><Link prefetch={false} href="/tools/compress-image-to-12kb" className="hover:text-[#6366F1] transition-colors">Compress image to 12kb</Link></li>
              <li><Link prefetch={false} href="/tools/14kb-photo-size" className="hover:text-[#6366F1] transition-colors">14kb photo size resizer</Link></li>
              <li><Link prefetch={false} href="/tools/compress-image-to-20kb" className="hover:text-[#6366F1] transition-colors">Compress image to 20kb</Link></li>
              <li><Link prefetch={false} href="/tools/compress-image-to-40kb" className="hover:text-[#6366F1] transition-colors">Resize image to 40kb</Link></li>
              <li><Link prefetch={false} href="/tools/compress-image-to-50kb" className="hover:text-[#6366F1] transition-colors">Compress image to 50kb</Link></li>
              <li><Link prefetch={false} href="/tools/reduce-image-size-in-kb" className="hover:text-[#6366F1] transition-colors">Reduce image size in kb</Link></li>
            </ul>
          </div>

          {/* Utilities */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-gray-100 tracking-wide">Top Utilities</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link prefetch={false} href="/tools/jpg-to-pdf-under-150kb" className="hover:text-[#6366F1] transition-colors">JPG to PDF Under 150KB</Link></li>
              <li><Link prefetch={false} href="/tools/remove-shadow-from-document" className="hover:text-[#6366F1] transition-colors">Remove Shadow from PDF &amp; Photo</Link></li>
              <li><Link prefetch={false} href="/tools/compress-pdf-140kb" className="hover:text-[#6366F1] transition-colors">Compress PDF to 140KB</Link></li>
              <li><Link prefetch={false} href="/tools/compress-pdf-100kb" className="hover:text-[#6366F1] transition-colors">Compress PDF to 100KB</Link></li>
              <li><Link prefetch={false} href="/tools/unlock-pdf" className="hover:text-[#6366F1] transition-colors">Unlock PDF (Remove Password)</Link></li>
              <li><Link prefetch={false} href="/tools/protect-pdf" className="hover:text-[#6366F1] transition-colors">Protect PDF with Password</Link></li>
              <li><Link prefetch={false} href="/tools/sign-pdf" className="hover:text-[#6366F1] transition-colors">Sign PDF Online Free</Link></li>
              <li><Link prefetch={false} href="/tools/passport-photo-maker" className="hover:text-[#6366F1] transition-colors">Passport photo maker online</Link></li>
              <li><Link prefetch={false} href="/tools/speedometer" className="hover:text-[#6366F1] transition-colors">Live GPS Speedometer (Train/Run)</Link></li>
              <li><Link prefetch={false} href="/tools/url-shortener" className="hover:text-[#6366F1] transition-colors">Free URL Shortener + QR</Link></li>
              <li><Link prefetch={false} href="/tools/sip-calculator" className="hover:text-[#6366F1] transition-colors">SIP &amp; Step-Up SIP Calculator</Link></li>
              <li><Link prefetch={false} href="/tools/salary-in-hand-calculator" className="hover:text-[#6366F1] transition-colors">In-Hand Salary Calculator (FY 26–27)</Link></li>
              <li><Link prefetch={false} href="/tools/home-loan-emi-calculator" className="hover:text-[#6366F1] transition-colors">Home Loan EMI &amp; Prepayment</Link></li>
              <li><Link prefetch={false} href="/tools/gst-invoice-generator" className="hover:text-[#6366F1] transition-colors">Free GST Invoice PDF Maker</Link></li>
              <li><Link prefetch={false} href="/tools/rent-receipt-generator" className="hover:text-[#6366F1] transition-colors">HRA Rent Receipt Generator</Link></li>
              <li><Link prefetch={false} href="/tools/typing-speed-test" className="hover:text-[#6366F1] transition-colors">SSC / CPCT Typing Speed Test</Link></li>
              <li><Link prefetch={false} href="/finance-calculators" className="hover:text-[#6366F1] transition-colors">Finance &amp; Tax Calculators Hub</Link></li>
              <li><Link prefetch={false} href="/business-tools" className="hover:text-[#6366F1] transition-colors">Business &amp; GST PDF Tools Hub</Link></li>
              <li><Link prefetch={false} href="/device-tools" className="hover:text-[#6366F1] transition-colors">Device &amp; Sensor Tests Hub</Link></li>
              <li><Link prefetch={false} href="/tools/income-tax-calculator" className="hover:text-[#6366F1] transition-colors">Income Tax Calculator (FY 26–27)</Link></li>
              <li><Link prefetch={false} href="/tools/marriage-biodata-maker" className="hover:text-[#6366F1] transition-colors">Indian Marriage Biodata PDF</Link></li>
              <li><Link prefetch={false} href="/tools/visa-photo-maker" className="hover:text-[#6366F1] transition-colors">US / UK / Schengen Visa Photo</Link></li>
              <li><Link prefetch={false} href="/exams" className="hover:text-[#6366F1] transition-colors">Photo size for SSC &amp; UPSC</Link></li>
              <li><Link prefetch={false} href="/guides" className="hover:text-[#6366F1] transition-colors">Hindi &amp; English Exam Guides</Link></li>
              <li><Link prefetch={false} href="/blog" className="hover:text-[#6366F1] transition-colors">SizeSnap Guides &amp; Blog</Link></li>
              <li><Link prefetch={false} href="/#directory" className="hover:text-[#6366F1] transition-colors font-medium">All Tools &rarr;</Link></li>
            </ul>
          </div>
        </div>

        {/* Popular Tags */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-gray-500 uppercase tracking-wider mr-2">Quick Tags:</span>
            {KB_TAGS.map((tag) => (
              <Link prefetch={false}
                key={tag.label}
                href={tag.href}
                className="text-xs px-3 py-1.5 rounded bg-gray-800/50 hover:bg-[#6366F1] hover:text-white border border-gray-700/50 text-gray-400 transition-all font-medium"
              >
                {tag.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Copyright & Compliance Bar */}
      <div className="bg-[#06090F] border-t border-gray-800 pb-8 sm:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 space-y-2.5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <p>&copy; 2026 SizeSnap.in. All rights reserved.</p>
            <div className="flex items-center flex-wrap gap-4 font-medium tracking-wide">
              <Link prefetch={false} href="/about" className="hover:text-white transition-colors">About Us</Link>
              <Link prefetch={false} href="/contact" className="hover:text-white transition-colors">Contact</Link>
              <Link prefetch={false} href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link prefetch={false} href="/terms" className="hover:text-white transition-colors">Terms</Link>
              <Link prefetch={false} href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
              <a href="/feed.xml" className="hover:text-white transition-colors">RSS Feed</a>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 text-center sm:text-left leading-relaxed">
            Independent Utility Notice: SizeSnap.in is privately operated and is not affiliated with SSC, UPSC, NTA, IBPS, Indian Railways, Sarathi Parivahan, or any government body.
          </p>
        </div>
      </div>
    </footer>
  );
}
