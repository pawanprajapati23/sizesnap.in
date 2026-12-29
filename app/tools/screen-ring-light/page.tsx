import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { ScreenRingLightTool } from '@/components/tool-ui/ScreenRingLightTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import {
  ChevronRight,
  HelpCircle,
  Sun,
  CheckCircle2,
  Sparkles,
  Maximize2,
  Laptop,
  Flashlight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Online Screen Ring Light & Flashlight (Video Calls) | SizeSnap',
  description:
    'Turn your laptop, monitor, or phone screen into a studio selfie ring light, Zoom video call fill light, or fullscreen flashlight with warm/cool Kelvin presets.',
  keywords: [
    'online ring light',
    'screen ring light',
    'virtual ring light for zoom',
    'white screen flashlight',
    'selfie light online',
    'laptop ring light for video calls',
    'bright white screen online',
    'makeup mirror light online',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/screen-ring-light',
  },
  openGraph: {
    title: 'Online Screen Ring Light & Flashlight (Video Calls) | SizeSnap',
    description:
      'Free virtual ring light, softbox glow, and fullscreen screen flashlight with adjustable warmth (2700K–6800K), brightness, and auto Wake Lock.',
    url: 'https://www.sizesnap.in/tools/screen-ring-light',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Screen Ring Light & Fullscreen Flashlight Online | SizeSnap',
    description:
      'Use your screen as a studio ring light for Zoom, Google Meet, selfies, or as an instant emergency flashlight.',
  },
};

const RELATED_SLUGS = [
  'webcam-test',
  'dead-pixel-test',
  'mic-test',
  'speaker-water-ejector',
  'online-ruler',
  'sound-level-meter',
];

const FAQS = [
  {
    q: 'How can I use this online ring light during Zoom, Teams, or Google Meet calls?',
    a: 'Open this page on a second monitor, tablet, or smartphone placed just behind your webcam—or keep it in a split window beside your meeting. Choose "Natural Glow (4500K)" or "Daylight White (5600K)", raise your screen brightness, and launch Fullscreen Light for flattering, shadow-free face lighting.',
  },
  {
    q: 'What is the difference between Ring Light, Full Flashlight, and Softbox Glow?',
    a: 'Ring Light creates a bright circular light halo with a dark center for natural eye catchlights. Full Flashlight illuminates 100% of your display for maximum emergency brightness or backlit tracing. Softbox Glow creates a gentle radial gradient that reduces harsh glare on eyeglasses.',
  },
  {
    q: 'Will my phone or laptop screen turn off while using the ring light?',
    a: 'When you click "Launch Fullscreen Light", our tool automatically activates the browser Screen Wake Lock API (on supported Chrome, Edge, Android, and iOS browsers) so your display stays brightly awake until you exit.',
  },
  {
    q: 'Which color temperature is best for video interviews and selfies?',
    a: 'For most indoor rooms with warm bulbs, "Natural Glow (4500K)" looks balanced and natural. If you sit near a window in daytime, pick "Daylight White (5600K)". For cozy evening lighting or soft portraits, try "Warm Sunset (2700K)" or "Beauty Pink".',
  },
  {
    q: 'Can I use the Full Flashlight mode to trace drawings on paper?',
    a: 'Yes! Switch to "Full Flashlight", select Pure Daylight White (5600K) at 100% brightness, launch Fullscreen Light, tap "Hide UI", and place thin tracing paper gently on top of your tablet or laptop screen.',
  },
];

export default function ScreenRingLightPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'SizeSnap Online Screen Ring Light & Flashlight',
        url: 'https://www.sizesnap.in/tools/screen-ring-light',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        description:
          'Free virtual ring light, softbox studio glow, and fullscreen white-screen flashlight with Kelvin color temperature presets and Screen Wake Lock.',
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
            name: 'Screen Ring Light & Flashlight',
            item: 'https://www.sizesnap.in/tools/screen-ring-light',
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Use Your Screen as a Virtual Ring Light',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Pick a Lighting Mode',
            text: 'Choose Ring Light for video calls, Full Flashlight for maximum brightness, or Softbox Glow for soft fill light.',
          },
          {
            '@type': 'HowToStep',
            name: 'Select Color Temperature',
            text: 'Pick a preset from Warm Sunset (2700K) to Cool Studio (6800K) or choose any custom RGB hue.',
          },
          {
            '@type': 'HowToStep',
            name: 'Launch Fullscreen Light',
            text: 'Click "Launch Fullscreen Light" and raise your device brightness for instant studio illumination.',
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
              <span className="text-gray-900 font-semibold">Screen Ring Light</span>
            </nav>

            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider">
                  <Sun className="h-3.5 w-3.5" />
                  Virtual Studio Lighting &amp; Torch
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                  <CheckCircle2 className="h-3 w-3" />
                  Fullscreen + Screen Wake Lock
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 leading-tight">
                Screen Ring Light &amp; Flashlight Online – Instant Video Call Lighting
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
                Look crisp and well-lit on Zoom, Google Meet, online interviews, selfies, and makeup sessions without buying hardware. Turn any phone, tablet, or monitor into an adjustable virtual ring light, softbox fill light, or bright fullscreen white flashlight with warm-to-cool Kelvin presets.
              </p>
            </div>

            <ScreenRingLightTool />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">2700K – 6800K &amp; RGB</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Match warm room lamps, natural daylight, cool office LEDs, or pick any RGB mood tint.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <Maximize2 className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">Distraction-Free Fullscreen</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Tap anywhere to hide floating controls and keep your screen awake automatically.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <Flashlight className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">3-in-1 Screen Light</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Switch seamlessly between Studio Ring Light, Full-Screen Flashlight, and Softbox Glow.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-sm sm:text-base font-bold text-gray-900">
                Pro Tips for Flattering Video Call &amp; Interview Lighting
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600 leading-relaxed">
                <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1.5">
                  <span className="font-bold text-gray-900 flex items-center gap-1.5">
                    <Laptop className="h-3.5 w-3.5 text-[#414FA8]" />
                    Zoom &amp; Online Interview Setup
                  </span>
                  <p>1. Place the lit screen directly in front of your face—avoid bright windows behind you.</p>
                  <p>2. Wear eyeglasses? Use <strong>Softbox Glow</strong> or tilt the screen slightly higher to remove ring reflections.</p>
                  <p>3. Preview how you look on camera first using our <Link prefetch={false} href="/tools/webcam-test" className="text-[#414FA8] font-semibold hover:underline">Webcam Test tool</Link>.</p>
                </div>

                <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1.5">
                  <span className="font-bold text-gray-900 block">Everyday Uses</span>
                  <p>• <strong>Emergency Power-Cut Lamp:</strong> Soft room illumination using Warm Sunset (2700K).</p>
                  <p>• <strong>Art &amp; Sketch Lightbox:</strong> Bright white fullscreen tracing surface for thin paper.</p>
                  <p>• <strong>Product Photography Fill:</strong> Bounce clean white or colored light onto small items.</p>
                </div>
              </div>
            </div>

            {relatedTools.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
                  Related Camera &amp; Screen Tools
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
