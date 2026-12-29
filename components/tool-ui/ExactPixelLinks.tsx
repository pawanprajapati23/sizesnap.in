import React from 'react';
import Link from 'next/link';
import { ArrowRight, Maximize2 } from 'lucide-react';

export const EXACT_PIXEL_PAGES = [
  {
    slug: 'resize-image-200x230-pixels',
    label: '200 × 230 px Photo',
    sub: 'IBPS / SBI / HSSC (20–50 KB)',
    href: '/tools/resize-image-200x230-pixels',
  },
  {
    slug: 'resize-image-140x60-pixels',
    label: '140 × 60 px Signature',
    sub: 'IBPS / SBI / SSC (10–20 KB)',
    href: '/tools/resize-image-140x60-pixels',
  },
  {
    slug: 'resize-image-240x240-pixels',
    label: '240 × 240 px Thumb',
    sub: 'IBPS / SBI LTI (20–50 KB)',
    href: '/tools/resize-image-240x240-pixels',
  },
  {
    slug: 'resize-image-800x400-pixels',
    label: '800 × 400 px Declaration',
    sub: 'IBPS / SBI (50–100 KB)',
    href: '/tools/resize-image-800x400-pixels',
  },
  {
    slug: 'resize-image-213x213-pixels',
    label: '213 × 213 px PAN Photo',
    sub: 'NSDL / Protean (300 DPI)',
    href: '/tools/resize-image-213x213-pixels',
  },
  {
    slug: 'resize-image-413x531-pixels',
    label: '413 × 531 px Passport',
    sub: '3.5×4.5 cm (300 DPI, 50 KB)',
    href: '/tools/resize-image-413x531-pixels',
  },
] as const;

export function ExactPixelLinks({ activeSlug }: { activeSlug?: string }) {
  return (
    <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
        <h2 className="text-xs sm:text-sm font-bold text-gray-900 flex items-center gap-1.5">
          <Maximize2 className="h-4 w-4 text-[#414FA8]" />
          <span>Popular Exact-Pixel Exam Resizers (1-Click Presets)</span>
        </h2>
        <Link prefetch={false} href="/tools/resize-image-pixel" className="text-[11px] font-semibold text-[#414FA8] hover:underline">
          Custom PX / CM / MM →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {EXACT_PIXEL_PAGES.map((item) => {
          const isCurrent = item.slug === activeSlug;
          return (
            <Link
              prefetch={false}
              key={item.slug}
              href={item.href}
              className={`p-2.5 rounded-[4px] border text-xs flex items-center justify-between gap-2 transition-colors ${
                isCurrent
                  ? 'border-[#414FA8] bg-[#EEF1FB] text-[#414FA8]'
                  : 'border-gray-200 bg-gray-50/70 hover:bg-[#EEF1FB] hover:border-[#414FA8] text-gray-800'
              }`}
            >
              <div className="min-w-0">
                <span className="block font-bold truncate">{item.label}</span>
                <span className="block text-[11px] text-gray-500 truncate">{item.sub}</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gray-400" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
