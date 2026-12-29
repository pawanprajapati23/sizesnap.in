import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { PassportPhotoMaker } from '@/components/tool-ui/PassportPhotoMaker';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight, HelpCircle, Lock, Zap, Shield } from 'lucide-react';
import { FAQSchema, SoftwareAppSchema } from '@/components/SeoSchemas';
import { AdsterraBanner300x250, AdsterraNativeBanner } from '@/components/AdsterraAds';

export const metadata: Metadata = {
  title: '4.5 cm x 3.5 cm Photo Size Online Free — 3.5 x 4.5 cm Resizer',
  description:
    'Resize photo to exact 4.5 cm x 3.5 cm (3.5 x 4.5 cm / 35x45mm, 413×531 px) online free with 20KB–50KB compression for SSC, UPSC & Passport. 100% private.',
  keywords: [
    '4.5 cm x 3.5 cm',
    '4.5 cm x 3.5 cm photo size online free',
    '3.5 cm x 4.5 cm',
    '4.5cm x 3.5cm',
    '3.5 cm x 4.5 cm photo size',
    '4.5 x 3.5 cm photo size',
    'resize image to 3.5cm x 4.5cm',
    '3.5 x 4.5 cm photo converter',
    '3.5 cm x 4.5 cm in pixels at 200 dpi',
    '35mm x 45mm photo resizer online',
    'passport photo size 3.5 x 4.5 cm in kb',
    'photo ko 3.5 x 4.5 cm me kaise convert kare',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/resize-image-3-5cm-4-5cm',
  },
  openGraph: {
    title: '4.5 cm x 3.5 cm & 3.5 x 4.5 cm Photo Size Online Free | SizeSnap',
    description:
      'Free online tool to resize photo to exact 4.5 cm x 3.5 cm / 3.5 x 4.5 cm (35x45 mm) dimensions and 20KB-50KB for Passport, SSC & UPSC forms.',
    url: 'https://www.sizesnap.in/tools/resize-image-3-5cm-4-5cm',
    type: 'website',
  },
};

const RELATED_SLUGS = [
  'passport-photo-maker',
  'resize-image-413x531-pixels',
  'compress-image-to-20kb',
  'compress-image-to-50kb',
  'compress-image-to-15kb',
  'resize-image-pixel',
];

const FAQS = [
  {
    q: 'How to resize an image to 3.5 cm x 4.5 cm online for free?',
    a: 'Upload your picture into SizeSnap. The preset is automatically locked to the official 3.5 × 4.5 cm passport ratio. Crop and center your face, adjust background if needed, and download your ready-to-upload photograph.',
  },
  {
    q: 'Photo ko 3.5cm x 4.5cm me kaise convert karein (फोटो को 3.5 x 4.5 सेमी कैसे बनाएं)?',
    a: 'SizeSnap par apni photo upload karein. 3.5 x 4.5 cm dimension pehle se set hai. Aap crop box adjust karke apna face 70%-80% frame me set karein aur "Download" par click karke turant save karein.',
  },
  {
    q: 'What is 3.5 cm x 4.5 cm in pixels at 300 DPI?',
    a: 'At 300 DPI (print resolution standard), 3.5 cm × 4.5 cm equals exactly 413 pixels (width) × 531 pixels (height). At 200 DPI, it equals 276 × 354 pixels.',
  },
  {
    q: 'Which exams require 3.5cm x 4.5cm photo dimensions?',
    a: 'Almost all Indian government exams mandate 3.5cm × 4.5cm: SSC (CGL, CHSL, MTS, GD Constable), UPSC CSE & OTR, Railway RRB, CTET, State PSCs, and Indian Passport Seva Kendra.',
  },
  {
    q: 'Is my photo private and secure?',
    a: '100% private. All cropping, resizing, and rendering occur locally inside your web browser. Your photo is never uploaded to any remote server.',
  },
];

export default function ResizeImage35cm45cmPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Resize Photo to 4.5 cm x 3.5 cm (3.5 x 4.5 cm) Online Free',
    description: 'Step-by-step instructions to resize passport or govt exam photo to 3.5 cm x 4.5 cm (413x531 px) under 50KB.',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Upload Photo', text: 'Select or drag your JPG/PNG portrait photo into SizeSnap.' },
      { '@type': 'HowToStep', position: 2, name: 'Select 3.5 × 4.5 cm Preset', text: 'Confirm the 3.5 cm width × 4.5 cm height (4.5 cm length × 3.5 cm width) crop box around your face.' },
      { '@type': 'HowToStep', position: 3, name: 'Set KB Limit & Download', text: 'Pick 20KB–50KB output quality and download your exact 3.5 × 4.5 cm JPG photo.' },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
      { '@type': 'ListItem', position: 2, name: 'Image Tools', item: 'https://www.sizesnap.in/image-tools' },
      { '@type': 'ListItem', position: 3, name: '3.5 x 4.5 cm Photo Size', item: 'https://www.sizesnap.in/tools/resize-image-3-5cm-4-5cm' },
    ],
  };

  return (
    <>
      <FAQSchema faqs={FAQS} />
      <SoftwareAppSchema
        name="SizeSnap 4.5 cm x 3.5 cm (3.5 x 4.5 cm) Photo Resizer"
        description="Free online tool to resize images to exact 4.5 cm x 3.5 cm / 3.5 cm x 4.5 cm (35mm x 45mm) dimensions and 20KB-50KB for Indian Passport, SSC, and UPSC forms."
        url="https://www.sizesnap.in/tools/resize-image-3-5cm-4-5cm"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
        <Navbar />

        <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
            <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-gray-400" />
            <Link prefetch={false} href="/image-tools" className="hover:text-[#414FA8] font-medium transition-colors">
              Image Tools
            </Link>
            <ChevronRight className="h-3 w-3 text-gray-400" />
            <span className="text-gray-800 font-semibold">4.5 cm x 3.5 cm / 3.5 x 4.5 cm</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">

              {/* Header Box */}
              <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 text-[11px] font-bold bg-[#EEF1FB] text-[#414FA8] border border-[#9AA3C8]/40 rounded">
                    35 mm × 45 mm (4.5 × 3.5 cm)
                  </span>
                  <span className="px-2 py-0.5 text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded">
                    Govt Exam Verified
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                  4.5 cm x 3.5 cm &amp; 3.5 x 4.5 cm Photo Size Online Free Resizer
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                  Crop and resize photo to exact <strong>4.5 cm × 3.5 cm</strong> (3.5 cm width × 4.5 cm height / 35 × 45 mm) online free for SSC, UPSC, Indian Passport, and state exam forms. Export at 20KB–50KB with optional Name &amp; Date (DOP).
                </p>

                <div className="flex flex-wrap gap-3 mt-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                    <Lock className="h-3 w-3" /> 100% Client-Side Private
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-blue-700 bg-blue-50 px-2 py-1 rounded">
                    <Zap className="h-3 w-3" /> 300 DPI Print Quality
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-purple-700 bg-purple-50 px-2 py-1 rounded">
                    <Shield className="h-3 w-3" /> Zero Watermark
                  </div>
                </div>
              </div>

              {/* Tool Engine */}
              <PassportPhotoMaker />

              <AdsterraBanner300x250 />

              {/* Educational Article Section */}
              <article className="bg-white p-5 sm:p-7 rounded-[4px] border border-gray-200 shadow-xs text-gray-700 text-xs sm:text-sm leading-relaxed space-y-4">
                <h2 className="text-base sm:text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
                  4.5 cm x 3.5 cm vs 3.5 cm x 4.5 cm Passport Photo Size Standard
                </h2>
                <p>
                  Many Indian govt portals write <strong>4.5 cm length × 3.5 cm width</strong> while others write <strong>3.5 cm × 4.5 cm (35 mm × 45 mm)</strong>—both refer to the same vertical portrait passport photograph format used for Indian Passport Seva, SSC (CGL, CHSL, GD, MTS), UPSC OTR, Railway RRB, and State PSC forms.
                </p>

                <div className="overflow-x-auto border border-gray-200 rounded">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-gray-50 border-b border-gray-200 text-gray-800">
                      <tr>
                        <th className="p-2.5">Resolution (DPI)</th>
                        <th className="p-2.5">Width × Height (Pixels)</th>
                        <th className="p-2.5">Recommended Target KB</th>
                        <th className="p-2.5">Direct Pixel Tool</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="p-2.5 font-semibold">300 DPI (Print / Passport)</td>
                        <td className="p-2.5">413 × 531 px</td>
                        <td className="p-2.5">20 KB – 50 KB</td>
                        <td className="p-2.5"><Link prefetch={false} href="/tools/resize-image-413x531-pixels" className="text-[#414FA8] font-semibold underline">413×531 px Tool</Link></td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-semibold">200 DPI (Online Forms)</td>
                        <td className="p-2.5">276 × 354 px</td>
                        <td className="p-2.5">20 KB – 50 KB</td>
                        <td className="p-2.5"><Link prefetch={false} href="/tools/200-dpi-converter" className="text-[#414FA8] font-semibold underline">200 DPI Converter</Link></td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-semibold">100 DPI (Fast Upload)</td>
                        <td className="p-2.5">138 × 177 px</td>
                        <td className="p-2.5">15 KB – 20 KB</td>
                        <td className="p-2.5"><Link prefetch={false} href="/tools/compress-image-to-20kb" className="text-[#414FA8] font-semibold underline">Compress to 20KB</Link></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-xs bg-indigo-50/50 border border-indigo-100 rounded p-3">
                  <strong>Hindi Quick Guide (4.5 x 3.5 cm फोटो कैसे बनाएं):</strong> ऊपर अपनी फोटो अपलोड करें — 3.5 × 4.5 cm रेशियो पहले से सेट है। चेहरा फ्रेम के बीच में सेट करें, चाहें तो Name &amp; Date (DOP) जोड़ें और सीधे 20KB–50KB में डाउनलोड करें।
                </p>

                <h3 className="text-sm font-bold text-gray-900 pt-2">
                  Official Portal Requirements for 3.5 × 4.5 cm Photos:
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-xs">
                  <li><strong>Face Coverage:</strong> Face must occupy between 70% and 80% of the photograph.</li>
                  <li><strong>Background:</strong> Pure white or light plain background without patterns or shadows.</li>
                  <li><strong>Pose:</strong> Frontal facing, head centered, neutral expression, both ears visible.</li>
                  <li><strong>Accessories:</strong> Caps, dark glasses, or scarves obscuring facial features are prohibited.</li>
                </ul>
              </article>

              <AdsterraNativeBanner />

              {/* FAQs Section */}
              <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-base sm:text-lg font-bold text-[#333333] mb-4 flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-[#414FA8]" />
                  Frequently Asked Questions
                </h2>
                <div className="divide-y divide-gray-100">
                  {FAQS.map((faq, idx) => (
                    <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                      <h3 className="font-semibold text-gray-900 text-xs sm:text-sm mb-1">{faq.q}</h3>
                      <p className="text-xs text-gray-600 leading-normal">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Tools */}
              <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-sm font-bold text-gray-800 mb-3">Related Image & Exam Tools</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {relatedTools.map((t) => (
                    <ToolButton key={t.id} tool={t} />
                  ))}
                </div>
              </div>

            </div>

            {/* Sidebar */}
            <div className="w-full lg:col-span-4 xl:col-span-3 space-y-6">
              <Sidebar />
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
