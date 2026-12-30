'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Zap, Lock } from 'lucide-react';

const KB_TAGS = [
  { label: '15 KB Photo / Sign', href: '/tools/compress-image-to-15kb' },
  { label: 'JPG to KB', href: '/tools/jpg-to-kb' },
  { label: '20 KB Photo', href: '/tools/compress-image-to-20kb' },
  { label: '40 KB Photo', href: '/tools/compress-image-to-40kb' },
  { label: '50 KB Photo', href: '/tools/compress-image-to-50kb' },
  { label: '100 KB Photo', href: '/tools/compress-image-to-100kb' },
  { label: '150 KB Photo', href: '/tools/compress-image-to-150kb' },
  { label: '140 KB PDF', href: '/tools/compress-pdf-140kb' },
  { label: 'JPG to PDF 150 KB', href: '/tools/jpg-to-pdf-under-150kb' },
  { label: 'JPG to PDF 500 KB', href: '/tools/jpg-to-pdf-under-500kb' },
  { label: '3.5×4.5 cm Photo', href: '/tools/resize-image-3-5cm-4-5cm' },
  { label: 'Passport Photo Maker', href: '/tools/passport-photo-maker' },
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
            <p className="font-bold text-sm text-gray-100">100% Client-Side Safe</p>
            <p className="text-[11px] text-gray-400 max-w-[250px]">Files never leave your browser. Zero server uploads.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="p-2.5 bg-gray-800 rounded-full text-amber-400">
              <Zap className="w-5 h-5" />
            </div>
            <p className="font-bold text-sm text-gray-100">WASM Powered Speed</p>
            <p className="text-[11px] text-gray-400 max-w-[250px]">Instant compression utilizing local device power.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="p-2.5 bg-gray-800 rounded-full text-emerald-400">
              <Lock className="w-5 h-5" />
            </div>
            <p className="font-bold text-sm text-gray-100">Forever Free</p>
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
                <Image src="/logo.png" alt="SizeSnap Logo" width={32} height={32} referrerPolicy="no-referrer" className="w-8 h-8 opacity-90 group-hover:opacity-100 transition-opacity" />
                <span className="text-xl font-bold text-white tracking-tight">Size<span className="text-[#6366F1]">Snap</span></span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              The smartest, fastest, and most secure toolkit for resizing images and PDFs perfectly tailored for Indian Government Exams, University portals, and quick daily utility.
            </p>
          </div>

          {/* Compress Links */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-gray-100 tracking-wide">Core Resizers</h2>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link prefetch={false} href="/tools/compress-image-to-15kb" className="hover:text-[#6366F1] transition-colors">Resize Image to 15KB</Link></li>
              <li><Link prefetch={false} href="/tools/jpg-to-kb" className="hover:text-[#6366F1] transition-colors">JPG to KB Converter</Link></li>
              <li><Link prefetch={false} href="/tools/resize-image-3-5cm-4-5cm" className="hover:text-[#6366F1] transition-colors">3.5×4.5 cm (4.5×3.5 cm)</Link></li>
              <li><Link prefetch={false} href="/tools/compress-image-to-40kb" className="hover:text-[#6366F1] transition-colors">Compress Image to 40KB</Link></li>
              <li><Link prefetch={false} href="/tools/compress-image-to-100kb" className="hover:text-[#6366F1] transition-colors">Compress Image to 100KB</Link></li>
              <li><Link prefetch={false} href="/tools/compress-image-to-150kb" className="hover:text-[#6366F1] transition-colors">Compress Image to 150KB</Link></li>
              <li><Link prefetch={false} href="/tools/reduce-image-size-in-kb" className="hover:text-[#6366F1] transition-colors">Reduce Image Size in KB</Link></li>
              <li><Link prefetch={false} href="/tools/jpg-to-pdf-under-150kb" className="hover:text-[#6366F1] transition-colors">JPG to PDF Under 150KB</Link></li>
              <li><Link prefetch={false} href="/tools/jpg-to-pdf-under-500kb" className="hover:text-[#6366F1] transition-colors">JPG to PDF Under 500KB</Link></li>
            </ul>
          </div>

          {/* Hubs & Guides */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-gray-100 tracking-wide">Explore Hubs</h2>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link prefetch={false} href="/exams" className="hover:text-[#6366F1] transition-colors">Govt Exam Photo Presets</Link></li>
              <li><Link prefetch={false} href="/guides" className="hover:text-[#6366F1] transition-colors">Hindi &amp; English Exam Guides</Link></li>
              <li><Link prefetch={false} href="/blog" className="hover:text-[#6366F1] transition-colors">SizeSnap Guides &amp; Blog</Link></li>
              <li><Link prefetch={false} href="/image-tools" className="hover:text-[#6366F1] transition-colors">Image Compression Tools</Link></li>
              <li><Link prefetch={false} href="/pdf-tools" className="hover:text-[#6366F1] transition-colors">PDF Security &amp; Compression</Link></li>
              <li><Link prefetch={false} href="/student-tools" className="hover:text-[#6366F1] transition-colors">Student Tools Hub</Link></li>
              <li><Link prefetch={false} href="/student-calculators" className="hover:text-[#6366F1] transition-colors">Student Calculators (CGPA, Marks)</Link></li>
              <li><Link prefetch={false} href="/finance-calculators" className="hover:text-[#6366F1] transition-colors">Finance &amp; Tax Calculators</Link></li>
              <li><Link prefetch={false} href="/business-tools" className="hover:text-[#6366F1] transition-colors">Business &amp; GST PDF Makers</Link></li>
              <li><Link prefetch={false} href="/device-tools" className="hover:text-[#6366F1] transition-colors">Device &amp; Sensor Tests</Link></li>
              <li><Link prefetch={false} href="/tools" className="hover:text-[#6366F1] transition-colors font-medium">Browse All Tools &rarr;</Link></li>
            </ul>
          </div>
        </div>

        {/* Popular Tags */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-gray-400 uppercase tracking-wider mr-2">Quick Tags:</span>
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
          <p className="text-[11px] text-gray-400 text-center sm:text-left leading-relaxed">
            Independent Utility Notice: SizeSnap.in is privately operated and is not affiliated with SSC, UPSC, NTA, IBPS, Indian Railways, Sarathi Parivahan, or any government body.
          </p>
        </div>
      </div>
    </footer>
  );
}
