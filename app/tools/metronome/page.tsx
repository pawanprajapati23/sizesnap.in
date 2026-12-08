import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { MetronomeTool } from '@/components/tool-ui/MetronomeTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'metronome',
  breadcrumbName: 'Metronome & BPM Tap Counter',
  badgeText: 'Zero-Drift Musician Metronome',
  trustBadge: '30–240 BPM + Tap Tempo',
  title: 'Online Metronome & Tap BPM Counter – Free Music Tempo Tool',
  metaTitle: 'Online Metronome & Tap BPM Counter (30–240 BPM) | SizeSnap',
  metaDescription:
    'Practice guitar, piano, drums, vocals, or tabla with our precision online metronome (30–240 BPM). Includes Tap BPM finder, 2/4, 3/4, 4/4, 6/8 beats & 3 click tones.',
  keywords: [
    'online metronome',
    'bpm tap counter',
    'tap tempo online',
    'guitar metronome online',
    'free metronome 30 to 240 bpm',
    'music beat counter online',
  ],
  intro:
    'Stay locked in perfect rhythm with a Web Audio lookahead metronome engineered for zero timing drift. Dial in any tempo from 30 to 240 BPM, tap along to any song with the BPM Tap Counter, pick 2/4, 3/4, 4/4, or 6/8 time signatures, and choose Woodblock, Digital Click, or Hi-Hat sound profiles.',
  schemaName: 'SizeSnap Online Metronome & BPM Tap Counter',
  schemaDescription:
    'Free precision Web Audio API online metronome (30–240 BPM) with Tap Tempo BPM calculator, time signatures, accented downbeats, and visual beat dots.',
  features: [
    {
      title: 'Zero-Drift Web Audio Clock',
      desc: 'Uses hardware AudioContext lookahead scheduling for rock-steady beats without browser jitter.',
    },
    {
      title: 'Instant Tap BPM Counter',
      desc: 'Tap along with any song or beat to discover its exact BPM averaged across your taps.',
    },
    {
      title: 'Time Signatures & Tones',
      desc: 'Supports 2/4, 3/4, 4/4, and 6/8 measures with accented Beat 1 and 3 studio click sounds.',
    },
  ],
  guideHeading: 'How to Practice Smarter with a Metronome & Tap BPM Counter',
  guideLeft: {
    title: 'Building Speed Cleanly on Any Instrument',
    points: [
      'Start practicing difficult guitar riffs, piano scales, or tabla bols at 60–70% of target speed until every note is spotless.',
      'Increase BPM gradually by 4–5 BPM at a time only after playing 3 clean repetitions in a row.',
      'Use Beat 1’s higher-pitched accent to internalize downbeats and bar boundaries automatically.',
    ],
  },
  guideRight: {
    title: 'Finding Any Song’s BPM in 5 Seconds',
    points: [
      'Play the song on another speaker or hum its main pulse, then tap the yellow "Tap Tempo" button evenly on each beat.',
      'After 4–8 steady taps, the exact tempo (e.g., 92 BPM or 128 BPM) locks in automatically.',
      'Pair your practice session with our Chromatic Guitar & Instrument Frequency Tuner.',
    ],
  },
  howToName: 'How to Use the Online Metronome and Tap BPM Counter',
  howToSteps: [
    {
      name: 'Set Tempo or Tap BPM',
      text: 'Slide the BPM control between 30 and 240 BPM, use +/- buttons, or tap "Tap Tempo" to match a song.',
    },
    {
      name: 'Choose Time Signature & Click Sound',
      text: 'Pick 2/4, 3/4, 4/4, or 6/8 and select Woodblock, Click, or Hi-Hat.',
    },
    {
      name: 'Press Start Metronome',
      text: 'Follow both the accented audio clicks and glowing visual beat circles.',
    },
  ],
  faqs: [
    {
      q: 'Why is a Web Audio lookahead metronome more accurate than simple timers?',
      a: 'Standard JavaScript setInterval timers drift by 10–30 ms whenever your browser scrolls or renders. Scheduling beats directly on the AudioContext hardware clock ensures sample-accurate timing.',
    },
    {
      q: 'Can I use the Tap Tempo button while the metronome is already running?',
      a: 'Yes! Tapping "Tap Tempo" updates the live BPM seamlessly on the very next beat without needing to stop and restart.',
    },
    {
      q: 'Does this metronome work on iPhone, Android, and laptops?',
      a: 'Yes, it runs 100% locally in Chrome, Safari, Firefox, and Edge. On iPhone, make sure your physical Silent Mode switch is turned off to hear audio.',
    },
  ],
  relatedSlugs: [
    'instrument-tuner',
    'sound-level-meter',
    'speaker-test',
    'speaker-water-ejector',
    'morse-code-transmitter',
    'pedometer-step-counter',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function MetronomePage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <MetronomeTool />
    </HardwareUtilityPage>
  );
}
