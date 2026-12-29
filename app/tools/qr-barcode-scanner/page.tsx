import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { QrBarcodeScannerTool } from '@/components/tool-ui/QrBarcodeScannerTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import {
  ChevronRight,
  HelpCircle,
  QrCode,
  CheckCircle2,
  Camera,
  Upload,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Online QR Code & Barcode Scanner (Camera & Image) | SizeSnap',
  description:
    'Scan QR codes, UPI payment codes, Wi-Fi QR, and product barcodes online using your camera or uploaded screenshots. 100% private in-browser scanner—no app needed.',
  keywords: [
    'qr code scanner online',
    'barcode scanner online',
    'scan qr code from image',
    'scan qr code from screenshot',
    'webcam qr scanner',
    'upi qr code reader online',
    'wifi qr code scanner online',
    'free online qr reader',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/qr-barcode-scanner',
  },
  openGraph: {
    title: 'Online QR Code & Barcode Scanner (Camera & Image) | SizeSnap',
    description:
      'Instantly scan QR codes and barcodes via live camera or gallery screenshots. Auto-reads Website links, UPI IDs, and Wi-Fi passwords 100% privately in your browser.',
    url: 'https://www.sizesnap.in/tools/qr-barcode-scanner',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Live QR & Barcode Scanner Online (Camera + Image) | SizeSnap',
    description:
      'Scan QR codes and barcodes from your camera or saved screenshots directly in your browser. Zero uploads.',
  },
};

const RELATED_SLUGS = [
  'url-shortener',
  'webcam-test',
  'document-scanner',
  'online-ruler',
  'speaker-water-ejector',
  'screen-ring-light',
];

const FAQS = [
  {
    q: 'How do I scan a QR code from a screenshot or saved photo?',
    a: 'Click the "Scan Image / Screenshot" tab at the top of the scanner and upload any JPG, PNG, or WebP screenshot from your phone gallery or computer. The scanner decodes the QR code instantly without uploading your image to any server.',
  },
  {
    q: 'Does this scanner read UPI payment QR codes and Wi-Fi QR codes?',
    a: 'Yes! When you scan an Indian UPI QR code (PhonePe, Google Pay, Paytm, BHIM), the scanner automatically extracts the Payee Name, UPI ID, and Amount so you can copy them cleanly. For Wi-Fi QR codes, it reveals the network name (SSID) and password with 1-click copy.',
  },
  {
    q: 'Are my camera frames or uploaded QR images sent to any server?',
    a: 'No. Every camera frame and uploaded image is decoded 100% locally inside your browser using native BarcodeDetector and jsQR engines. Your camera feed and scan history never leave your device.',
  },
  {
    q: 'Which barcode formats are supported?',
    a: 'QR codes work across all browsers (Chrome, Safari, Firefox, Edge on Android, iOS, Windows, and Mac). On Chromium-based browsers (Chrome, Edge, Brave, Android Chrome), the scanner also supports 1D and 2D retail barcodes including EAN-13, EAN-8, UPC-A, Code-128, Code-39, DataMatrix, and PDF417.',
  },
  {
    q: 'Why is the camera not opening on my phone or laptop?',
    a: 'Make sure you tapped "Allow" when your browser requested camera permission, and confirm no other tab (like Zoom or Google Meet) is currently locking your webcam. You can also switch to the "Scan Image / Screenshot" tab anytime without camera access.',
  },
];

export default function QrBarcodeScannerPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'SizeSnap Live QR & Barcode Scanner Online',
        url: 'https://www.sizesnap.in/tools/qr-barcode-scanner',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        description:
          'Free in-browser QR code and barcode scanner supporting live webcam/phone camera scanning and screenshot image uploads with smart UPI and Wi-Fi parsing.',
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
            name: 'QR & Barcode Scanner',
            item: 'https://www.sizesnap.in/tools/qr-barcode-scanner',
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Scan a QR Code or Barcode Online',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Choose Camera or Image Mode',
            text: 'Select "Live Camera Scan" to use your phone camera or webcam, or choose "Scan Image / Screenshot" for saved files.',
          },
          {
            '@type': 'HowToStep',
            name: 'Align or Upload the Code',
            text: 'Hold the QR code or barcode inside the green viewfinder frame or pick your screenshot image.',
          },
          {
            '@type': 'HowToStep',
            name: 'Copy or Open the Decoded Result',
            text: 'View the extracted URL, UPI ID, Wi-Fi password, or barcode number and copy or open it safely.',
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
              <span className="text-gray-900 font-semibold">QR &amp; Barcode Scanner</span>
            </nav>

            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#EEF1FB] text-[#414FA8] text-xs font-bold uppercase tracking-wider">
                  <QrCode className="h-3.5 w-3.5" />
                  Live Camera &amp; Screenshot Reader
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                  <CheckCircle2 className="h-3 w-3" />
                  100% Private Local Scan
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 leading-tight">
                Live QR Code &amp; Barcode Scanner Online (Camera or Screenshot)
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
                Scan any QR code or product barcode directly from your phone camera, laptop webcam, or saved gallery screenshots. Instantly decode website links, UPI payment IDs, Wi-Fi passwords, exam admit card QR codes, and retail EAN/UPC barcodes with zero app downloads and zero server uploads.
              </p>
            </div>

            <QrBarcodeScannerTool />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <Camera className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">Front, Back &amp; Flash Control</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Switch between rear and selfie cameras or toggle flashlight on supported mobile browsers.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <Upload className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">Scan From Screenshots</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Decode WhatsApp QR screenshots, railway tickets, and PDF QR codes without a second phone.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">Smart UPI &amp; Wi-Fi Parser</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Safely inspect links, UPI payee details, and Wi-Fi credentials before opening or connecting.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-sm sm:text-base font-bold text-gray-900">
                Tips for Fast &amp; Safe QR Code Scanning
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600 leading-relaxed">
                <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1.5">
                  <span className="font-bold text-gray-900 flex items-center gap-1.5">
                    <Smartphone className="h-3.5 w-3.5 text-[#414FA8]" />
                    Better Scan Accuracy
                  </span>
                  <p>1. Hold the code 15–25 cm away from your camera so autofocus locks cleanly.</p>
                  <p>2. Avoid strong screen glare on glossy plastic menus or laminated ID cards.</p>
                  <p>3. Need to create your own short link with a downloadable QR code? Try our <Link prefetch={false} href="/tools/url-shortener" className="text-[#414FA8] font-semibold hover:underline">URL Shortener &amp; QR Generator</Link>.</p>
                </div>

                <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1.5">
                  <span className="font-bold text-gray-900 block">Stay Safe from Phishing QR Codes</span>
                  <p>1. Always preview the full domain name shown in our result box before tapping &ldquo;Open Website Link&rdquo;.</p>
                  <p>2. Remember: scanning a UPI QR code is only for paying money—you never need to scan a QR code to receive money.</p>
                </div>
              </div>
            </div>

            {relatedTools.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
                  Related Utility &amp; Camera Tools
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
