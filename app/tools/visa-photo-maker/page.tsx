import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { VisaPhotoMakerTool } from '@/components/tool-ui/VisaPhotoMakerTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'visa-photo-maker',
  breadcrumbName: 'International Visa & Passport Photo Maker',
  badgeText: 'US · UK · Schengen · Canada · UAE',
  trustBadge: '300 DPI Digital + 4×6 Print Sheet',
  applicationCategory: 'MultimediaApplication',
  relatedHeading: 'Related Passport & Photo Tools',
  title: 'International Visa & Passport Photo Maker (US, UK, Schengen, Canada, Dubai)',
  metaTitle: 'Visa Photo Maker Online Free — US 2x2, UK, Schengen, Canada & Dubai',
  metaDescription:
    'Make embassy-compliant digital visa & passport photos online free for USA (2×2 in / 600×600px), UK, Schengen (35×45mm), Canada (50×70mm) & Dubai. Includes 4×6 sheet.',
  keywords: [
    'us visa photo maker 2x2 online free',
    'ds-160 photo size 600x600 maker',
    'schengen visa photo size 35x45mm online',
    'uk visa passport photo maker',
    'canada visa photo 50x70mm online',
    'dubai uae visa photo size maker',
  ],
  intro:
    'Prepare compliant digital and printable visa photos for USA (DS-160 / 2×2 inch), Schengen Europe (35×45 mm), UK, Canada (50×70 mm), Dubai/UAE (43×55 mm), Australia, and Indian Passports. Align your eyes using live embassy guides and export both a digital JPEG and a 4×6 inch studio print sheet.',
  schemaName: 'SizeSnap International Visa & Passport Photo Maker',
  schemaDescription:
    'Free browser-based international visa and passport photo cropper with live biometric eye-line guides and 300 DPI 4x6 studio print sheet export.',
  features: [
    {
      title: '7 Global Embassy Presets',
      desc: 'Exact pixel & mm specs for USA, Schengen EU, UK, Canada, Dubai/UAE, Australia, and India OCI/Passport.',
    },
    {
      title: 'Live Biometric Head & Eye Guides',
      desc: 'Drag and zoom your photo to match official head height ratios and eye-line placement accurately.',
    },
    {
      title: 'Digital JPEG + 4×6 Print Sheet',
      desc: 'Download a single portal-ready JPEG or a multi-copy 300 DPI 4×6 inch sheet for local studio printing.',
    },
  ],
  guideHeading: 'Official Embassy Visa Photo Size Standards (2026)',
  guideLeft: {
    title: 'Exact Country Dimensions at 300 DPI',
    points: [
      'USA (DS-160 / B1/B2 / F1 / Green Card): 2×2 inches (51×51 mm), 600×600 px digital, under 240 KB, white background.',
      'Schengen / Europe & Australia: 35×45 mm (413×531 px at 300 DPI), face covering 70%–80% of photo height.',
      'United Kingdom (UKVI / Passport): 35×45 mm physical or 600×750 px minimum digital, plain light grey/cream background.',
      'Canada (Visitor / Study / PR): 50×70 mm (590×827 px at 300 DPI), white background with neutral expression.',
      'Dubai / UAE Visa: 43×55 mm (508×650 px at 300 DPI), pure white background, no glare or glasses.',
    ],
  },
  guideRight: {
    title: 'How to Avoid Embassy Photo Rejection',
    points: [
      'Stand facing a bright window against a plain white or light wall so there are zero harsh shadows behind your head.',
      'Remove eyeglasses completely (mandatory for US, UK, and most Schengen visa applications since 2016).',
      'Keep a neutral expression with both eyes open, mouth closed, and shoulders squared to the camera.',
      'If your original background is messy, run our White Background Passport Photo tool first before cropping.',
    ],
  },
  howToName: 'How to Make a Compliant Visa Photo Online Free',
  howToSteps: [
    {
      name: 'Choose Your Destination Country',
      text: 'Select USA, Schengen, UK, Canada, UAE/Dubai, Australia, or India to lock the exact aspect ratio and 300 DPI size.',
    },
    {
      name: 'Upload a Front-Facing Portrait',
      text: 'Pick a clear photo taken against a plain light wall in even daylight.',
    },
    {
      name: 'Align Eyes & Head Inside Guides',
      text: 'Drag the photo directly on the canvas and adjust zoom/brightness until eyes sit on the green eye-line.',
    },
    {
      name: 'Download Digital Photo or 4×6 Sheet',
      text: 'Save the single JPEG for online DS-160/VFS upload, or export the 4×6 studio sheet to print multiple copies cheaply.',
    },
  ],
  faqs: [
    {
      q: 'What is the exact photo size for US Visa DS-160 upload?',
      a: 'The US Department of State requires a square 2×2 inch (51×51 mm) color photograph, minimum 600×600 pixels (up to 1200×1200 px) in JPEG format under 240 KB, with a plain white background and no eyeglasses.',
    },
    {
      q: 'How many visa photos fit on the downloadable 4×6 inch studio sheet?',
      a: 'Depending on the physical country size, a 4×6 inch (300 DPI) print sheet automatically tiles 6 copies for 2×2 inch US/India photos, 8 copies for 35×45 mm Schengen/UK photos, or 4 copies for 50×70 mm Canada photos—with thin cut lines.',
    },
    {
      q: 'Are my visa photos uploaded to any cloud server?',
      a: 'No. Every crop, brightness adjustment, and 4×6 sheet export runs 100% locally in your browser HTML5 Canvas.',
    },
  ],
  relatedSlugs: [
    'passport-photo-maker',
    'white-background-passport-photo',
    'cyber-cafe-passport-photo-maker',
    'compress-image-to-200kb',
    'remove-background',
    'ai-photo-enhancer',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function VisaPhotoMakerPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <VisaPhotoMakerTool />
    </HardwareUtilityPage>
  );
}
