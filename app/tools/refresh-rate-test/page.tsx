import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { RefreshRateTestTool } from '@/components/tool-ui/RefreshRateTestTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'refresh-rate-test',
  breadcrumbName: 'Refresh Rate (Hz) & FPS Test',
  badgeText: 'Display Performance Diagnostic',
  trustBadge: '60Hz / 90Hz / 120Hz / 144Hz+',
  title: 'Screen Refresh Rate (Hz) & FPS Tester – Motion Clarity Check',
  metaTitle: 'Screen Refresh Rate (Hz) & FPS Tester Online | SizeSnap',
  metaDescription:
    'Check your monitor, laptop, or phone screen refresh rate (60Hz, 90Hz, 120Hz, 144Hz, 240Hz) and live FPS frame time with our UFO motion clarity strip online.',
  keywords: [
    'refresh rate test',
    'hz test online',
    'screen refresh rate checker',
    'fps test online',
    '120hz test',
    '144hz monitor test',
    'ufo motion blur test',
  ],
  intro:
    'Verify whether your gaming monitor, laptop panel, or 120Hz smartphone display is actually running at its advertised refresh rate. Measure real-time Hz, frame time in milliseconds, min/max stability, and compare motion smoothness visually across Full, Half, and Quarter frame rates.',
  schemaName: 'SizeSnap Screen Refresh Rate (Hz) & FPS Tester',
  schemaDescription:
    'Free browser display refresh rate and FPS tester with real-time frame time graph and side-by-side UFO motion clarity comparison.',
  features: [
    {
      title: 'True Browser VSync Hz',
      desc: 'Measures real requestAnimationFrame intervals to detect 60Hz, 75Hz, 90Hz, 120Hz, 144Hz, 165Hz, and 240Hz.',
    },
    {
      title: '3-Lane Motion Clarity Strip',
      desc: 'Visually compare Native Full Hz against 1/2 FPS and 1/4 FPS to spot ghosting and stutter.',
    },
    {
      title: 'Frame Time & Stability',
      desc: 'Tracks exact milliseconds per frame (e.g. 16.67ms at 60Hz, 8.33ms at 120Hz, 6.94ms at 144Hz).',
    },
  ],
  guideHeading: 'Why Your 120Hz or 144Hz Display Might Still Show 60Hz (And How to Fix It)',
  guideLeft: {
    title: 'Fix Refresh Rate on Windows & Mac',
    points: [
      'On Windows 11/10: Go to Settings > System > Display > Advanced Display and select 120Hz, 144Hz, or higher.',
      'Use a DisplayPort or HDMI 2.0/2.1 cable—older HDMI 1.4 cables often cap high-res monitors at 60Hz.',
      'Disable Battery Saver mode on laptops, which automatically drops screen refresh rate to 60Hz.',
    ],
  },
  guideRight: {
    title: 'Fix Refresh Rate on Android & iPhone',
    points: [
      'On Android: Open Settings > Display > Motion Smoothness / Screen Refresh Rate and pick High (90Hz/120Hz).',
      'On iPhone Pro (ProMotion): Safari sometimes caps animations at 60 FPS unless Low Power Mode is off and 60fps limit is disabled in Safari Advanced Feature Flags.',
      'Keep this tab active in the foreground—background tabs are throttled by browsers.',
    ],
  },
  howToName: 'How to Test Your Display Refresh Rate Online',
  howToSteps: [
    {
      name: 'Keep Tab in Foreground',
      text: 'Open this page on the monitor or smartphone display you want to test and avoid switching tabs.',
    },
    {
      name: 'Wait 3 Seconds for Stabilization',
      text: 'The detector locks onto your screen’s exact VSync frequency (Hz) and frame time (ms).',
    },
    {
      name: 'Inspect Motion Clarity',
      text: 'Watch the top Native Hz glider vs the lower lanes to confirm tear-free, smooth motion.',
    },
  ],
  faqs: [
    {
      q: 'What is the difference between Hz (Refresh Rate) and FPS?',
      a: 'Hz measures how many times per second your screen hardware refreshes the image, while FPS measures how many frames your browser/GPU renders per second. Web browsers sync animation FPS to your monitor’s refresh rate.',
    },
    {
      q: 'What frame time (ms) corresponds to 60Hz, 120Hz, and 144Hz?',
      a: '60Hz equals 16.67 ms per frame, 90Hz equals 11.11 ms, 120Hz equals 8.33 ms, 144Hz equals 6.94 ms, and 240Hz equals 4.17 ms.',
    },
    {
      q: 'Why does my 120Hz iPhone show 60Hz in Safari?',
      a: 'By default, iOS Safari enables "Prefer Page Rendering Updates near 60fps" to save battery. You can toggle it off under iOS Settings > Safari > Advanced > Feature Flags to unlock 120Hz in browser.',
    },
  ],
  relatedSlugs: [
    'dead-pixel-test',
    'multi-touch-test',
    'mouse-test',
    'keyboard-test',
    'internet-speed-test',
    'screen-ring-light',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function RefreshRateTestPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <RefreshRateTestTool />
    </HardwareUtilityPage>
  );
}
