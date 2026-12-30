import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { NeetFingerThumbTool } from '@/components/tool-ui/NeetFingerThumbTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'neet-finger-thumb-impression-maker',
  breadcrumbName: 'NEET Finger & Thumb Impression Maker',
  badgeText: 'NTA · NEET UG · CUET · AIIMS',
  trustBadge: 'Left & Right Hand · 10–200 KB JPG',
  applicationCategory: 'UtilitiesApplication',
  relatedHeading: 'Related NEET & Exam Document Tools',
  title: 'NEET Left & Right Hand Fingers & Thumb Impression Maker (10–200 KB)',
  metaTitle: 'NEET Finger & Thumb Impression Maker — Left & Right Hand Joiner (10–200 KB JPG)',
  metaDescription:
    'Format or join Left & Right Hand fingers and thumb impressions onto a clean white sheet (10KB–200KB JPG) for NTA NEET UG and CUET registration.',
  keywords: [
    'neet finger impression maker',
    'neet left and right hand fingers and thumb impression',
    'nta thumb finger impression 10kb to 200kb',
    'neet ug finger impression resizer',
    'join left and right hand thumb impression online',
  ],
  intro:
    'Prepare compliant Left and Right Hand fingers & thumb impressions for NTA NEET UG and CUET forms. Clean gray camera shadows from a single A4 sheet scan—or upload Left and Right hand photos separately to merge them cleanly onto one white sheet compressed strictly between 10 KB and 200 KB JPG.',
  schemaName: 'SizeSnap NEET Fingers & Thumb Impression Maker',
  schemaDescription:
    'Browser-side formatter and joiner for NTA NEET UG Left & Right Hand fingers and thumb impressions with paper whitening and 10–200 KB JPG compression.',
  features: [
    {
      title: 'Join Left & Right Hand Scans',
      desc: 'Inked your two hands on separate sheets? Combine them cleanly side-by-side or stacked with clear labels.',
    },
    {
      title: 'Stamp Ink Contrast Boost',
      desc: 'Whitens uneven mobile shadows while sharpening blue or black stamp pad ridge lines for NTA clarity.',
    },
    {
      title: 'Exact 10–200 KB JPG Output',
      desc: 'Exports genuine .jpg files inside NTA bounds without stripping fine fingerprint detail.',
    },
  ],
  guideHeading: 'Official NTA NEET UG Finger & Thumb Impression Guidelines',
  guideLeft: {
    title: 'How to Take Clear Impressions on Paper',
    points: [
      'Use a clean blue ink pad on unruled bright white A4 paper.',
      'Press all 5 digits (4 fingers + thumb) of both Left and Right hands gently without smudging.',
      'Click photos in bright natural light directly overhead—avoid flash glare.',
      'Keep final file size between 10 KB and 200 KB in .JPG/.JPEG format.',
    ],
  },
  guideRight: {
    title: 'Why NTA Portals Flag Finger Impressions',
    points: [
      'Uploading only one thumb instead of all 10 finger + thumb impressions.',
      'Dim yellow lighting causing gray paper background and low ridge visibility.',
      'Exceeding 200 KB after raw smartphone camera export or using PNG format.',
      'Missing hand separation or cropped fingertip edges.',
    ],
  },
  howToName: 'How to Prepare NEET Finger & Thumb Impression Online',
  howToSteps: [
    {
      name: 'Choose Full-Sheet or Join Mode',
      text: 'Pick Full 10-Finger Sheet if all prints are on one page, or Join Left + Right Hand if captured separately.',
    },
    {
      name: 'Upload Clear Photos',
      text: 'Select your image(s) from mobile or PC—files stay inside your browser memory.',
    },
    {
      name: 'Enable Ink Sharpening & Target KB',
      text: 'Keep target size near 80–120 KB (safely inside NTA 10–200 KB) with paper whitening enabled.',
    },
    {
      name: 'Download & Upload JPG',
      text: 'Save the clean JPG file and preview inside your NEET/NTA application portal.',
    },
  ],
  faqs: [
    {
      q: 'What is the allowed file size for NEET Left & Right Hand fingers & thumb impression?',
      a: 'NTA specifies JPG/JPEG format between 10 KB and 200 KB on a plain white background. Keeping the file around 80–120 KB ensures crisp fingerprint ridges while staying comfortably under 200 KB.',
    },
    {
      q: 'Blue ink or black ink—which is better for NEET finger impressions?',
      a: 'Blue ink stamp pad on white unruled paper is the most widely recommended NTA standard, though clear black ink impressions are also legible.',
    },
    {
      q: 'Can I join two separate photos for Left Hand and Right Hand?',
      a: 'Yes! Switch to the "Join Left Hand + Right Hand Photos" tab, upload both images, and SizeSnap arranges them cleanly on one sheet automatically.',
    },
  ],
  relatedSlugs: [
    'postcard-size-photo-maker',
    'thumb-impression-resizer',
    'photo-compliance-checker',
    'add-name-and-date-on-photo',
    'upsc-triple-signature-maker',
    'reduce-image-size-in-kb',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function NeetFingerThumbImpressionMakerPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <NeetFingerThumbTool />
    </HardwareUtilityPage>
  );
}
