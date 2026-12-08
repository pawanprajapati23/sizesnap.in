import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { MorseCodeTool } from '@/components/tool-ui/MorseCodeTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'morse-code-transmitter',
  breadcrumbName: 'Morse Code Flashlight & Sound',
  badgeText: 'Translator + CW Beep & Strobe',
  trustBadge: 'Quick SOS • 5–25 WPM',
  title: 'Morse Code Translator, Sound Beep & Flashlight Transmitter Online',
  metaTitle: 'Morse Code Translator, Sound & Flashlight Online | SizeSnap',
  metaDescription:
    'Translate text to Morse code (and decode dots/dashes back to text) with live 650 Hz audio beeps, screen strobe flashlight, adjustable WPM speed, and 1-tap SOS.',
  keywords: [
    'morse code translator',
    'morse code flashlight online',
    'morse code sound generator',
    'text to morse code audio',
    'sos morse code flasher',
    'decode morse code online',
  ],
  intro:
    'Instantly convert plain English text into International Morse Code (dots and dashes) or decode Morse signals back into readable text. Transmit your message using synchronized 650 Hz CW audio beeps and a high-contrast screen light strobe—complete with adjustable WPM speed and a one-click SOS emergency beacon.',
  schemaName: 'SizeSnap Morse Code Translator, Sound & Flashlight Transmitter',
  schemaDescription:
    'Free browser bidirectional Morse code encoder/decoder with synchronized Web Audio 650 Hz beeps, screen light strobe, WPM speed control, and SOS signal.',
  features: [
    {
      title: 'Two-Way Live Translation',
      desc: 'Type English letters/numbers or paste dots (.) and dashes (-) to decode in real time.',
    },
    {
      title: '650 Hz Audio + Light Strobe',
      desc: 'Plays crisp radio-style CW tones synchronized with a bright visual screen signal lamp.',
    },
    {
      title: 'Adjustable WPM & Quick SOS',
      desc: 'Tune transmission speed from 5 to 25 Words Per Minute or trigger universal SOS (... --- ...) instantly.',
    },
  ],
  guideHeading: 'International Morse Code Timing Rules & Quick Reference',
  guideLeft: {
    title: 'Standard Dot & Dash Timing',
    points: [
      'A Dash (-) lasts exactly 3 times longer than a Dot (.).',
      'Space between dots/dashes in the same letter = 1 unit; space between letters = 3 units.',
      'Space between separate words (marked by / ) = 7 units.',
    ],
  },
  guideRight: {
    title: 'Universal Emergency SOS Signal',
    points: [
      'SOS is transmitted as three short dots, three long dashes, and three short dots: ... --- ...',
      'Tap "Quick SOS Signal" above and turn screen brightness and media volume to maximum if you need attention outdoors.',
      'Great for Scout/NCC training, amateur radio (HAM) practice, puzzle solving, and STEM classrooms.',
    ],
  },
  howToName: 'How to Translate and Transmit Morse Code Online',
  howToSteps: [
    {
      name: 'Enter Text or Morse Symbols',
      text: 'Type any phrase in the Plain English box or type dots (.) and dashes (-) in the Morse box.',
    },
    {
      name: 'Choose Speed & Output Channels',
      text: 'Select WPM speed (5–25) and toggle 650 Hz Sound Beep and/or Screen Light Strobe.',
    },
    {
      name: 'Click Transmit Flash & Sound',
      text: 'Watch the top signal lamp flash in sync with crisp Morse audio tones.',
    },
  ],
  faqs: [
    {
      q: 'What does SOS (... --- ...) stand for?',
      a: 'SOS does not officially stand for any words—it was adopted internationally in 1906 because three dots, three dashes, and three dots (... --- ...) form the simplest, most unmistakable distress rhythm.',
    },
    {
      q: 'How do I separate words when decoding Morse code back to text?',
      a: 'Use a single space between individual letter codes (e.g., .... ..) and a forward slash ( / ) between separate words (e.g., .... .. / - .... . .-. .).',
    },
    {
      q: 'Does this Morse code generator work offline once loaded?',
      a: 'Yes! Both translation and audio/light synthesis run 100% locally in your browser via JavaScript and Web Audio API.',
    },
  ],
  relatedSlugs: [
    'screen-ring-light',
    'speaker-test',
    'metronome',
    'digital-compass',
    'altitude-meter',
    'qr-barcode-scanner',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function MorseCodeTransmitterPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <MorseCodeTool />
    </HardwareUtilityPage>
  );
}
