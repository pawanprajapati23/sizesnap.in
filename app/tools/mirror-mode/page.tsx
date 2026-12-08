import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { MirrorModeTool } from '@/components/tool-ui/MirrorModeTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'mirror-mode',
  breadcrumbName: 'Online Mirror Mode',
  badgeText: 'HD Pocket Mirror (Front Camera)',
  trustBadge: '100% Private • Zero Recording',
  title: 'Online Mirror Mode – Fullscreen Front Camera Pocket Mirror',
  metaTitle: 'Online Mirror – Fullscreen Front Camera Pocket Mirror | SizeSnap',
  metaDescription:
    'Turn your phone or laptop webcam into an instant fullscreen HD mirror with warm glow light border, 3x zoom, freeze frame, and 1-click photo save. 100% private.',
  keywords: [
    'online mirror',
    'mirror mode online',
    'webcam mirror online',
    'phone mirror fullscreen',
    'makeup mirror online with light',
    'check appearance before video call',
  ],
  intro:
    'Check your hair, makeup, glasses, tie, or camera framing right before a Zoom interview or outing using your front camera or laptop webcam as a crystal-clear fullscreen mirror. Includes a warm screen glow border for dim rooms, up to 3x zoom, mirror/true-view flip, and freeze frame.',
  schemaName: 'SizeSnap Online Mirror Mode (Fullscreen Front Camera)',
  schemaDescription:
    'Free browser HD pocket mirror using your front camera or webcam with warm face-light border, 3x zoom, mirror flip toggle, freeze frame, and local photo download.',
  features: [
    {
      title: 'Built-In Glow Light Border',
      desc: 'Wraps your camera view in a soft warm border to illuminate your face in dim rooms or cars.',
    },
    {
      title: '3x Zoom & Freeze Frame',
      desc: 'Zoom in closely for eyeliner, contact lenses, or shaving—and freeze the image to inspect details.',
    },
    {
      title: '100% Local Camera Stream',
      desc: 'Your webcam video never leaves your device; closing the tab stops your camera immediately.',
    },
  ],
  guideHeading: 'How to Get the Best Mirror View on Phone & Laptop',
  guideLeft: {
    title: 'Mirrored View vs True View',
    points: [
      'Mirrored Mode behaves like a real glass bathroom mirror—moving right moves the reflection right.',
      'Switch to "True View" to see exactly how other people see your face and text on your shirt during video calls.',
      'Turn on "Glow Frame" and raise display brightness in low-light rooms for clearer facial detail.',
    ],
  },
  guideRight: {
    title: 'Quick Pre-Meeting Checklist',
    points: [
      'Click "Fullscreen" and check your background lighting and posture 2 minutes before joining Zoom or Teams.',
      'Use "Freeze" to inspect the side of your hairstyle or collar without straining your neck.',
      'Need stronger face lighting? Open our Screen Ring Light on your phone beside your laptop webcam.',
    ],
  },
  howToName: 'How to Use Your Phone or Laptop as an Online Mirror',
  howToSteps: [
    {
      name: 'Open HD Mirror',
      text: 'Click "Open HD Mirror" and allow front camera/webcam permission in your browser.',
    },
    {
      name: 'Adjust Glow Frame & Zoom',
      text: 'Toggle the warm light border, adjust zoom from 1x to 3x, or switch to Fullscreen mode.',
    },
    {
      name: 'Freeze or Save a Quick Photo',
      text: 'Tap "Freeze" to pause your reflection or "Save Photo" to download a snapshot locally.',
    },
  ],
  faqs: [
    {
      q: 'Does this online mirror record or upload my camera feed?',
      a: 'Never. The video stream stays strictly inside your browser memory using getUserMedia(). Nothing is uploaded, streamed, or stored on any server.',
    },
    {
      q: 'Can I check how my makeup or hair looks in a dark room?',
      a: 'Yes! Keep "Glow Frame" enabled and turn up your phone or laptop screen brightness—the warm light border illuminates your face softly like a vanity mirror.',
    },
    {
      q: 'What if I want to zoom into tiny text on a medicine label instead?',
      a: 'Use our Rear-Camera Magnifying Glass tool, which supports up to 8x magnification, flashlight toggle, and high-contrast reading filters.',
    },
  ],
  relatedSlugs: [
    'screen-ring-light',
    'webcam-test',
    'magnifying-glass',
    'qr-barcode-scanner',
    'dead-pixel-test',
    'mic-test',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function MirrorModePage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <MirrorModeTool />
    </HardwareUtilityPage>
  );
}
