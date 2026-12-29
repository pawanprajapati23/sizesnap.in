import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { OnlineRulerTool } from '@/components/tool-ui/OnlineRulerTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import {
  ChevronRight,
  HelpCircle,
  Ruler,
  CheckCircle2,
  CreditCard,
  SlidersHorizontal,
  Smartphone,
  Image as ImageIcon,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Online Digital Ruler – Actual Size cm, mm & Inch | SizeSnap',
  description:
    'Measure real objects directly on your phone or laptop screen with our calibrated actual-size online ruler in cm, mm, and inches. Includes Credit/PAN card calibration.',
  keywords: [
    'online ruler',
    'actual size ruler online',
    'digital ruler cm and inch',
    'screen ruler online',
    'cm ruler actual size',
    'inch ruler on screen',
    'measure photo size online',
    'mm ruler online',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/online-ruler',
  },
  openGraph: {
    title: 'Online Digital Ruler – Actual Size cm, mm & Inch | SizeSnap',
    description:
      'Calibrated actual-size on-screen digital ruler in centimeters, millimeters, and inches with Credit/PAN Card calibration and Passport Photo size overlays.',
    url: 'https://www.sizesnap.in/tools/online-ruler',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Actual Size Online Ruler (cm, mm & inch) | SizeSnap',
    description:
      'Calibrate with any ATM, PAN, or Aadhaar PVC card to turn your phone or monitor into a precise cm & inch ruler.',
  },
};

const RELATED_SLUGS = [
  'resize-image-3-5cm-4-5cm',
  'passport-photo-maker',
  'qr-barcode-scanner',
  'speaker-water-ejector',
  'sound-level-meter',
  'screen-ring-light',
];

const FAQS = [
  {
    q: 'How do I make the online ruler 100% actual physical size on my screen?',
    a: 'Every smartphone and laptop screen has a slightly different pixel density (PPI). Click "Calibrate with Card", hold any standard ATM/Credit Card, PAN Card, or Aadhaar PVC card (all ISO 7810 ID-1 cards are exactly 85.6 mm wide) against the blue outline, and slide until the widths match. Your calibration is saved automatically in your browser.',
  },
  {
    q: 'Can I measure both centimeters (cm/mm) and inches at the same time?',
    a: 'Yes! The top edge displays centimeters and millimeter subdivisions (1 mm ticks), while the bottom edge displays inches divided into 1/16-inch increments. Tapping or dragging anywhere updates the live cm, mm, and inch readouts simultaneously.',
  },
  {
    q: 'Can I use this digital ruler to verify my physical passport photo size?',
    a: 'Yes! Use the "True-Scale Passport Photo & Document Size Check" buttons below the ruler to display an exact 3.5 × 4.5 cm (SSC/UPSC), 5.1 × 5.1 cm (2×2 inch Visa), or 4.0 × 2.0 cm (Signature) box on screen and hold your printed photo over it.',
  },
  {
    q: 'Does browser zoom affect the ruler accuracy?',
    a: 'Yes, keep your browser zoom at 100% (Ctrl+0 on Windows or Cmd+0 on Mac) when calibrating and measuring. Once calibrated at 100% zoom, your scale stays saved for future visits on that device.',
  },
  {
    q: 'Does this online ruler work offline or without installing an app?',
    a: 'Yes, it runs 100% inside your browser using pure client-side math and saves your calibration locally in your device storage—no app install or account required.',
  },
];

export default function OnlineRulerPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'SizeSnap Online Digital Ruler (Actual Size cm & inch)',
        url: 'https://www.sizesnap.in/tools/online-ruler',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        description:
          'Calibrated actual-size on-screen digital ruler in centimeters, millimeters, and inches with 85.6 mm credit/PAN card calibration and passport photo size verification.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in' },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.sizesnap.in/tools' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Online Digital Ruler',
            item: 'https://www.sizesnap.in/tools/online-ruler',
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Calibrate and Measure with the Online Ruler',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Open Card Calibration',
            text: 'Click "Calibrate with Card" and place any standard ATM, Credit, PAN, or Aadhaar PVC card (85.6 mm) against the blue box.',
          },
          {
            '@type': 'HowToStep',
            name: 'Match Exact Card Width',
            text: 'Use the slider or +/- buttons until the on-screen box matches your physical card edge-to-edge, then click Save.',
          },
          {
            '@type': 'HowToStep',
            name: 'Measure Your Object',
            text: 'Place the object along the top cm/mm edge or bottom inch edge and tap/drag the red measurement marker for exact readings.',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <main className="lg:col-span-3 space-y-8">
            <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium">
              <Link prefetch={false} href="/" className="hover:text-[#414FA8] transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-gray-400" />
              <Link prefetch={false} href="/tools" className="hover:text-[#414FA8] transition-colors">
                Tools
              </Link>
              <ChevronRight className="h-3 w-3 text-gray-400" />
              <span className="text-gray-900 font-semibold">Online Ruler</span>
            </nav>

            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#EEF1FB] text-[#414FA8] text-xs font-bold uppercase tracking-wider">
                  <Ruler className="h-3.5 w-3.5" />
                  Actual Size Measurement Tool
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                  <CheckCircle2 className="h-3 w-3" />
                  cm, mm &amp; 1/16&quot; Scale
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 leading-tight">
                On-Screen Digital Ruler – Actual Size cm, mm &amp; Inches
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
                Turn your smartphone, tablet, or laptop screen into a calibrated physical ruler. Measure everyday items, screws, rings, or printed passport photos accurately in centimeters (cm), millimeters (mm), and inches—complete with 10-second Credit/PAN card calibration and horizontal or vertical mode.
              </p>
            </div>

            <OnlineRulerTool />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <CreditCard className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">Card-Verified Accuracy</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Calibrate against any ISO 85.6 mm ATM, PAN, or Aadhaar PVC card for true-to-life scale.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">Interactive Marker Line</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Tap or drag the measurement line for instant cm, mm, and inch conversions.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">Exam Photo Size Boxes</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Built-in true-scale frames for 3.5×4.5 cm SSC/UPSC and 2×2 inch Visa photos.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-sm sm:text-base font-bold text-gray-900">
                Why Calibration Matters for Screen Rulers &amp; Quick Size Reference
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600 leading-relaxed">
                <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1.5">
                  <span className="font-bold text-gray-900 flex items-center gap-1.5">
                    <Smartphone className="h-3.5 w-3.5 text-[#414FA8]" />
                    Why Default 96 PPI Varies Across Devices
                  </span>
                  <p>
                    Web browsers assume a virtual 96 CSS pixels per inch, but physical screens vary widely—a 15.6&quot; Full HD laptop sits near 141 physical PPI, while modern Android and iPhone screens scale differently by device pixel ratio. Matching an 85.6 mm standard card takes 10 seconds and removes hardware guesswork completely.
                  </p>
                </div>

                <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1.5">
                  <span className="font-bold text-gray-900 block">Common Everyday Reference Sizes</span>
                  <p>• <strong>ATM / PAN / Aadhaar PVC Card:</strong> 85.6 mm × 53.98 mm (3.37&quot; × 2.13&quot;)</p>
                  <p>• <strong>Indian Govt Exam Photo (SSC/UPSC):</strong> 3.5 cm × 4.5 cm (35 × 45 mm)</p>
                  <p>• <strong>US Visa / OCI / Passport Square:</strong> 5.1 cm × 5.1 cm (2 × 2 inches)</p>
                  <p>• <strong>Standard A4 Sheet Width:</strong> 21.0 cm × 29.7 cm (210 × 297 mm)</p>
                </div>
              </div>
            </div>

            {relatedTools.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
                  Related Utility &amp; Photo Tools
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {relatedTools.map((tool) => (
                    <ToolButton key={tool.id} tool={tool} />
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                <HelpCircle className="h-4 w-4 text-[#414FA8]" />
                <h2 className="text-sm sm:text-base font-bold text-gray-900">
                  Frequently Asked Questions (FAQs)
                </h2>
              </div>
              <div className="space-y-4 divide-y divide-gray-100">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className={idx > 0 ? 'pt-4' : ''}>
                    <h3 className="text-xs sm:text-sm font-bold text-gray-800 mb-1">{faq.q}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </main>

          <aside className="lg:col-span-1 space-y-6">
            <Sidebar />
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
