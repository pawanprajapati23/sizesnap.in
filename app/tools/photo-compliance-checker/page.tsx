import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { PhotoComplianceCheckerTool } from '@/components/tool-ui/PhotoComplianceCheckerTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'photo-compliance-checker',
  breadcrumbName: 'Exam Photo Compliance Checker',
  badgeText: 'UPSC · SSC · NEET · IBPS · PAN',
  trustBadge: '100% Browser Pre-Check · Instant Fix Links',
  applicationCategory: 'UtilitiesApplication',
  relatedHeading: 'Fix Rejected Photos in 1 Click',
  title: 'Exam Photo Compliance Checker (UPSC, SSC, NEET & IBPS)',
  metaTitle: 'Exam Photo Compliance Checker — Check Size, Background & Aspect Ratio Online',
  metaDescription:
    'Check if your passport photo passes UPSC, SSC, NTA NEET, IBPS, or PAN Card rules before uploading. Inspects JPG format, KB bounds, pixel ratio, white background & framing.',
  keywords: [
    'upsc photo validator',
    'ssc photo size checker',
    'exam photo compliance checker',
    'check passport photo white background online',
    'upsc 75 percent face coverage checker',
    'photo size kb and dimension checker india',
  ],
  intro:
    'Avoid portal rejection errors and last-minute form mistakes. Upload your photo and verify JPG format, min/max KB size, aspect ratio, border background whiteness, and center lighting contrast against official UPSC OTR, SSC, NEET UG, IBPS, PAN Card, and Passport rules—100% locally in your browser.',
  schemaName: 'SizeSnap Exam Photo Compliance Checker',
  schemaDescription:
    'Client-side pre-upload photo checker verifying file format, KB range, pixel resolution, border background brightness, and framing for Indian govt exam portals.',
  features: [
    {
      title: 'Min & Max KB Verification',
      desc: 'Catches files that are both too heavy and accidentally over-compressed below strict portal minimums.',
    },
    {
      title: 'White Background Margin Audit',
      desc: 'Inspects top and side edges for colored walls, shadows, or tints that trigger automated UPSC/NTA rejections.',
    },
    {
      title: '1-Click Repair Links',
      desc: 'If any check warns or fails, jump straight to SizeSnap’s matching compressor, JPG converter, or white-BG fixer.',
    },
  ],
  guideHeading: 'Why Indian Exam Portals Reject Photos in 2026',
  guideLeft: {
    title: 'Top Automated Upload Failures',
    points: [
      'File saved as PNG or iPhone HEIC instead of genuine JPG/JPEG.',
      'Photo exceeds 50 KB (SSC/IBPS) or falls below 20 KB minimum.',
      'Colored wall, patterned curtain, or dark shadow behind the head.',
      'Face zoomed too far out (<50%) or hair/forehead cropped too tight.',
    ],
  },
  guideRight: {
    title: 'Pre-Submission Best Practices',
    points: [
      'Stand 2 feet in front of a bright plain white wall facing a window.',
      'Remove tinted glasses, caps, and avoid beauty-smooth phone filters.',
      'Keep ears and shoulders squarely visible in a vertical passport crop.',
      'Verify final dimensions in SizeSnap before uploading to OTR portals.',
    ],
  },
  howToName: 'How to Check Exam Photo Compliance Before Form Upload',
  howToSteps: [
    {
      name: 'Select Your Exam Board',
      text: 'Choose UPSC OTR, SSC, NTA NEET/CUET, IBPS/SBI Bank, PAN Card, or Indian Passport.',
    },
    {
      name: 'Upload Your Passport Photo',
      text: 'Pick your JPG or PNG photo from mobile or PC—nothing is sent to any external server.',
    },
    {
      name: 'Review Pass / Warning / Fail Checks',
      text: 'Inspect format, exact KB weight, pixel resolution, border background cleanliness, and center framing.',
    },
    {
      name: 'Fix Any Flagged Issue in 1 Click',
      text: 'Click the suggested SizeSnap resizer or white background button beside any warning to repair immediately.',
    },
  ],
  faqs: [
    {
      q: 'Does this photo validator guarantee 100% portal acceptance?',
      a: 'This tool runs objective checks on file format, exact KB size, resolution, aspect ratio, border background whiteness, and exposure framing inside your browser. Always still inspect the final preview inside the official UPSC/SSC/NTA portal for personal details like spectacles or live webcam match.',
    },
    {
      q: 'Why does UPSC reject photos even when the KB size is under 200 KB?',
      a: 'UPSC OTR checks minimum resolution (350×350 px), plain white background contrast, and ~75% face framing—photos with dark gray walls, colored shirts blending into shadows, or sub-20KB compression fail.',
    },
    {
      q: 'Can I test PNG or iPhone photos before converting?',
      a: 'Yes! Upload your PNG or WebP directly—SizeSnap will flag the non-JPG format error and give you a 1-click converter link.',
    },
  ],
  relatedSlugs: [
    'upsc-triple-signature-maker',
    'white-background-passport-photo',
    'passport-photo-maker',
    'reduce-image-size-in-kb',
    'add-name-and-date-on-photo',
    'neet-finger-thumb-impression-maker',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function PhotoComplianceCheckerPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <PhotoComplianceCheckerTool />
    </HardwareUtilityPage>
  );
}
