import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { ImageMetadataViewerTool } from '@/components/tool-ui/ImageMetadataViewerTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Image Metadata Viewer - View EXIF, Camera & Image Info Online Free | SizeSnap',
  description:
    'Inspect EXIF photo metadata, camera make and model, ISO, shutter speed, aperture, focal length, image dimensions, and megapixels online for free. Export metadata as JSON. 100% private in browser.',
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/image-metadata-viewer',
  },
  openGraph: {
    title: 'Image Metadata Viewer - View EXIF, Camera & Image Info Online Free | SizeSnap',
    description:
      'Extract EXIF shooting data, camera specs, and image dimensions safely in your browser.',
    url: 'https://www.sizesnap.in/tools/image-metadata-viewer',
  },
};

const RELATED_SLUGS = [
  'image-to-base64',
  'image-color-picker',
  'crop-image',
  'resize-image-pixel',
  'compress-image',
  'reduce-image-size-in-kb',
];

const FAQS = [
  {
    q: 'What is EXIF image metadata?',
    a: 'EXIF (Exchangeable Image File Format) is a standard specifying formats for images recorded by digital cameras and smartphones. It stores camera make, model, shutter speed, aperture, ISO, focal length, date and time, and software details.',
  },
  {
    q: 'Why does my image show "No EXIF Metadata Found"?',
    a: 'Platforms like WhatsApp, Instagram, Facebook, and Twitter/X automatically strip EXIF metadata from uploaded photos to protect user privacy. In addition, screenshots and graphics created in web tools do not contain camera EXIF data.',
  },
  {
    q: 'Can I export the metadata to a file?',
    a: 'Yes. SizeSnap provides a 1-click "Export JSON" button that saves all parsed technical attributes, geometry, and EXIF camera values into a structured JSON file.',
  },
  {
    q: 'Are my private photos uploaded to a cloud server to extract metadata?',
    a: 'No. All EXIF markers and binary tags are parsed directly in your browser using JavaScript ArrayBuffer views. No files are uploaded.',
  },
];

export default function ImageMetadataViewerPage() {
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
          <span className="text-gray-800 font-semibold">Image Metadata Viewer</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                Image Metadata &amp; EXIF Viewer Online
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                Inspect camera settings, shooting parameters (ISO, shutter speed, aperture), image dimensions, megapixels, and color depth with pure client-side binary parsing.
              </p>
            </div>

            <ImageMetadataViewerTool />

            <div className="bg-white p-4 rounded-[4px] border border-gray-200">
              <span className="text-xs font-bold text-gray-800 block mb-2">
                Frequently Paired Tools:
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  prefetch={false}
                  href="/tools/image-color-picker"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Image Color Picker →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/image-to-base64"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Image to Base64 →
                </Link>
                <Link
                  prefetch={false}
                  href="/tools/crop-image"
                  className="px-3 py-1.5 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#E2E7F8] font-medium border border-[#9AA3C8]/40 transition-colors"
                >
                  Crop Image →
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
                  <span className="font-semibold block text-gray-800">Binary EXIF Reader</span>
                  <span className="text-[11px] text-gray-500">Aperture, ISO, Shutter, Camera</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#EEF1FB] text-[#414FA8] shrink-0">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-semibold block text-gray-800">JSON Export</span>
                  <span className="text-[11px] text-gray-500">1-click metadata download</span>
                </div>
              </div>
            </div>

            {relatedTools.length > 0 && (
              <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">
                  Related Analysis Tools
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
