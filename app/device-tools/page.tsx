import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { ChevronRight, ArrowRight, Smartphone, HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Online Device Tests, Phone Sensor & Hardware Tools | SizeSnap',
  description:
    '25+ free browser-based phone & laptop hardware utilities: Speaker Water Ejector, Internet Speed Test, Online Ruler, QR Scanner, Decibel Meter, Hz Test, Compass & more.',
  keywords: [
    'online device test tools',
    'speaker water ejector online',
    'internet speed test online',
    'screen refresh rate hz test',
    'online decibel meter',
    'webcam mic keyboard mouse test',
    'phone sensor tools browser',
  ],
  alternates: { canonical: 'https://www.sizesnap.in/device-tools' },
  openGraph: {
    title: 'Online Device Tests, Phone Sensor & Hardware Tools | SizeSnap',
    description:
      'Test your phone or laptop speakers, display Hz, touch screen, mic, webcam, internet speed, compass & level directly in your browser without installing any app.',
    url: 'https://www.sizesnap.in/device-tools',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Device Tests & Hardware Sensor Tools | SizeSnap',
    description: '25+ zero-install browser hardware utilities for smartphones, tablets, and laptops.',
  },
};

const DEVICE_SECTIONS = [
  {
    heading: 'Audio, Speaker & Sound Utilities',
    subtitle: 'Clean water-logged phone speakers, measure room noise, or tune musical instruments.',
    items: [
      { title: 'Speaker Water & Dust Ejector', href: '/tools/speaker-water-ejector', meta: '165Hz–300Hz Acoustic Sweep', desc: 'Play targeted low-frequency sine waves to push trapped water droplets and dust out of phone speakers.' },
      { title: 'Sound Level / Decibel (dB) Meter', href: '/tools/sound-level-meter', meta: 'Live Mic SPL · Min/Avg/Peak', desc: 'Measure ambient room noise, fan sound, or traffic decibels live using your device microphone.' },
      { title: 'Guitar & Instrument Tuner', href: '/tools/instrument-tuner', meta: 'Chromatic Pitch · A440 Hz', desc: 'Tune acoustic guitar, ukulele, violin, or vocals with real-time autocorrelation pitch detection.' },
      { title: 'Metronome & BPM Tap Counter', href: '/tools/metronome', meta: '30–260 BPM · Time Signatures', desc: 'Practice music tempo with Web Audio precision beats, accent clicks, and live tap-tempo BPM detection.' },
      { title: 'Speaker Stereo L/R Test', href: '/tools/speaker-test', meta: 'Left / Right / Bass Check', desc: 'Verify left-right headphone balance, subwoofer response, and stereo separation immediately.' },
      { title: 'Microphone Recorder Test', href: '/tools/mic-test', meta: 'Waveform · Playback Check', desc: 'Check microphone gain, voice clarity, and noise floor before Zoom or interview calls.' },
    ],
  },
  {
    heading: 'Display, Camera & Touch Diagnostics',
    subtitle: 'Check new phones, second-hand laptops, screen refresh rate, and lighting.',
    items: [
      { title: 'Screen Refresh Rate (Hz) & FPS Test', href: '/tools/refresh-rate-test', meta: '60Hz / 90Hz / 120Hz / 144Hz', desc: 'Verify your display true refresh rate and frame stability with smooth motion benchmarks.' },
      { title: 'Multi-Touch Screen Tester', href: '/tools/multi-touch-test', meta: 'Dead Zone · Finger Points', desc: 'Test all 10-point multi-touch inputs and swipe grid zones on smartphones and tablets.' },
      { title: 'Dead Pixel & Screen Burn-In Test', href: '/tools/dead-pixel-test', meta: 'Full-Screen RGB/Black/White', desc: 'Spot stuck pixels, backlight bleed, and AMOLED burn-in across pure solid test screens.' },
      { title: 'Screen Ring Light & Flashlight', href: '/tools/screen-ring-light', meta: '2700K–6500K · Brightness', desc: 'Turn your monitor or phone into an adjustable warm/cool selfie ring light for video calls.' },
      { title: 'Online Mirror Mode (HD Front Cam)', href: '/tools/mirror-mode', meta: 'Flip · Freeze Frame · Light', desc: 'Fullscreen camera mirror with horizontal flip, zoom, and frame freeze without saving photos.' },
      { title: 'Magnifying Glass (8x Zoom + Flash)', href: '/tools/magnifying-glass', meta: 'Digital Zoom · High Contrast', desc: 'Read tiny medicine labels, serial numbers, or circuit text with camera zoom and torch toggle.' },
      { title: 'Webcam Video & Resolution Test', href: '/tools/webcam-test', meta: 'FPS · Aspect Ratio Check', desc: 'Inspect webcam feed quality, resolution, and framing privately in your browser.' },
    ],
  },
  {
    heading: 'Precision Sensors, GPS & Measurement',
    subtitle: 'Turn your smartphone sensors into everyday measuring instruments.',
    items: [
      { title: 'On-Screen Digital Ruler (cm & inch)', href: '/tools/online-ruler', meta: 'Credit-Card Calibration', desc: 'Measure real-world lengths in centimeters, millimeters, and inches directly on your display.' },
      { title: 'Bubble / Spirit Level (Surface Leveler)', href: '/tools/bubble-level', meta: '2-Axis X/Y Tilt · Calibration', desc: 'Hang frames, level tables, or check slope angles using your phone accelerometer.' },
      { title: 'Digital Compass & Vastu Direction', href: '/tools/digital-compass', meta: 'Magnetic Heading · 8 Directions', desc: 'Find accurate North, South, East, West, and Vastu azimuth degrees live in your browser.' },
      { title: 'Live GPS Speedometer (km/h & mph)', href: '/tools/speedometer', meta: 'Train / Bike / Run Speed', desc: 'Track live travel speed, maximum speed, and trip distance via GPS.' },
      { title: 'Live GPS Altitude & Elevation Meter', href: '/tools/altitude-meter', meta: 'Meters & Feet · Accuracy', desc: 'Check your real-time height above sea level and GPS coordinates during treks or travel.' },
      { title: 'Pedometer / Step Counter', href: '/tools/pedometer-step-counter', meta: 'Accelerometer · Calories & km', desc: 'Count daily walking steps, estimated distance, and calories burned directly from motion sensors.' },
    ],
  },
  {
    heading: 'Network, Keyboard, Mouse & Signal Utilities',
    subtitle: 'Check broadband speed, peripherals, battery charging rate, and QR/Morse signals.',
    items: [
      { title: 'Internet Speed, Ping & Jitter Test', href: '/tools/internet-speed-test', meta: 'Download · Latency · Jitter', desc: 'Measure live broadband or 5G speed, ping stability, and jitter with zero bloat.' },
      { title: 'Live QR & Barcode Scanner', href: '/tools/qr-barcode-scanner', meta: 'Camera & Image Upload', desc: 'Scan UPI QR codes, product barcodes, and website links directly via camera or uploaded image.' },
      { title: 'Battery Health & Charging Speed Estimator', href: '/tools/battery-health-estimator', meta: 'Level · Charge Rate · ETA', desc: 'Inspect real-time battery status, discharge rate, and estimated time to 100% charge.' },
      { title: 'Morse Code Flashlight & Sound Transmitter', href: '/tools/morse-code-transmitter', meta: 'Text ↔ Morse · SOS Beacon', desc: 'Convert text into Morse audio beeps, screen flashes, or camera flashlight SOS signals.' },
      { title: 'Keyboard Key & Ghosting Test', href: '/tools/keyboard-test', meta: 'N-Key Rollover · Visual Layout', desc: 'Verify every laptop or mechanical keyboard key press and detect sticky keys.' },
      { title: 'Mouse Click, Double-Click & Scroll Test', href: '/tools/mouse-test', meta: 'CPS · Switch Fault Check', desc: 'Test left, right, middle, side buttons, and scroll wheel responsiveness.' },
    ],
  },
];

const FAQS = [
  {
    q: 'Do these device tests require downloading an Android APK or PC software?',
    a: 'No. Every tool in the SizeSnap Device Hub runs inside Chrome, Safari, Edge, or Firefox using standard browser Web APIs (Web Audio, MediaDevices, Geolocation, DeviceOrientation, and Pointer Events).',
  },
  {
    q: 'Is my camera, microphone, or GPS location recorded when I run a test?',
    a: 'Never. Camera frames, microphone audio streams, and GPS coordinates stay strictly in your device RAM while the tab is open and stop immediately when you leave or close the page.',
  },
  {
    q: 'Why should I check these tools when buying a refurbished phone or laptop?',
    a: 'In under 3 minutes, you can test the display for dead pixels and 120Hz smoothness, verify multi-touch across all edges, check microphone/speaker clarity, test keyboard keys, and run a speed check—all from one browser link.',
  },
];

export default function DeviceToolsHubPage() {
  const allItems = DEVICE_SECTIONS.flatMap((s) => s.items);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Online Device Tests & Hardware Sensor Tools',
        url: 'https://www.sizesnap.in/device-tools',
        description:
          '25+ free browser-based hardware diagnostic and smartphone sensor tools including speaker water ejector, speed test, decibel meter, compass, and refresh rate tester.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sizesnap.in/' },
          { '@type': 'ListItem', position: 2, name: 'Device & Sensor Tools', item: 'https://www.sizesnap.in/device-tools' },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'SizeSnap Device & Hardware Tools',
        itemListElement: allItems.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.title,
          url: `https://www.sizesnap.in${item.href}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#414FA8] font-medium transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">Device &amp; Sensor Tools</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <header className="bg-white p-5 sm:p-7 rounded-[4px] border border-gray-200">
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                <Smartphone className="h-3.5 w-3.5 text-[#414FA8]" />
                <span>Hardware Diagnostics &amp; Phone Sensors</span>
                <span aria-hidden="true">·</span>
                <span>Zero App Install</span>
                <span aria-hidden="true">·</span>
                <span>25 Free Utilities</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1F2937] tracking-tight text-balance mb-2">
                Online Device Tests, Phone Sensors &amp; Hardware Tools
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">
                Diagnose speakers, displays, touch screens, microphones, webcams, internet speed, and smartphone motion sensors right inside your browser—100% locally with zero downloads or uploads.
              </p>
            </header>

            {DEVICE_SECTIONS.map((section) => (
              <section key={section.heading} className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 space-y-4">
                <div className="border-b border-gray-100 pb-3">
                  <h2 className="text-lg font-bold text-gray-900">{section.heading}</h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-0.5">{section.subtitle}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {section.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex flex-col justify-between p-4 rounded-[4px] border border-gray-200 hover:border-[#414FA8] hover:bg-[#F9FAFF] transition-colors"
                    >
                      <div>
                        <p className="text-[11px] text-gray-500 mb-1">{item.meta}</p>
                        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#414FA8] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">{item.desc}</p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-medium text-[#414FA8]">
                        <span>Launch Tool</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}

            <section className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                <HelpCircle className="h-4 w-4 text-[#414FA8]" />
                <h2 className="text-base font-bold text-gray-900">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-3.5">
                {FAQS.map((faq) => (
                  <div key={faq.q} className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                    <h3 className="text-sm font-semibold text-gray-800 mb-1">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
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
