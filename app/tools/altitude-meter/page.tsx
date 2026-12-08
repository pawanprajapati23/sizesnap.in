import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { AltitudeMeterTool } from '@/components/tool-ui/AltitudeMeterTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'altitude-meter',
  breadcrumbName: 'Live Altitude & Elevation Meter',
  badgeText: 'GPS Altimeter (Meters & Feet)',
  trustBadge: 'Live GPS Elevation',
  title: 'Live Altitude & Elevation Meter Online – GPS Height Above Sea Level',
  metaTitle: 'Live GPS Altitude & Elevation Meter (Meters/Feet) | SizeSnap',
  metaDescription:
    'Check your exact live altitude and elevation above sea level in meters and feet using phone GPS. Includes Min/Max height, air pressure estimate, and coordinates.',
  keywords: [
    'altitude meter online',
    'elevation meter online',
    'my altitude right now',
    'gps altimeter online',
    'height above sea level check',
    'check elevation in feet and meters',
  ],
  intro:
    'Find out how high you are above sea level right now using your phone’s GPS receiver. Toggle seamlessly between Meters (m) and Feet (ft), track minimum and maximum elevation during treks or road trips, view estimated barometric air pressure (hPa), and compare your height with famous Indian hill stations.',
  schemaName: 'SizeSnap Live GPS Altitude & Elevation Meter',
  schemaDescription:
    'Free browser GPS altimeter displaying live elevation above sea level in meters and feet, accuracy, min/max tracking, and estimated barometric pressure.',
  features: [
    {
      title: 'Meters & Feet Toggle',
      desc: 'Switch instantly between metric meters (m) and imperial feet (ft) with live vertical accuracy.',
    },
    {
      title: 'Min/Max Trek Tracker',
      desc: 'Records lowest and highest elevation points reached during hill climbs, hikes, or drives.',
    },
    {
      title: 'Atmospheric Pressure Est.',
      desc: 'Calculates standard ISA barometric air pressure in hPa based on your current altitude.',
    },
  ],
  guideHeading: 'Tips for Getting the Best GPS Altitude Reading Outdoors',
  guideLeft: {
    title: 'Improving GPS Vertical Accuracy',
    points: [
      'GPS altitude requires locks from at least 4 satellites simultaneously—step outdoors with a clear sky view for fastest results.',
      'Indoor concrete roofs and desktop Wi-Fi geolocation usually provide lat/lng without altitude data.',
      'Wait 10–15 seconds after starting the altimeter so your phone’s GPS chip refines its vertical error margin.',
    ],
  },
  guideRight: {
    title: 'High-Altitude Travel Safety (Ladakh / Spiti / Kedarnath)',
    points: [
      'Above 2,500 meters (8,200 ft), lower atmospheric air pressure means slightly less oxygen per breath.',
      'Ascend gradually, stay well hydrated, and rest a full day when crossing 3,000+ meters like Leh (3,500 m).',
      'Pair this altimeter with our Digital Compass and Live GPS Speedometer during mountain road trips.',
    ],
  },
  howToName: 'How to Check Your Live Elevation Above Sea Level',
  howToSteps: [
    {
      name: 'Tap Measure Live Altitude',
      text: 'Press "Measure Live Altitude" and grant location/GPS permission when prompted by your browser.',
    },
    {
      name: 'Wait for Satellite Lock',
      text: 'Hold your phone near a window or outdoors for a few seconds until live meters/feet appear.',
    },
    {
      name: 'Switch Units & Track Peaks',
      text: 'Toggle between Meters (m) and Feet (ft) and monitor Min/Max elevation and pressure.',
    },
  ],
  faqs: [
    {
      q: 'Why does my laptop say altitude is unavailable?',
      a: 'Most desktop computers and laptops lack a hardware GPS receiver and estimate location from Wi-Fi/IP, which only provides latitude and longitude. Open this page on an Android phone or iPhone for true GPS altitude.',
    },
    {
      q: 'Is my GPS location stored or shared on any server?',
      a: 'Never. Your GPS coordinates and altitude stay 100% inside your local browser session and are cleared immediately when you stop or close the page.',
    },
    {
      q: 'How accurate is smartphone GPS elevation?',
      a: 'Outdoors under clear skies, smartphone GPS altitude is typically accurate within ±5 to ±15 meters (15–50 feet).',
    },
  ],
  relatedSlugs: [
    'speedometer',
    'digital-compass',
    'pedometer-step-counter',
    'bubble-level',
    'morse-code-transmitter',
    'screen-ring-light',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function AltitudeMeterPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <AltitudeMeterTool />
    </HardwareUtilityPage>
  );
}
