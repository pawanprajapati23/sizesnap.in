import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { InternetSpeedTestTool } from '@/components/tool-ui/InternetSpeedTestTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'internet-speed-test',
  breadcrumbName: 'Internet Speed & Ping Test',
  badgeText: 'Real-Time Network Speed & Latency',
  trustBadge: 'Download • Upload • Ping • Jitter',
  title: 'Internet Speed Test Online – Check Download, Upload, Ping & Jitter',
  metaTitle: 'Internet Speed Test – Download, Upload, Ping & Jitter | SizeSnap',
  metaDescription:
    'Test your real Wi-Fi, broadband, or 5G internet speed online. Measure Download Mbps, Upload Mbps, Ping latency (ms), and Jitter cleanly in your browser.',
  keywords: [
    'internet speed test',
    'wifi speed test online',
    'ping and jitter test',
    'broadband speed check',
    '5g speed test online',
    'check upload and download speed',
  ],
  intro:
    'Measure your true Wi-Fi, Fiber broadband, 4G, or 5G connection performance with one click. Our lightweight speed test runs real multi-probe Ping and Jitter latency checks followed by progressive Download and Upload throughput tests right inside your browser.',
  schemaName: 'SizeSnap Internet Speed, Ping & Jitter Test',
  schemaDescription:
    'Free online internet speed test measuring real download speed (Mbps), upload speed (Mbps), ping latency (ms), and network jitter.',
  features: [
    {
      title: 'Ping & Jitter Latency',
      desc: 'Runs multi-sample round-trip probes to measure gaming responsiveness and video call stability.',
    },
    {
      title: 'Progressive Download & Upload',
      desc: 'Measures steady-state Mbps throughput using uncached binary transfers for realistic speeds.',
    },
    {
      title: 'Instant Quality Verdict',
      desc: 'Tells you immediately if your connection is ready for 4K streaming, Zoom calls, or online gaming.',
    },
  ],
  guideHeading: 'Understanding Download, Upload, Ping & Jitter for Gaming & Calls',
  guideLeft: {
    title: 'What Are Good Speed & Ping Numbers?',
    points: [
      'Ping under 30 ms and Jitter under 10 ms is ideal for competitive online gaming and crisp video calls.',
      'Download of 25–50 Mbps handles 4K streaming and multiple work-from-home devices smoothly.',
      'Upload of 10+ Mbps ensures lag-free Zoom/Google Meet screen sharing and fast cloud backups.',
    ],
  },
  guideRight: {
    title: 'How to Fix Slow Wi-Fi or High Jitter',
    points: [
      'Switch from 2.4 GHz Wi-Fi to the 5 GHz band on your router for higher speed and lower interference.',
      'Pause large OS updates, cloud photo backups, or downloads on other devices before testing.',
      'Restart your router and test closer to the access point—or use an Ethernet cable for lowest jitter.',
    ],
  },
  howToName: 'How to Test Your Internet Speed, Ping, and Jitter',
  howToSteps: [
    {
      name: 'Click Start Speed Test',
      text: 'Press "Start Speed Test" to begin automated Ping, Jitter, Download, and Upload probes.',
    },
    {
      name: 'Wait ~10 Seconds for All 3 Stages',
      text: 'Watch the live gauge measure latency first, then download Mbps, then upload Mbps.',
    },
    {
      name: 'Review Connection Quality',
      text: 'Compare your Download, Upload, Ping, and Jitter cards against your ISP plan.',
    },
  ],
  faqs: [
    {
      q: 'What is Jitter and why does it matter?',
      a: 'Jitter measures how much your Ping fluctuates from packet to packet. Even if your average ping is low, high jitter (above 20–30 ms) causes robotic audio on video calls and rubber-banding lag in online games.',
    },
    {
      q: 'Why is my Wi-Fi speed lower than my fiber broadband plan?',
      a: 'Wi-Fi speed is affected by walls, router distance, 2.4 GHz vs 5 GHz bands, and other connected devices. Testing via a wired Ethernet cable shows your router’s true maximum ISP speed.',
    },
    {
      q: 'How much data does one speed test use?',
      a: 'Our lightweight progressive test uses roughly 6–8 MB of data in total—fast and gentle even on mobile 4G/5G plans.',
    },
  ],
  relatedSlugs: [
    'refresh-rate-test',
    'speedometer',
    'battery-health-estimator',
    'url-shortener',
    'webcam-test',
    'mic-test',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function InternetSpeedTestPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <InternetSpeedTestTool />
    </HardwareUtilityPage>
  );
}
