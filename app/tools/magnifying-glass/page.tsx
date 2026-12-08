import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { MagnifyingGlassTool } from '@/components/tool-ui/MagnifyingGlassTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'magnifying-glass',
  breadcrumbName: 'Magnifying Glass (8x Zoom)',
  badgeText: 'Rear Camera Magnifier + Torch',
  trustBadge: 'Up to 8x Zoom + Reading Filters',
  title: 'Online Magnifying Glass – 8x Camera Zoom, Flashlight & Freeze Frame',
  metaTitle: 'Online Magnifying Glass – 8x Camera Zoom & Torch | SizeSnap',
  metaDescription:
    'Read tiny medicine labels, serial numbers, and fine print easily with our browser camera magnifying glass (up to 8x zoom), flashlight toggle, freeze frame & contrast filters.',
  keywords: [
    'magnifying glass online',
    'online magnifier camera',
    'camera zoom magnifying glass',
    'read small text phone browser',
    'magnifying glass with flashlight online',
    'fine print reader online',
  ],
  intro:
    'Turn your smartphone camera into a crystal-clear digital magnifying glass up to 8x zoom—with zero app download. Read tiny medicine dosages, expiry dates, Wi-Fi router serial numbers, nutrition labels, and circuit boards with built-in flashlight control, Freeze Frame, and High-Contrast / Inverted night reading filters.',
  schemaName: 'SizeSnap Online Camera Magnifying Glass (8x Zoom)',
  schemaDescription:
    'Free browser digital magnifying glass supporting up to 8x hardware/digital rear-camera zoom, flashlight toggle, freeze frame, snapshot download, and high-contrast reading modes.',
  features: [
    {
      title: 'Up to 8x Smooth Zoom',
      desc: 'Uses native camera optical/hardware zoom when supported plus crisp digital magnification up to 8x.',
    },
    {
      title: 'Flashlight & Freeze Frame',
      desc: 'Illuminate dark labels with your phone torch and freeze shaky close-up text for comfortable reading.',
    },
    {
      title: '4 Vision Reading Filters',
      desc: 'Switch between Normal, High Contrast, Sharp B&W, and Inverted Night mode to make faint print pop.',
    },
  ],
  guideHeading: 'How to Read Ultra-Tiny Print Clearly Using Your Phone Camera',
  guideLeft: {
    title: 'Best Focus Distance & Lighting',
    points: [
      'Hold your phone 10–15 cm away from the text first so autofocus locks sharply, then slide zoom up to 3x–5x.',
      'In dim lighting (like restaurant menus or behind routers), tap "Flashlight" on supported Android Chrome browsers.',
      'Tap "Freeze Frame" once the tiny text is sharp so you can lower your hand and read comfortably without camera shake.',
    ],
  },
  guideRight: {
    title: 'Choosing the Right Reading Filter',
    points: [
      'High Contrast: Ideal for light-gray ingredients printed on shiny medicine foil or plastic wrappers.',
      'Sharp B&W: Cuts color distractions on receipts, bills, and printed manuals.',
      'Inverted Night: Turns white paper black with bright letters—super gentle on eyes in dark rooms.',
    ],
  },
  howToName: 'How to Magnify Small Text with Your Phone Camera Online',
  howToSteps: [
    {
      name: 'Open Magnifying Glass',
      text: 'Tap "Start Magnifying Glass" and allow rear camera access in your browser.',
    },
    {
      name: 'Slide Zoom & Toggle Torch',
      text: 'Select 2x, 3x, 5x, or up to 8x magnification and switch on Flashlight or High Contrast filter if needed.',
    },
    {
      name: 'Freeze or Save Magnified Shot',
      text: 'Tap "Freeze Frame" to hold the zoomed image still or click "Save Shot" to keep a PNG copy.',
    },
  ],
  faqs: [
    {
      q: 'Why does the Flashlight button only appear on some phones?',
      a: 'Browser torch control depends on the MediaTrackCapabilities API, which is supported natively in Chrome/Edge on most Android phones. iOS Safari currently restricts direct web access to the rear LED torch.',
    },
    {
      q: 'Does the camera magnifying glass send photos to any server?',
      a: 'No! All camera zooming, filtering, freezing, and PNG saving happen 100% locally on your device.',
    },
    {
      q: 'Can I use this to scan a document or remove shadows from a page?',
      a: 'For full-page document scanning and PDF creation, try our Document Scanner and Remove Shadow from Document tools.',
    },
  ],
  relatedSlugs: [
    'mirror-mode',
    'document-scanner',
    'qr-barcode-scanner',
    'online-ruler',
    'screen-ring-light',
    'webcam-test',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function MagnifyingGlassPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <MagnifyingGlassTool />
    </HardwareUtilityPage>
  );
}
