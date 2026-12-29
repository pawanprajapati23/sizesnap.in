import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { SoundLevelMeterTool } from '@/components/tool-ui/SoundLevelMeterTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import {
  ChevronRight,
  HelpCircle,
  Activity,
  CheckCircle2,
  Mic,
  Sliders,
  ShieldCheck,
  Volume2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Online Sound Level & Decibel (dB) Meter – Live Noise Check | SizeSnap',
  description:
    'Measure room, classroom, AC, or traffic noise levels in decibels (dB) live using your phone or laptop microphone. Real-time gauge with Min, Avg, Peak dB & zero recording.',
  keywords: [
    'decibel meter online',
    'sound level meter online',
    'db meter online',
    'noise meter online',
    'check noise level in db',
    'online spl meter',
    'classroom noise meter',
    'microphone decibel test',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/sound-level-meter',
  },
  openGraph: {
    title: 'Online Sound Level & Decibel (dB) Meter – Live Noise Check | SizeSnap',
    description:
      'Live browser decibel (dB) meter with Min, Average, and Peak noise tracking, rolling timeline graph, and microphone calibration offset. 100% private.',
    url: 'https://www.sizesnap.in/tools/sound-level-meter',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Sound Level / Decibel (dB) Meter | SizeSnap',
    description:
      'Measure real-time ambient sound levels in decibels (dB) right in your browser with Min, Avg & Peak stats.',
  },
};

const RELATED_SLUGS = [
  'mic-test',
  'speaker-test',
  'speaker-water-ejector',
  'online-ruler',
  'qr-barcode-scanner',
  'screen-ring-light',
];

const FAQS = [
  {
    q: 'How accurate is an online browser decibel (dB) meter?',
    a: 'Phone and laptop microphones are tuned differently by each manufacturer, so a browser decibel meter gives a close approximate SPL reading suitable for everyday comparisons—such as checking AC noise, study room quietness, classroom volume, or street traffic. You can use the Calibration Offset slider (-20 dB to +20 dB) to match a dedicated hardware SPL meter.',
  },
  {
    q: 'Does this sound level meter record or upload my voice?',
    a: 'Never. All audio calculations happen mathematically in real time inside your device browser memory using the Web Audio API AnalyserNode. Zero audio data is stored, recorded, or transmitted anywhere.',
  },
  {
    q: 'What decibel (dB) level is considered safe for human hearing?',
    a: 'Sounds below 70 dB are generally safe for extended periods. Prolonged exposure above 85 dB (such as heavy traffic, loud speakers, or machinery) can gradually damage hearing, and sounds over 100 dB require hearing protection.',
  },
  {
    q: 'Why does my laptop microphone cap out around 95–100 dB?',
    a: 'Most consumer smartphone and laptop microphones have built-in hardware limiters designed for human speech, which automatically compress extreme sounds above ~95–105 dB to avoid distortion. For industrial or legal noise measurements, always use a Class 1 or Class 2 certified sound level meter.',
  },
  {
    q: 'How can I verify my microphone itself is working cleanly?',
    a: 'If the meter stays flat or shows zero movement after granting permission, test your microphone input and playback directly using our Microphone Test tool.',
  },
];

export default function SoundLevelMeterPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'SizeSnap Online Sound Level & Decibel (dB) Meter',
        url: 'https://www.sizesnap.in/tools/sound-level-meter',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        description:
          'Free real-time online decibel (dB) and sound pressure level meter using your device microphone with Min, Average, Peak dB stats and rolling noise timeline.',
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
            name: 'Sound Level / Decibel Meter',
            item: 'https://www.sizesnap.in/tools/sound-level-meter',
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Measure Sound Levels in Decibels (dB) Online',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Start the Decibel Meter',
            text: 'Click "Start Decibel Meter" and allow microphone access in your browser prompt.',
          },
          {
            '@type': 'HowToStep',
            name: 'Read Live dB & Peak Stats',
            text: 'Point your phone or laptop toward the sound source to monitor Current, Minimum, Average, and Peak dB.',
          },
          {
            '@type': 'HowToStep',
            name: 'Adjust Offset If Needed',
            text: 'Use the Mic Calibration Offset slider to fine-tune sensitivity for your specific hardware.',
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
              <span className="text-gray-900 font-semibold">Sound Level / dB Meter</span>
            </nav>

            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#EEF1FB] text-[#414FA8] text-xs font-bold uppercase tracking-wider">
                  <Activity className="h-3.5 w-3.5" />
                  Live Decibel (dB) Analyzer
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                  <CheckCircle2 className="h-3 w-3" />
                  Zero Audio Recording
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 leading-tight">
                Online Sound Level &amp; Decibel (dB) Meter – Live Noise Check
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
                Measure real-time environmental sound levels in decibels (dB) directly from your smartphone or laptop microphone. Track live Current, Minimum, Average, and Peak noise with a rolling timeline graph, color-coded safety alerts, and manual microphone calibration—100% free and private.
              </p>
            </div>

            <SoundLevelMeterTool />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <Mic className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">Min, Avg &amp; Peak Tracking</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Monitors continuous noise spikes and average room volume in real time.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <Sliders className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">Custom Mic Calibration</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Fine-tune ±20 dB offset to align with different smartphone or USB microphones.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-[6px] border border-gray-200 shadow-xs flex items-start gap-3">
                <div className="h-9 w-9 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-gray-900">100% In-Browser Privacy</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Audio is converted to volume levels locally—never recorded or sent to any server.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 sm:p-7 rounded-[6px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-sm sm:text-base font-bold text-gray-900">
                Practical Ways to Use an Online Decibel Meter
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600 leading-relaxed">
                <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1.5">
                  <span className="font-bold text-gray-900 flex items-center gap-1.5">
                    <Volume2 className="h-3.5 w-3.5 text-[#414FA8]" />
                    Home, Study &amp; Office Checks
                  </span>
                  <p>• Check whether your air conditioner, ceiling fan, or PC cooling fan is louder than 45 dB.</p>
                  <p>• Measure study room or bedroom quietness before online exams and interviews.</p>
                  <p>• Test microphone clarity alongside our <Link prefetch={false} href="/tools/mic-test" className="text-[#414FA8] font-semibold hover:underline">Microphone Test tool</Link>.</p>
                </div>

                <div className="p-3.5 bg-gray-50 rounded border border-gray-100 space-y-1.5">
                  <span className="font-bold text-gray-900 block">Hearing Safety Guidelines (WHO)</span>
                  <p>• <strong>Under 60 dB:</strong> Comfortable for studying, sleeping, and all-day work.</p>
                  <p>• <strong>70–85 dB:</strong> Moderate to loud—take quiet breaks during long exposure.</p>
                  <p>• <strong>Above 85 dB:</strong> Use earplugs or move away from loud speakers/traffic to protect long-term hearing.</p>
                </div>
              </div>
            </div>

            {relatedTools.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
                  Related Audio &amp; Device Tools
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
