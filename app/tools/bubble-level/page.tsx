import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { BubbleLevelTool } from '@/components/tool-ui/BubbleLevelTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'bubble-level',
  breadcrumbName: 'Bubble / Spirit Level',
  badgeText: 'Surface Leveler & Inclinometer',
  trustBadge: 'Live Gyro Sensor',
  title: 'Online Bubble / Spirit Level – Phone Surface Leveler (0.0°)',
  metaTitle: 'Online Bubble & Spirit Level – Surface Leveler | SizeSnap',
  metaDescription:
    'Turn your smartphone into an accurate bubble spirit level and inclinometer. Check horizontal, vertical, and 2D surface tilt angles with 1-tap zero calibration.',
  keywords: [
    'bubble level online',
    'spirit level online',
    'phone level tool',
    'surface leveler online',
    'digital inclinometer online',
    'check surface balance online',
  ],
  intro:
    'Level wall frames, TV mounts, shelves, tables, washing machines, and tripods accurately using your phone’s built-in gyroscope and accelerometer. Includes both a horizontal spirit vial and 2D bullseye level with zero-point calibration and angle lock.',
  schemaName: 'SizeSnap Online Bubble & Spirit Level',
  schemaDescription:
    'Free browser-based digital bubble spirit level and 2D surface inclinometer using smartphone orientation sensors.',
  features: [
    {
      title: '2D Bullseye + Spirit Vial',
      desc: 'Simultaneously measures X-axis (left-right) and Y-axis (front-back) tilt in 0.1° increments.',
    },
    {
      title: '1-Tap Zero Calibration',
      desc: 'Compensate for camera bumps or protective phone cases by calibrating against a flat reference.',
    },
    {
      title: 'Angle Hold & Lock',
      desc: 'Freeze the current tilt reading when measuring tight overhead shelves or hard-to-see corners.',
    },
  ],
  guideHeading: 'How to Get Accurate Surface Measurements with a Phone Bubble Level',
  guideLeft: {
    title: 'Calibrating Around Phone Camera Bumps',
    points: [
      'Modern smartphones often have raised rear camera lenses that tilt the phone slightly when laid flat.',
      'Place the phone on a known flat countertop or table, tap "Set Zero (Calibrate)", and your offset is removed automatically.',
      'For wall frames or shelves, resting the flat long edge of the phone directly on top works even better.',
    ],
  },
  guideRight: {
    title: 'Everyday Uses Around Home & Office',
    points: [
      'Align picture frames, LED TV brackets, bookshelves, and AC indoor units cleanly.',
      'Level washing machines and refrigerators to reduce noise and vibration.',
      'Check camera tripods, monitors, and study desks for ergonomic balance.',
    ],
  },
  howToName: 'How to Use the Online Bubble Level',
  howToSteps: [
    {
      name: 'Enable Phone Tilt Sensor',
      text: 'Tap "Enable Phone Tilt Sensor" and grant motion sensor permission if prompted on iOS.',
    },
    {
      name: 'Place Phone on Surface',
      text: 'Lay your phone flat on a table or rest its edge along a shelf or frame.',
    },
    {
      name: 'Center the Air Bubble',
      text: 'Adjust the surface until both X and Y readings hit 0.0° and the badge turns green.',
    },
  ],
  faqs: [
    {
      q: 'Why do I need to tap "Enable Phone Tilt Sensor" on iPhone?',
      a: 'Apple Safari requires an explicit user tap before sharing gyroscope/orientation readings with a webpage for privacy protection.',
    },
    {
      q: 'Does this online spirit level work without downloading an app?',
      a: 'Yes! It runs directly in Chrome, Safari, and Edge using your phone’s native orientation sensors with zero app install.',
    },
    {
      q: 'How accurate is a smartphone bubble level?',
      a: 'Most modern smartphones measure tilt within ±0.2° to ±0.5°, which is more than accurate enough for hanging frames, shelves, furniture, and appliances.',
    },
    {
      q: 'Can I use this bubble level on a laptop?',
      a: 'Most desktop laptops do not contain a gyroscope sensor, so we include interactive X/Y simulation sliders on desktop—open the link on your mobile phone for real tilt readings.',
    },
  ],
  relatedSlugs: [
    'online-ruler',
    'digital-compass',
    'altitude-meter',
    'multi-touch-test',
    'screen-ring-light',
    'magnifying-glass',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function BubbleLevelPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <BubbleLevelTool />
    </HardwareUtilityPage>
  );
}
