import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { SpeakerWaterEjectorTool } from '@/components/tool-ui/SpeakerWaterEjectorTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import {
  ChevronRight,
  HelpCircle,
  Droplets,
  CheckCircle2,
  Waves,
  ShieldCheck,
  Smartphone,
  Volume2,
  AlertTriangle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Speaker Water & Dust Ejector Online (165 Hz Fix) | SizeSnap',
  description:
    'Eject trapped water and dust from your phone speaker instantly using 165 Hz acoustic sound waves. Free online speaker cleaner for iPhone and Android—no app needed.',
  keywords: [
    'speaker water ejector',
    'fix my speaker',
    'eject water from phone speaker',
    'speaker cleaner sound',
    '165 hz water eject',
    'remove water from speaker online',
    'dust cleaner sound for phone speaker',
    'unclog muffled phone speaker',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/speaker-water-ejector',
  },
  openGraph: {
    title: 'Speaker Water & Dust Ejector Online (165 Hz Fix) | SizeSnap',
    description:
      'Fix muffled phone speakers after water splash or pocket dust with 165 Hz acoustic pulses and frequency sweeps directly in your browser.',
    url: 'https://www.sizesnap.in/tools/speaker-water-ejector',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Speaker Water & Dust Ejector Online (165 Hz) | SizeSnap',
    description:
      'Play calibrated 165 Hz water ejection pulses and dust-shaking sweeps to clear muffled iPhone & Android speakers.',
  },
};

const RELATED_SLUGS = [
  'speaker-test',
  'sound-level-meter',
  'mic-test',
  'screen-ring-light',
  'online-ruler',
  'qr-barcode-scanner',
];

const FAQS = [
  {
    q: 'How does the 165 Hz sound wave eject water from a phone speaker?',
    a: 'Phone speakers move air using a tiny vibrating diaphragm. Playing a strong low-frequency 165 Hz pulse forces the speaker membrane to push air outward rapidly, breaking the surface tension of trapped water droplets and forcing them out through the speaker grille—similar to the built-in Water Lock feature on Apple Watch.',
  },
  {
    q: 'Is this online speaker water ejector safe for iPhone and Android?',
    a: 'Yes. The tool uses standard HTML5 Web Audio API sine and triangle waves within normal speaker operating frequencies (100 Hz to 500 Hz). As long as you do not hold headphones against your ears during playback, running 2 to 3 short 30-second cycles is completely safe for smartphone speakers.',
  },
  {
    q: 'How should I hold my phone while running the water ejection cycle?',
    a: 'Disconnect any Bluetooth earphones, set your phone media volume to 90–100%, and tilt your phone downward so the speaker grille points toward the floor or a dry microfiber cloth. Gravity works together with the acoustic pulses to expel droplets faster.',
  },
  {
    q: 'Can sound waves also clean dust and pocket lint from my speaker?',
    a: 'Yes! Switch to the "Dust & Lint Sweep (100–250 Hz)" mode. The sweeping vibration loosens dry dust sitting on the speaker mesh. Afterward, gently brush the grille with a soft, dry toothbrush—never poke metal pins or toothpicks inside the holes.',
  },
  {
    q: 'What should I do if my speaker still sounds muffled after 3 cycles?',
    a: 'Wait 30 minutes with the phone resting in a dry, well-ventilated room (avoid rice or hairdryers, as heat can melt waterproof seals). Then run one more 165 Hz Water Eject Pulse cycle and check audio clarity with our Left/Right Speaker Test tool.',
  },
];

export default function SpeakerWaterEjectorPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'SizeSnap Speaker Water & Dust Ejector',
        url: 'https://www.sizesnap.in/tools/speaker-water-ejector',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        description:
          'Free online speaker cleaner that plays calibrated 165 Hz acoustic pulses and frequency sweeps to eject trapped water and dust from phone speakers.',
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
            name: 'Speaker Water & Dust Ejector',
            item: 'https://www.sizesnap.in/tools/speaker-water-ejector',
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Eject Water from Your Phone Speaker Online',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Disconnect Bluetooth Audio',
            text: 'Ensure your phone is not connected to earbuds or external Bluetooth speakers.',
          },
          {
            '@type': 'HowToStep',
            name: 'Raise Volume & Tilt Speaker Downward',
            text: 'Turn media volume up to 90–100% and point the speaker grille downward over a dry cloth.',
          },
          {
            '@type': 'HowToStep',
            name: 'Start the 165 Hz Water Eject Pulse',
            text: 'Tap "Eject Water" to play a 30-second acoustic pulse cycle, then blot any visible droplets.',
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
              <span className="text-gray-900 font-semibold">Speaker Water Ejector</span>
            </nav>

            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider">
                  <Droplets className="h-3.5 w-3.5" />
                  Acoustic Speaker Cleaner
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                  <CheckCircle2 className="h-3 w-3" />
                  No App Download Required
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 leading-tight">
                Speaker Water &amp; Dust Ejector – Fix Muffled Phone Audio (165 Hz)
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
                Dropped your smartphone in water, got caught in rain, or noticed quiet, muffled speaker audio?
                Play precision 165 Hz water-ejection sound pulses and dust-shaking frequency sweeps directly from your browser to push trapped water droplets and pocket lint out of iPhone, Samsung, OnePlus, Xiaomi, and laptop speakers.
              </p>
            </div>

            <SpeakerWaterEjectorTool />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <Waves className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">Calibrated 165 Hz Pulses</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Matches the optimal diaphragm resonance frequency for expelling trapped droplets.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <Volume2 className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">Dust &amp; Deep Bass Modes</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Includes 100–250 Hz dust-shaking sweep, 120 Hz bass pulse, and manual Hz slider.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">100% Browser Generated</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Synthesized locally with Web Audio API—works instantly on Android, iOS &amp; desktop.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-sm sm:text-base font-bold text-gray-900">
                Complete Guide: What to Do Right After Water Enters Your Phone Speaker
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600 leading-relaxed">
                <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1.5">
                  <span className="font-bold text-gray-900 flex items-center gap-1.5">
                    <Smartphone className="h-3.5 w-3.5 text-[#414FA8]" />
                    Safe Step-by-Step Recovery
                  </span>
                  <p>1. Wipe the outside of your phone immediately with a soft lint-free cloth.</p>
                  <p>2. Disconnect any charging cable until the USB-C or Lightning port is completely dry.</p>
                  <p>3. Hold the phone with the bottom speaker tilted downward and run 2 cycles of <strong>Water Eject Pulse (165 Hz)</strong>.</p>
                  <p>4. Verify crisp stereo sound afterward using our <Link prefetch={false} href="/tools/speaker-test" className="text-[#414FA8] font-semibold hover:underline">Speaker Test tool</Link>.</p>
                </div>

                <div className="p-3.5 bg-rose-50/60 rounded border border-rose-100 space-y-1.5">
                  <span className="font-bold text-rose-900 flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
                    Mistakes to Avoid
                  </span>
                  <p>1. <strong>Never use a hairdryer or heat gun</strong>—high heat damages internal rubber waterproof gaskets.</p>
                  <p>2. <strong>Avoid uncooked rice</strong>—fine starch dust enters speaker meshes and turns into paste.</p>
                  <p>3. <strong>Never insert needles or cotton swabs</strong> inside speaker holes—this punctures the acoustic membrane.</p>
                </div>
              </div>
            </div>

            {relatedTools.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
                  Related Device &amp; Utility Tools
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
