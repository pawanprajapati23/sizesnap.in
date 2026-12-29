import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { SpeedometerTool } from '@/components/tool-ui/SpeedometerTool';
import { ALL_TOOLS } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import {
  ChevronRight,
  HelpCircle,
  Train,
  Footprints,
  Car,
  Bike,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Compass,
  Gauge,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Speedometer Online Free - Live GPS Train & Running Speed',
  description:
    'Check live speed in km/h with SizeSnap Free Online GPS Speedometer. Track Indian train speed (Vande Bharat, Rajdhani), running, cycling & car speed.',
  keywords: [
    'speedometer online',
    'online speedometer',
    'gps speedometer online',
    'live train speed check',
    'train speed test online',
    'check train speed live',
    'running speed tracker online',
    'speed meter online',
    'vande bharat live speed check',
    'bike speed meter online',
    'car speedometer online free',
    'digital speedometer kmh',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/speedometer',
  },
  openGraph: {
    title: 'Speedometer Online Free - Live GPS Train & Running Speed | SizeSnap',
    description:
      'Measure real-time speed in km/h, mph, and m/s directly in your browser using GPS. Ideal for checking train speed, running pace, cycling & highway rides.',
    url: 'https://www.sizesnap.in/tools/speedometer',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Speedometer Online Free - Live GPS Train & Running Speed',
    description:
      'Free browser GPS Speedometer to check live train speed, running pace, max speed & distance without downloading any app.',
  },
};

const RELATED_SLUGS = [
  'dead-pixel-test',
  'webcam-test',
  'mic-test',
  'speaker-test',
  'keyboard-test',
  'mouse-test',
];

const FAQS = [
  {
    q: 'How do I check live train speed in km/h online without installing an app?',
    a: 'Simply open this SizeSnap Speedometer page on your mobile browser, sit near a window seat for clean satellite visibility, and tap "Start GPS Speedometer". Your real-time train speed in km/h, top speed, and distance will update live.',
  },
  {
    q: 'Does this online GPS speedometer work on Indian trains without mobile internet?',
    a: 'Yes! Once the page has loaded in your browser, speed measurement uses your phone’s built-in GPS receiver talking directly to navigation satellites — not mobile tower data. So it continues working even in low-network rural stretches between railway stations.',
  },
  {
    q: 'Why does GPS speed show 0 or fluctuate inside an AC train coach (LHB / Vande Bharat)?',
    a: 'Modern steel and tinted AC glass (especially in LHB and Vande Bharat coaches) attenuate satellite signals. Holding your phone closer to the window immediately improves GPS accuracy from ±80m down to ±5–12m for accurate 110–160 km/h speed readings.',
  },
  {
    q: 'Can I use this speedometer for running, jogging, or cycling?',
    a: 'Yes! Switch the mode selector at the top to "Running / Walk" or "Bike / Cycle". Running mode scales the dial to 30 km/h for smoother reading and also displays your live running pace (minutes per kilometer), total distance covered, average speed, and trip duration.',
  },
  {
    q: 'What is HUD Mirror mode used for?',
    a: 'HUD (Heads-Up Display) Mirror mode flips the speedometer numbers horizontally and switches to a high-contrast dark cockpit theme. At night, you can place your phone flat on your car dashboard so the speed reflects cleanly right-side-up on the windshield.',
  },
  {
    q: 'Is my live GPS location stored or uploaded to any server?',
    a: 'Never. All GPS coordinates, speed calculations, and distance telemetry run 100% locally inside your browser using the HTML5 Geolocation API. Nothing is logged, tracked, or sent to any server.',
  },
];

const SPEED_REFERENCE = [
  { activity: 'Brisk Walking', speedKmh: '5 – 7 km/h', pace: '8:30 – 12:00 /km', notes: 'Morning walk / warm-up' },
  { activity: 'Jogging & Running', speedKmh: '9 – 15 km/h', pace: '4:00 – 6:40 /km', notes: '5K / 10K fitness & police PET prep' },
  { activity: 'Road Cycling', speedKmh: '18 – 35 km/h', pace: '1:45 – 3:20 /km', notes: 'Urban commute & endurance rides' },
  { activity: 'City Car / Bike Drive', speedKmh: '30 – 60 km/h', pace: '—', notes: 'Standard city traffic speeds' },
  { activity: 'Highway Express', speedKmh: '80 – 120 km/h', pace: '—', notes: 'Expressway & national highway cruising' },
  { activity: 'Mail / Superfast Train', speedKmh: '95 – 115 km/h', pace: '—', notes: 'Standard Indian Railways long-distance' },
  { activity: 'Rajdhani / Shatabdi / Duronto', speedKmh: '120 – 135 km/h', pace: '—', notes: 'Priority Indian Railways corridors' },
  { activity: 'Vande Bharat / Gatimaan Express', speedKmh: '130 – 160 km/h', pace: '—', notes: 'Semi-high-speed rail tracks in India' },
];

export default function SpeedometerPage() {
  const relatedTools = ALL_TOOLS.filter((t) => RELATED_SLUGS.includes(t.slug));

  const graphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'SizeSnap Free Online GPS Speedometer',
        url: 'https://www.sizesnap.in/tools/speedometer',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires HTML5 Geolocation and JavaScript',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        description:
          'Free online GPS speedometer to track live train speed, running pace, cycling, and driving velocity in km/h, mph, m/s, and knots directly in browser.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.sizesnap.in/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tools',
            item: 'https://www.sizesnap.in/tools',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Speedometer Online',
            item: 'https://www.sizesnap.in/tools/speedometer',
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Check Live Speed Online Using GPS Speedometer',
        description: 'Measure real-time travel speed for trains, running, cycling, or cars without installing any app.',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Choose Travel Mode & Unit',
            text: 'Select Train, Car, Bike, or Running mode and choose your preferred unit (km/h, mph, m/s, or knots).',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Tap Start GPS Speedometer',
            text: 'Click "Start GPS Speedometer" and allow browser location access. On trains, sit near a window for optimal satellite lock.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'View Live Speed & Trip Stats',
            text: 'Watch real-time speed on the analog gauge alongside Top Speed, Average Speed, Distance Covered, Running Pace, and Altitude.',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }}
      />

      <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <Link prefetch={false} href="/tools" className="hover:text-[#414FA8] font-medium transition-colors">
            Tools
          </Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">GPS Speedometer Online</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Main Tool Column */}
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Tool Workspace Card */}
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <div className="mb-5 border-b border-gray-100 pb-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#414FA8] uppercase tracking-wider bg-[#EEF1FB] px-2.5 py-0.5 rounded mb-2">
                  <Gauge className="w-3.5 h-3.5" /> Live Browser Telemetry
                </span>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                  Free Online GPS Speedometer (Train, Running, Bike &amp; Car)
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Measure real-time travel speed in km/h, mph, or m/s using your device GPS — track Indian train speed, running pace, cycling, and highway rides with zero app downloads.
                </p>
              </div>

              <SpeedometerTool />
            </div>

            {/* Key Use Cases Grid */}
            <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
                Where Can You Use SizeSnap Live Speedometer?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-600">
                <div className="p-3.5 rounded border border-gray-100 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-gray-900">
                    <Train className="w-4 h-4 text-[#414FA8]" />
                    <span>Train Speed Test (Vande Bharat / Rajdhani)</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Check live train speed up to 200 km/h on Indian Railways. Just keep your phone near the window seat — works via GPS satellites even between stations with weak mobile internet.
                  </p>
                </div>

                <div className="p-3.5 rounded border border-gray-100 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-gray-900">
                    <Footprints className="w-4 h-4 text-emerald-600" />
                    <span>Running, Jogging &amp; Exam PET Prep</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Switch to Running mode to see real-time speed, exact distance in meters/kilometers, and running pace (min/km) — ideal for marathon training, Army/Police 1600m physical runs, and morning walks.
                  </p>
                </div>

                <div className="p-3.5 rounded border border-gray-100 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-gray-900">
                    <Car className="w-4 h-4 text-amber-600" />
                    <span>Car &amp; Highway Driving + HUD Mirror</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Compare your car dashboard meter against accurate GPS velocity, enable custom speed limit audio alerts (e.g., 80 or 100 km/h), or flip into night windshield HUD Mirror mode.
                  </p>
                </div>

                <div className="p-3.5 rounded border border-gray-100 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-gray-900">
                    <Bike className="w-4 h-4 text-indigo-600" />
                    <span>Cycling, Scooter &amp; Bus Travel</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Measure bicycle speed if your cycle lacks a meter, verify faulty bike speedometer needles, or track trip average speed and altitude during highway bus journeys.
                  </p>
                </div>
              </div>
            </div>

            {/* SEO Speed Comparison Table */}
            <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
                Typical Speed Reference Guide (km/h &amp; Running Pace)
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-gray-700">
                      <th className="py-2.5 px-3 font-bold">Travel Mode / Activity</th>
                      <th className="py-2.5 px-3 font-bold">Typical Speed (km/h)</th>
                      <th className="py-2.5 px-3 font-bold">Pace (min/km)</th>
                      <th className="py-2.5 px-3 font-bold">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-600">
                    {SPEED_REFERENCE.map((row) => (
                      <tr key={row.activity} className="hover:bg-slate-50/60">
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{row.activity}</td>
                        <td className="py-2.5 px-3 font-mono text-[#414FA8] font-semibold">{row.speedKmh}</td>
                        <td className="py-2.5 px-3 font-mono">{row.pace}</td>
                        <td className="py-2.5 px-3 text-xs">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pro Tips for Accurate Train GPS Reading */}
            <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
                Tips for Accurate GPS Train Speed Readings
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-gray-800">Hold near a window:</strong> Metal train roofs and tinted LHB/AC glass reduce satellite reception. Holding your phone close to the glass locks onto 8+ satellites quickly.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-gray-800">Enable High-Accuracy Location:</strong> On Android, turn on <em>Location → Google Location Accuracy</em> for sub-10-meter GPS precision.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-gray-800">Wait 5–10 seconds for initial lock:</strong> Once locked, our built-in Screen Wake Lock prevents your display from sleeping so you can monitor uninterrupted train speed.
                  </span>
                </li>
              </ul>
            </div>

            {/* FAQs Section */}
            <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                <HelpCircle className="w-5 h-5 text-[#414FA8]" />
                <h2 className="text-lg font-bold text-gray-900">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-4">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="border-b border-gray-100 last:border-0 pb-3.5 last:pb-0">
                    <h3 className="text-sm font-bold text-gray-900 mb-1.5">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Device & Utility Tools */}
            {relatedTools.length > 0 && (
              <div className="bg-white p-5 rounded-[4px] border border-gray-200 shadow-xs">
                <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-100 pb-2 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#414FA8]" />
                  <span>More Browser Utility &amp; Hardware Tools</span>
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {relatedTools.map((tool) => (
                    <ToolButton key={tool.id} tool={tool} />
                  ))}
                </div>
              </div>
            )}

            {/* Feature Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-gray-600">
              <div className="bg-white p-3.5 rounded-[4px] border border-gray-200 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero location tracking on servers</span>
              </div>
              <div className="bg-white p-3.5 rounded-[4px] border border-gray-200 flex items-center gap-2.5">
                <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Works offline after loading</span>
              </div>
              <div className="bg-white p-3.5 rounded-[4px] border border-gray-200 flex items-center gap-2.5">
                <Gauge className="w-4 h-4 text-[#414FA8] shrink-0" />
                <span>Supports km/h, mph, m/s &amp; knots</span>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-full lg:col-span-4 xl:col-span-3">
            <Sidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
