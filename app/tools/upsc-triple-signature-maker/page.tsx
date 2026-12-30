import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { UpscTripleSignatureTool } from '@/components/tool-ui/UpscTripleSignatureTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'upsc-triple-signature-maker',
  breadcrumbName: 'UPSC Triple Signature Maker',
  badgeText: 'UPSC OTR · CSE · NDA · CDS',
  trustBadge: '3 Stacked Signatures · 20–100 KB JPG',
  applicationCategory: 'UtilitiesApplication',
  relatedHeading: 'Related UPSC & Exam Photo Utilities',
  title: 'UPSC Triple Signature Maker Online Free (20KB–100KB)',
  metaTitle: 'UPSC Triple Signature Maker Online — 3 Stacked Signs (20KB–100KB JPG)',
  metaDescription:
    'Create a compliant UPSC OTR triple signature image with 3 vertically stacked black-ink signatures on a clean white background (350–500 px, 20–100 KB JPG) in browser.',
  keywords: [
    'upsc triple signature maker',
    'triple signature upsc online',
    'upsc signature 3 times format',
    'upsc otr signature resizer 20kb to 100kb',
    'upsc cse triple signature generator',
    '3 signature stack image maker',
  ],
  intro:
    'Format your mandatory UPSC OTR Triple Signature image in seconds without messy manual photo editing. Upload one clean signature (to automatically stack 3 times vertically), upload 3 separate scans, or draw directly—SizeSnap whitens paper shadows and exports a compliant 350–500 px JPG inside 20 KB to 100 KB.',
  schemaName: 'SizeSnap UPSC Triple Signature Maker',
  schemaDescription:
    '100% browser-side tool to stack three signatures vertically on pure white background and compress to UPSC OTR 20KB–100KB JPG bounds.',
  features: [
    {
      title: '1-Click 3× Vertical Stack',
      desc: 'Upload one clean signature scan or three separate crops and align them vertically with balanced margins.',
    },
    {
      title: 'Auto Paper Whitening',
      desc: 'Strips gray smartphone lighting shadows and deepens black ballpoint/gel pen ink for crisp portal clarity.',
    },
    {
      title: 'Strict 20–100 KB JPG Output',
      desc: 'Compresses cleanly into the exact UPSC file-size bracket (default 55 KB at 450×450 px) in standard JPG format.',
    },
  ],
  guideHeading: 'Official UPSC OTR Triple Signature Rules (2026)',
  guideLeft: {
    title: 'Exact Format & File Specifications',
    points: [
      'Stack 3 distinct specimen signatures vertically (one below another) inside a single image.',
      'Use black ink ballpoint or gel pen on plain unruled white A4 paper.',
      'Target pixel bounds: 350×350 px up to 500×500 px (recommended: 450×450 px).',
      'File format must be .jpg or .jpeg strictly between 20 KB and 100 KB.',
    ],
  },
  guideRight: {
    title: 'Common Mistakes That Trigger UPSC Rejection',
    points: [
      'Uploading only a single horizontal signature instead of the mandatory 3 stacked rows.',
      'Gray, yellow, or ruled notebook paper reducing stroke contrast during preview.',
      'Signatures signed in faint blue ink or saved as PNG/WebP instead of JPG.',
      'Image dimensions smaller than 350 px or file weight dropping under 20 KB.',
    ],
  },
  howToName: 'How to Make a UPSC Triple Signature Image Online',
  howToSteps: [
    {
      name: 'Choose Upload or Draw Mode',
      text: 'Upload 1 signature scan to stack 3× automatically, upload 3 separate scans, or draw cleanly using the signature pad.',
    },
    {
      name: 'Select 450 × 450 px Preset',
      text: 'Keep dimensions inside the UPSC 350–500 px requirement and leave Auto Whiten Paper enabled.',
    },
    {
      name: 'Set Target KB (20–100 KB)',
      text: 'Keep the slider around 50–60 KB so your output stays comfortably above 20 KB and below 100 KB.',
    },
    {
      name: 'Download & Upload to UPSC OTR',
      text: 'Download your JPG file directly from your browser—zero images are uploaded to any server.',
    },
  ],
  faqs: [
    {
      q: 'Why does UPSC ask for a triple signature in one image?',
      a: 'UPSC OTR verification matches handwriting consistency across three vertically stacked signatures signed on white paper so verification software and exam invigilators can verify authenticity clearly.',
    },
    {
      q: 'What pixel dimensions work best for UPSC Triple Signature?',
      a: 'UPSC accepts square or tall portrait bounds between 350 px and 500 px (width & height). The default 450 × 450 px preset sits safely in the middle.',
    },
    {
      q: 'Can I upload 1 clear signature photo instead of signing 3 times?',
      a: 'For best official compliance on exam day, signing 3 genuine times on white paper and using our "Upload 3 Separate Signs" tab is safest; the "1 Sign -> Stack 3×" tab is great for layout testing.',
    },
    {
      q: 'Are my signature images stored on SizeSnap servers?',
      a: 'No. Every canvas render, background cleanup, and JPEG compression runs 100% locally in your browser.',
    },
  ],
  relatedSlugs: [
    'signature-resizer-10kb-to-20kb',
    'photo-compliance-checker',
    'passport-photo-maker',
    'add-name-and-date-on-photo',
    'thumb-impression-resizer',
    'handwritten-declaration-resizer',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function UpscTripleSignatureMakerPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <UpscTripleSignatureTool />
    </HardwareUtilityPage>
  );
}
