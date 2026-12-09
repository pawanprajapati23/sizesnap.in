import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { KrutiDevConverterTool } from '@/components/tool-ui/KrutiDevConverterTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'kruti-dev-to-unicode',
  breadcrumbName: 'Kruti Dev ↔ Unicode Converter',
  badgeText: 'Hindi Font Utility',
  trustBadge: 'Kruti Dev 010 ↔ Mangal Unicode',
  applicationCategory: 'UtilityApplication',
  relatedHeading: 'Related Student & Cyber Cafe Tools',
  title: 'Kruti Dev 010 to Mangal Unicode Hindi Converter Online',
  metaTitle: 'Kruti Dev 010 to Unicode (Mangal) Converter — Free Hindi',
  metaDescription:
    'Convert Kruti Dev 010 Hindi text to Mangal Unicode and Unicode back to Kruti Dev 010 instantly online. Free, offline-capable converter for govt portals & DTP.',
  keywords: [
    'kruti dev to unicode',
    'unicode to kruti dev 010',
    'mangal to kruti dev converter',
    'kruti dev 010 to mangal online',
    'hindi font converter online free',
  ],
  intro:
    'Convert legacy Kruti Dev 010 Hindi text into modern Mangal Unicode (Devanagari) for WhatsApp, Google Docs, and government portals—or convert Unicode back to Kruti Dev 010 for CorelDraw, PageMaker, and CPCT/Court typing.',
  schemaName: 'SizeSnap Kruti Dev 010 to Unicode Hindi Converter',
  schemaDescription:
    'Bidirectional online Hindi font converter between Kruti Dev 010 and Mangal Unicode with automatic chhoti-i matra and reph reordering.',
  features: [
    {
      title: 'Two-Way Instant Conversion',
      desc: 'Switch between Kruti Dev → Unicode and Unicode → Kruti Dev with a single click and one-tap Swap button.',
    },
    {
      title: 'Accurate Matra & Reph Handling',
      desc: 'Properly reorders short-i (ि) matras, half-consonants, Reph (र्), and conjuncts (क्ष, त्र, ज्ञ, श्र).',
    },
    {
      title: 'Built for Cyber Cafes & DTP',
      desc: 'Runs 100% locally in your browser with instant copy-paste—no file upload or font installation required.',
    },
  ],
  guideHeading: 'Why You Need Kruti Dev 010 ↔ Mangal Unicode Conversion',
  guideLeft: {
    title: 'When to Convert Kruti Dev → Unicode (Mangal)',
    points: [
      'Legacy Kruti Dev text looks like gibberish English letters (e.g., Hkkjr) on WhatsApp, websites, and mobile phones.',
      'Converting to Unicode (Mangal) makes your Hindi text readable everywhere without installing custom fonts.',
      'Required for UP, Bihar, MP, and Rajasthan online e-District, RTI, and government portal submissions.',
    ],
  },
  guideRight: {
    title: 'When to Convert Unicode → Kruti Dev 010',
    points: [
      'Older printing press software (PageMaker, CorelDraw) and traditional DTP shops still rely on Kruti Dev 010.',
      'District Court typists and Hindi clerks frequently use Kruti Dev 010 templates for official orders.',
      'Paste any Hindi text typed on mobile (Google Indic / Gboard) and export Kruti Dev 010 code instantly.',
    ],
  },
  howToName: 'How to Convert Kruti Dev 010 to Mangal Unicode Online',
  howToSteps: [
    { name: 'Select Conversion Direction', text: 'Choose Kruti Dev 010 → Unicode or Unicode → Kruti Dev 010 at the top.' },
    { name: 'Paste Your Text', text: 'Paste legacy Kruti Dev text or Hindi Unicode text into the left input box.' },
    { name: 'Copy Converted Output', text: 'The right box updates live as you type—click Copy Output to paste anywhere.' },
  ],
  faqs: [
    {
      q: 'Why does Kruti Dev text appear as random English letters when pasted online?',
      a: 'Kruti Dev 010 is a non-Unicode ASCII font that maps Hindi glyphs onto English keys. Unless the reader has Kruti Dev installed, it displays as English characters until converted to Unicode (Mangal).',
    },
    {
      q: 'Does this converter work for DevLys 010 as well?',
      a: 'Yes! DevLys 010 shares nearly identical keyboard layout and character codes with Kruti Dev 010, so most DevLys text converts cleanly.',
    },
    {
      q: 'Is there any word limit on conversion?',
      a: 'No word limit—convert entire Hindi documents, affidavits, or exam passages locally in your browser.',
    },
  ],
  relatedSlugs: [
    'typing-speed-test',
    'exam-age-eligibility-calculator',
    'resume-biodata-maker',
    'id-card-front-back-merger',
    'remove-shadow-from-document',
    'image-to-pdf',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function KrutiDevConverterPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <KrutiDevConverterTool />
    </HardwareUtilityPage>
  );
}
