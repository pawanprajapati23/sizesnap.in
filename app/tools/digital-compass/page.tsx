import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { DigitalCompassTool } from '@/components/tool-ui/DigitalCompassTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'digital-compass',
  breadcrumbName: 'Digital Compass',
  badgeText: 'Magnetometer & Vastu Direction Finder',
  trustBadge: 'Live 360° Bearing',
  title: 'Online Digital Compass – Live North, East & Vastu Direction Finder',
  metaTitle: 'Online Digital Compass & Vastu Direction Finder | SizeSnap',
  metaDescription:
    'Find North, South, East, West, exact 360° degrees, and Indian Vastu directions (Ishan, Agneya, Nairitya, Vayavya) live in your mobile browser with GPS coordinates.',
  keywords: [
    'online compass',
    'digital compass online',
    'direction finder online',
    'vastu compass online',
    'find north direction online',
    'phone compass browser',
  ],
  intro:
    'Use your smartphone’s magnetometer to find exact 360° magnetic bearings, cardinal directions (N, NE, E, SE, S, SW, W, NW), Indian Vastu Kon directions, and optional GPS coordinates directly in your browser without installing any compass app.',
  schemaName: 'SizeSnap Online Digital Compass & Vastu Direction Finder',
  schemaDescription:
    'Free mobile browser compass showing live 360° bearing, cardinal points, Vastu directions, magnetic declination adjustment, and GPS coordinates.',
  features: [
    {
      title: 'Live 360° Rotating Dial',
      desc: 'Smooth compass rose with 5° tick marks, crimson North needle, and instant heading readout.',
    },
    {
      title: 'Built-In Vastu Directions',
      desc: 'Automatically maps every bearing to Ishan, Agneya, Nairitya, and Vayavya Kon for home planning.',
    },
    {
      title: 'True North Offset & GPS',
      desc: 'Adjust magnetic declination and optionally display exact latitude and longitude.',
    },
  ],
  guideHeading: 'How to Calibrate Your Phone Compass for Maximum Accuracy',
  guideLeft: {
    title: 'Figure-8 Magnetometer Calibration',
    points: [
      'Hold your phone flat parallel to the ground like a traditional pocket compass.',
      'If the needle drifts, move your phone slowly in a figure-8 pattern in the air 2–3 times.',
      'Step away from magnets, speakers, metal tables, and magnetic wallet cases which interfere with compass sensors.',
    ],
  },
  guideRight: {
    title: 'Understanding Vastu Shastra Directions',
    points: [
      'North-East (Ishan Kon): Ideal for Puja room, entrance, and clean open space.',
      'South-East (Agneya Kon): Traditionally associated with fire element and kitchen placement.',
      'South-West (Nairitya Kon): Preferred for stability and master bedroom orientation.',
    ],
  },
  howToName: 'How to Find Directions Using the Online Digital Compass',
  howToSteps: [
    {
      name: 'Tap Start Live Compass',
      text: 'Press "Start Live Compass" and allow orientation sensor permission if prompted.',
    },
    {
      name: 'Hold Device Flat',
      text: 'Keep your phone flat and rotate your body until the red N pointer aligns with the top arrow.',
    },
    {
      name: 'Read Bearing & Vastu Kon',
      text: 'View exact degrees (0°–359°), direction name, and Vastu zone instantly.',
    },
  ],
  faqs: [
    {
      q: 'Does this online compass work on both iPhone and Android?',
      a: 'Yes! On iPhone Safari it reads native webkitCompassHeading after tapping Start, and on Android Chrome it reads deviceorientationabsolute magnetometer data.',
    },
    {
      q: 'Why is my compass showing slightly different degrees indoors?',
      a: 'Steel reinforcement bars, laptops, magnetic phone covers, and speakers distort magnetic fields indoors. Remove magnetic cases and test near an open window or outdoors.',
    },
    {
      q: 'Does the compass need GPS or internet to find North?',
      a: 'Finding North uses your phone’s built-in magnetic sensor—GPS is completely optional and only used if you tap "Show GPS Coordinates".',
    },
  ],
  relatedSlugs: [
    'altitude-meter',
    'bubble-level',
    'speedometer',
    'pedometer-step-counter',
    'online-ruler',
    'screen-ring-light',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function DigitalCompassPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <DigitalCompassTool />
    </HardwareUtilityPage>
  );
}
