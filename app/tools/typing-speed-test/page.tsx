import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { TypingSpeedTestTool } from '@/components/tool-ui/TypingSpeedTestTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'typing-speed-test',
  breadcrumbName: 'Typing Speed Test (WPM)',
  badgeText: 'SSC • CPCT • Court Exam',
  trustBadge: 'Live Net WPM & Accuracy',
  applicationCategory: 'EducationalApplication',
  relatedHeading: 'Related Student & Exam Tools',
  title: 'Online Typing Speed Test (WPM) — SSC, CPCT & Court Mode',
  metaTitle: 'Typing Speed Test Online (WPM) — SSC CGL, CHSL & CPCT Mode',
  metaDescription:
    'Check your exact typing speed in Net WPM, Gross WPM, and Accuracy %. Practice 1, 2, 5 & 10-minute passages built for SSC CGL/CHSL DEST, CPCT & Court exams.',
  keywords: [
    'typing speed test',
    'ssc typing test online',
    'cpct typing test practice',
    'wpm typing speed check',
    'english typing test 35 wpm',
  ],
  intro:
    'Test and improve your English touch-typing speed with real-time Gross WPM, Net WPM, Accuracy %, and Error tracking. Includes dedicated SSC CGL/CHSL (35 WPM) and CPCT/Court Clerk (30 WPM) formal passages with 1 to 10-minute timers.',
  schemaName: 'SizeSnap Online Typing Speed Test (SSC & CPCT)',
  schemaDescription:
    'Interactive online WPM typing speed test with SSC CGL/CHSL and CPCT exam passages, real-time character highlighting, and net speed qualification check.',
  features: [
    {
      title: 'SSC & CPCT Pass/Fail Benchmark',
      desc: 'Automatically checks whether your Net WPM and 90%+ accuracy clear official SSC (35 WPM) and CPCT (30 WPM) targets.',
    },
    {
      title: 'Live Character-by-Character Feedback',
      desc: 'Highlights correct letters in green, typos in red, and counts backspaces and keystrokes in real time.',
    },
    {
      title: '1, 2, 5 & 10-Minute Timers',
      desc: 'Build endurance for real 10–15 minute government typing skill tests right inside your browser.',
    },
  ],
  guideHeading: 'How to Score 35+ WPM with 95% Accuracy in SSC & Court Exams',
  guideLeft: {
    title: 'Official WPM Formula Explained',
    points: [
      'Standard government exams count 5 keystrokes (including spaces) as 1 standard word.',
      'Gross WPM = (Total Keystrokes ÷ 5) ÷ Time in Minutes.',
      'Net WPM penalizes uncorrected errors: Net WPM = Gross WPM − (Wrong Characters ÷ 5 ÷ Minutes).',
    ],
  },
  guideRight: {
    title: 'Proven Daily Practice Routine',
    points: [
      'Keep fingers anchored on the home row (ASDF and JKL;) and avoid looking down at the keyboard.',
      'Prioritize 95%+ accuracy over raw speed—fewer backspaces instantly boost Net WPM by 5–8 words/min.',
      'Practice two 10-minute sessions daily for 3 weeks before your SSC DEST or High Court skill test.',
    ],
  },
  howToName: 'How to Check Your Typing Speed in WPM Online',
  howToSteps: [
    { name: 'Select Exam Mode & Timer', text: 'Pick SSC CGL/CHSL (35 WPM), CPCT/Court (30 WPM), or General Practice and choose 1m to 10m.' },
    { name: 'Start Typing', text: 'Click the typing box and begin typing the passage; the countdown starts on your first keystroke.' },
    { name: 'Review WPM Scorecard', text: 'Check your Net WPM, Gross WPM, Accuracy %, errors, and qualification status when the timer ends.' },
  ],
  faqs: [
    {
      q: 'What typing speed is required for SSC CHSL and SSC CGL?',
      a: 'SSC CHSL (LDC/JSA) requires 35 WPM in English (or 30 WPM in Hindi). SSC CGL DEST requires 2000 key depressions in 15 minutes (~27 WPM) with low error percentage.',
    },
    {
      q: 'What is the difference between Gross WPM and Net WPM?',
      a: 'Gross WPM measures raw typing speed regardless of mistakes. Net WPM deducts errors from your speed—government skill tests evaluate your Net WPM and error percentage.',
    },
    {
      q: 'Can I practice this typing test using an OTG keyboard on mobile?',
      a: 'Yes! Connect any USB or Bluetooth keyboard to your phone or tablet and practice smoothly in Chrome or Safari.',
    },
  ],
  relatedSlugs: [
    'exam-age-eligibility-calculator',
    'kruti-dev-to-unicode',
    'keyboard-test',
    'refresh-rate-test',
    'percentage-calculator',
    'study-hours-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function TypingSpeedTestPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <TypingSpeedTestTool />
    </HardwareUtilityPage>
  );
}
