import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { CropImageTool } from '@/components/tool-ui/CropImageTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Crop Image - Crop Photos Online Free with Aspect Ratios | SizeSnap',
  description:
    'Crop JPG, PNG, and WebP images online for free. Drag-to-crop rectangle, aspect ratio presets (1:1 square, 16:9 widescreen, 4:3, passport size 3.5:4.5), exact pixel preview, and high-quality export.',
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/crop-image',
  },
  openGraph: {
    title: 'Crop Image - Crop Photos Online Free with Aspect Ratios | SizeSnap',
    description:
      'Fast, intuitive image cropping with aspect ratio presets and instant browser download without quality loss.',
    url: 'https://www.sizesnap.in/tools/crop-image',
  },
};

const RELATED_SLUGS = [
  'flip-image',
  'rotate-image',
  'resize-image-pixel',
  'passport-photo-maker',
  'reduce-image-size-in-kb',
  'compress-image',
];

const FAQS = [
  {
    q: 'Which aspect ratio presets are available in SizeSnap Crop Image?',
    a: 'SizeSnap includes Freeform (unconstrained), 1:1 Square (Instagram profile / DP), 4:3 Standard Photo, 16:9 Widescreen (YouTube thumbnails / presentations), 3:2 Classic Photo, and 3.5:4.5 (Passport / Official Government ID format).',
  },
  {
    q: 'Can I crop to exact pixel coordinates and dimensions?',
    a: 'Yes. As you drag and resize the crop box, live pixel coordinates and dimensions are calculated based on your original full-resolution image.',
  },
  {
    q: 'Does cropping reduce photo quality or resolution?',
    a: 'No. The cropped region is extracted directly from the full-resolution source image using high-quality Canvas interpolation. No artificial compression is applied unless you adjust the quality slider.',
  },
  {
    q: 'Is my photo uploaded to an external server?',
    a: 'No. All image cropping and processing is performed 100% locally inside your browser using HTML5 Canvas. Your photos never leave your device.',
  },
];

export default function CropImagePage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />

      <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <Link prefetch={false} href="/#directory" className="hover:text-[#414FA8] font-medium transition-colors">
            Image Tools
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">Crop Image</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                Crop Image Online
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Easily crop photos to exact dimensions or popular aspect ratios (1:1, 16:9, 4:3, Passport). Drag handles with live pixel dimensions and download instantly.
              </p>
            </div>

            <CropImageTool />

            <div className="bg-white p-4 rounded-[4px] border border-gray-200">
              <span className="text-xs font-bold text-gray-800 block mb-2">
                Frequently Paired Image Tools:
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  prefetch={false}
                  href="/tools/flip-image"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Flip Image →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/rotate-image"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Rotate Image →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/resize-image-pixel"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Resize in Pixels →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-[4px] border border-gray-200 text-xs text-gray-700">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Lock className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">100% Private</span>
                  <span className="text-[11px] text-gray-500">Processed locally in browser</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Aspect Presets</span>
                  <span className="text-[11px] text-gray-500">Square, Widescreen, Passport</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">Full Resolution</span>
                  <span className="text-[11px] text-gray-500">Lossless extraction from source</span>
                </div>
              </div>
            </div>

            {relatedTools.length > 0 && (
              <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">
                  Related Editing Tools
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                  {relatedTools.map((relTool) => (
                    <ToolButton key={relTool.id} tool={relTool} />
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                <HelpCircle className="h-4 w-4 text-[#414FA8]" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3.5">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-800 mb-1">
                      {faq.q}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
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
