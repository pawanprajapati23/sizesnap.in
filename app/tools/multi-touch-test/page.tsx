import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { MultiTouchTestTool } from '@/components/tool-ui/MultiTouchTestTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'multi-touch-test',
  breadcrumbName: 'Multi-Touch Screen Tester',
  badgeText: 'Touchscreen & Ghost-Touch Diagnostic',
  trustBadge: 'Up to 10-Finger Support',
  title: 'Multi-Touch Screen Tester – 10-Finger & Dead-Zone Grid Check',
  metaTitle: 'Multi-Touch Screen & Dead-Zone Tester Online | SizeSnap',
  metaDescription:
    'Test how many simultaneous fingers your touchscreen supports (2, 5, or 10-point multi-touch), check for ghost touches, and scan screen dead zones online free.',
  keywords: [
    'multi touch test',
    'touchscreen test online',
    'phone touch test',
    'screen dead zone test',
    'ghost touch test online',
    '10 finger touch test',
  ],
  intro:
    'Verify your smartphone, tablet, or touchscreen laptop digitizer in seconds. Place multiple fingers on the pad to check true 5-point or 10-point multi-touch gaming capability, inspect live X/Y coordinates for ghost touches, and swipe across the Dead-Zone Grid to detect unresponsive strips.',
  schemaName: 'SizeSnap Multi-Touch Screen & Dead-Zone Tester',
  schemaDescription:
    'Free browser touchscreen diagnostic tool supporting simultaneous multi-finger tracking, ghost touch checking, and full-grid dead-zone detection.',
  features: [
    {
      title: '10-Point Simultaneous Tracking',
      desc: 'Color-coded finger rings with live X/Y pixel coordinates and max simultaneous finger counter.',
    },
    {
      title: 'Dead-Zone Swipe Grid',
      desc: 'Drag your finger across every tile to verify zero unresponsive strips after screen replacement.',
    },
    {
      title: 'Fullscreen Edge-to-Edge Mode',
      desc: 'Expand to full screen to inspect corners and screen borders accurately.',
    },
  ],
  guideHeading: 'How to Inspect a New or Used Phone Touchscreen Before Buying',
  guideLeft: {
    title: 'Checking for Multi-Touch & Gaming Support',
    points: [
      'Modern gaming smartphones (BGMI/COD Mobile) should comfortably register at least 5 to 10 simultaneous fingers.',
      'Place 4 or 5 fingers down at once—if two touch rings merge or jump erratically, the replacement digitizer may be low quality.',
      'Disable 3-finger screenshot gestures temporarily in Android settings so 3+ finger touches reach the browser.',
    ],
  },
  guideRight: {
    title: 'Spotting Ghost Touches & Dead Zones',
    points: [
      'Leave the pad untouched for 15 seconds—if any colored ring appears on its own, your screen has a ghost-touch hardware fault.',
      'Switch to "Dead-Zone Grid", launch Fullscreen, and swipe across all 40 squares to achieve 100% green coverage.',
      'Also pair this test with our Dead Pixel Test to inspect display backlight and stuck pixels.',
    ],
  },
  howToName: 'How to Test Your Touchscreen Multi-Touch and Dead Zones',
  howToSteps: [
    {
      name: 'Test Multi-Finger Tracking',
      text: 'Place multiple fingers on the dark touch pad simultaneously and check the "Max Multi-Touch" counter.',
    },
    {
      name: 'Switch to Dead-Zone Grid',
      text: 'Select the "Dead-Zone Grid" tab and launch Fullscreen Test.',
    },
    {
      name: 'Swipe Across Every Tile',
      text: 'Drag smoothly across the entire screen until coverage reaches 100% with no skipped zones.',
    },
  ],
  faqs: [
    {
      q: 'Why does placing 3 fingers take a screenshot instead of registering in the test?',
      a: 'Many Xiaomi, Realme, OnePlus, and Oppo phones have a built-in "3-Finger Screenshot" gesture. Turning it off temporarily in Settings lets you test 5-finger and 10-finger multi-touch cleanly.',
    },
    {
      q: 'How do I check for screen dead zones after installing a tempered glass?',
      a: 'Switch to the "Dead-Zone Grid" tab and drag gently across the edges and corners. If specific squares refuse to turn green, the screen protector or digitizer ribbon may be causing poor sensitivity.',
    },
    {
      q: 'Can I test a touchscreen laptop or iPad with this tool?',
      a: 'Yes! It uses standard HTML5 Pointer Events, so it works smoothly across Android phones, iPhones, iPads, and Windows touchscreen laptops.',
    },
  ],
  relatedSlugs: [
    'dead-pixel-test',
    'refresh-rate-test',
    'mouse-test',
    'keyboard-test',
    'bubble-level',
    'online-ruler',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function MultiTouchTestPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <MultiTouchTestTool />
    </HardwareUtilityPage>
  );
}
