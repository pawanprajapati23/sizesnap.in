import React from 'react';
import Link from 'next/link';
import { Target, FileText, Sparkles } from 'lucide-react';

interface KbTargetPillsProps {
  type?: 'image' | 'pdf';
  activeSlug?: string;
  className?: string;
}

const IMAGE_PILLS = [
  { label: '10 KB (Sign)', href: '/tools/compress-image-to-10kb', slug: 'compress-image-to-10kb', badge: 'Signature' },
  { label: '12 KB (Sign)', href: '/tools/compress-image-to-12kb', slug: 'compress-image-to-12kb' },
  { label: '15 KB (Photo/Sign)', href: '/tools/compress-image-to-15kb', slug: 'compress-image-to-15kb', badge: '#1 Popular' },
  { label: '10–20 KB Range', href: '/tools/compress-image-between-10kb-to-20kb', slug: 'compress-image-between-10kb-to-20kb' },
  { label: '20 KB (Photo)', href: '/tools/compress-image-to-20kb', slug: 'compress-image-to-20kb', badge: 'SSC/UPSC' },
  { label: '20–40 KB Range', href: '/tools/compress-image-between-20kb-to-40kb', slug: 'compress-image-between-20kb-to-40kb' },
  { label: '40 KB (Photo)', href: '/tools/compress-image-to-40kb', slug: 'compress-image-to-40kb' },
  { label: '50 KB (Photo)', href: '/tools/compress-image-to-50kb', slug: 'compress-image-to-50kb', badge: 'Popular' },
  { label: '50–100 KB Range', href: '/tools/compress-image-between-50kb-to-100kb', slug: 'compress-image-between-50kb-to-100kb' },
  { label: '100 KB (Doc)', href: '/tools/compress-image-to-100kb', slug: 'compress-image-to-100kb', badge: 'Admit Card' },
  { label: '150 KB (Doc)', href: '/tools/compress-image-to-150kb', slug: 'compress-image-to-150kb' },
  { label: '200 KB (NTA)', href: '/tools/compress-image-to-200kb', slug: 'compress-image-to-200kb', badge: 'NTA / NET' },
  { label: 'Custom KB', href: '/tools/reduce-image-size-in-kb', slug: 'reduce-image-size-in-kb' },
];

const PDF_PILLS = [
  { label: '12 KB PDF', href: '/tools/compress-pdf-12kb', slug: 'compress-pdf-12kb' },
  { label: '100 KB PDF', href: '/tools/compress-pdf-100kb', slug: 'compress-pdf-100kb', badge: 'Popular' },
  { label: '140 KB PDF', href: '/tools/compress-pdf-140kb', slug: 'compress-pdf-140kb', badge: 'Govt Exams' },
  { label: '200 KB PDF', href: '/tools/compress-pdf-200kb', slug: 'compress-pdf-200kb' },
  { label: 'JPG to PDF 100 KB', href: '/tools/jpg-to-pdf-under-100kb', slug: 'jpg-to-pdf-under-100kb' },
  { label: 'JPG to PDF 150 KB', href: '/tools/jpg-to-pdf-under-150kb', slug: 'jpg-to-pdf-under-150kb', badge: 'Hot' },
  { label: 'JPG to PDF 200 KB', href: '/tools/jpg-to-pdf-under-200kb', slug: 'jpg-to-pdf-under-200kb' },
  { label: 'JPG to PDF 500 KB', href: '/tools/jpg-to-pdf-under-500kb', slug: 'jpg-to-pdf-under-500kb' },
];

export function KbTargetPills({ type = 'image', activeSlug, className = '' }: KbTargetPillsProps) {
  const pills = type === 'pdf' ? PDF_PILLS : IMAGE_PILLS;
  const title = type === 'pdf' ? 'Quick PDF Target Sizes (Govt Portals)' : 'Quick Target KB Sizes (Official Exam Presets)';

  return (
    <div className={`bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-xs sm:text-sm font-bold text-gray-900 flex items-center gap-1.5">
          {type === 'pdf' ? <FileText className="w-4 h-4 text-[#414FA8]" /> : <Target className="w-4 h-4 text-[#414FA8]" />}
          <span>{title}</span>
        </h3>
        <span className="text-[11px] text-gray-500 hidden sm:inline-flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-500" /> Exact KB target in 1-click
        </span>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {pills.map((pill) => {
          const isActive = activeSlug === pill.slug;
          return (
            <Link
              prefetch={false}
              key={pill.slug}
              href={pill.href}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] transition-all font-medium border text-xs ${
                isActive
                  ? 'bg-[#414FA8] text-white border-[#414FA8] shadow-xs'
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-[#EEF1FB] hover:border-[#414FA8] hover:text-[#414FA8]'
              }`}
            >
              <span>{pill.label}</span>
              {pill.badge && (
                <span
                  className={`text-[9px] px-1 py-0.2 rounded font-bold uppercase tracking-tight ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-indigo-50 text-indigo-700 border border-indigo-200/60'
                  }`}
                >
                  {pill.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
