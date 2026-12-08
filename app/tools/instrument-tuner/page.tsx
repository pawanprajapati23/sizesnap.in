import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { InstrumentTunerTool } from '@/components/tool-ui/InstrumentTunerTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'instrument-tuner',
  breadcrumbName: 'Guitar & Instrument Tuner',
  badgeText: 'Chromatic Frequency Pitch Tuner (A4=440Hz)',
  trustBadge: 'Live Mic + Reference Notes',
  title: 'Online Guitar & Instrument Frequency Tuner – Free Chromatic Tuner',
  metaTitle: 'Online Guitar & Instrument Tuner (Chromatic Mic) | SizeSnap',
  metaDescription:
    'Tune acoustic guitar, electric guitar, ukulele, or violin accurately in your browser using live microphone pitch detection (Hz & cents) plus reference string tones.',
  keywords: [
    'online guitar tuner',
    'chromatic tuner online',
    'instrument frequency tuner',
    'ukulele tuner online',
    'violin tuner online',
    'guitar tuner microphone',
  ],
  intro:
    'Tune your acoustic guitar, electric guitar, ukulele, bass, violin, or vocals accurately without installing a tuner app. Our real-time chromatic pitch detector analyzes your microphone locally (A4 = 440 Hz), displays exact frequency in Hz and cents deviation, and plays reference tuning tones for Guitar (EADGBE), Ukulele (GCEA), and Violin (GDAE).',
  schemaName: 'SizeSnap Online Guitar & Chromatic Instrument Tuner',
  schemaDescription:
    'Free browser chromatic frequency tuner using real-time microphone autocorrelation pitch detection plus reference tuning notes for Guitar, Ukulele, and Violin.',
  features: [
    {
      title: 'Live Hz & Cents Needle',
      desc: 'Shows exact musical note, live frequency (Hz), and flat/sharp cents bar that glows green within ±5¢.',
    },
    {
      title: 'Tune-By-Ear Reference Notes',
      desc: 'One-click synthesized pitch tones for Standard Guitar (EADGBE), Ukulele (GCEA), and Violin (GDAE).',
    },
    {
      title: 'Zero Audio Uploads',
      desc: 'Microphone audio is processed mathematically inside your browser—nothing is ever recorded.',
    },
  ],
  guideHeading: 'Standard Tuning Frequencies & Pro Tuning Tips',
  guideLeft: {
    title: 'Standard Guitar String Frequencies (EADGBE)',
    points: [
      '6th String (Thickest): E2 = 82.41 Hz • 5th String: A2 = 110.00 Hz • 4th String: D3 = 146.83 Hz.',
      '3rd String: G3 = 196.00 Hz • 2nd String: B3 = 246.94 Hz • 1st String (Thinnest): E4 = 329.63 Hz.',
      'Always tune UP into the target note—if a string is sharp, loosen it slightly below pitch first, then tighten up to 0¢.',
    ],
  },
  guideRight: {
    title: 'Getting Clean Pitch Lock with Your Mic',
    points: [
      'Pluck one open string at a time cleanly and mute the other strings with your palm.',
      'Turn off loud fans or background music so the microphone locks onto your instrument’s fundamental frequency.',
      'After tuning, launch our Online Metronome to practice chords and scales in rhythm.',
    ],
  },
  howToName: 'How to Tune Your Guitar or Instrument Online',
  howToSteps: [
    {
      name: 'Start Chromatic Mic Tuner',
      text: 'Click "Start Chromatic Mic Tuner" and grant microphone permission in your browser.',
    },
    {
      name: 'Pluck One String Clearly',
      text: 'Watch the detected musical note (e.g., E2, A2, D3) and frequency readout.',
    },
    {
      name: 'Center the Needle to 0¢',
      text: 'Tighten if flat (left) or loosen if sharp (right) until the indicator lights up emerald green.',
    },
  ],
  faqs: [
    {
      q: 'What does "cents" mean on a guitar tuner?',
      a: 'One semitone is divided into 100 cents. A reading within -5¢ to +5¢ sounds completely in tune to the human ear.',
    },
    {
      q: 'Can I tune an acoustic guitar in a noisy room?',
      a: 'Hold your phone or laptop close to the guitar soundhole and pluck firmly. If the room is very noisy, use the built-in Reference String Tone buttons to tune by ear.',
    },
    {
      q: 'Does this tuner work for Ukulele, Violin, and Banjo too?',
      a: 'Yes! Because it is a full chromatic frequency tuner covering 65 Hz to 1100 Hz, it works for Guitar, Ukulele, Violin, Mandolin, Flute, Harmonium, and vocal pitch training.',
    },
  ],
  relatedSlugs: [
    'metronome',
    'sound-level-meter',
    'mic-test',
    'speaker-test',
    'speaker-water-ejector',
    'morse-code-transmitter',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function InstrumentTunerPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <InstrumentTunerTool />
    </HardwareUtilityPage>
  );
}
