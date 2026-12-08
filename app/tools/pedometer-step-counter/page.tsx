import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { PedometerTool } from '@/components/tool-ui/PedometerTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'pedometer-step-counter',
  breadcrumbName: 'Pedometer / Step Counter',
  badgeText: 'Sensor-Based Walking Tracker',
  trustBadge: 'Steps • Distance • Calories',
  title: 'Online Pedometer & Step Counter – Live Walking Tracker in Browser',
  metaTitle: 'Online Pedometer & Step Counter (No App Needed) | SizeSnap',
  metaDescription:
    'Count your walking steps, distance in km, and calories burned live using your phone motion sensor. Set a daily step goal with local progress saving—100% private.',
  keywords: [
    'online pedometer',
    'step counter online',
    'walking step tracker browser',
    'count steps without app',
    'calories and step counter',
    'daily steps calculator',
  ],
  intro:
    'Track your daily morning walks, evening strolls, and indoor step goals right from your smartphone browser without downloading bloated fitness apps. Uses your phone’s accelerometer to detect walking cadence and calculates distance (km), calories burned (kcal), and daily goal completion locally.',
  schemaName: 'SizeSnap Online Pedometer & Step Counter',
  schemaDescription:
    'Free sensor-based browser pedometer that counts walking steps using DeviceMotion accelerometer peaks and calculates distance and calories.',
  features: [
    {
      title: 'Accelerometer Step Detection',
      desc: 'Detects natural walking stride peaks with adjustable sensitivity threshold and anti-shake debounce.',
    },
    {
      title: 'Distance & Calorie Tracker',
      desc: 'Converts steps into kilometers (km), estimated walk time, and kcal using your custom stride length.',
    },
    {
      title: 'Local Daily Goal Ring',
      desc: 'Saves today’s step count locally in your browser storage—no account or fitness tracking servers.',
    },
  ],
  guideHeading: 'How to Get Accurate Step Counts from a Browser Pedometer',
  guideLeft: {
    title: 'Best Phone Placement While Walking',
    points: [
      'Hold your phone naturally in your hand or keep it upright in a front trouser pocket while walking.',
      'Keep the browser screen awake during your walk, since mobile browsers pause web motion sensors when the screen locks.',
      'Fine-tune the "Sensor Threshold" slider lower (1.3–1.6) for gentle indoor walks or higher (2.0–2.4) for brisk jogging.',
    ],
  },
  guideRight: {
    title: 'Healthy Daily Step Benchmarks',
    points: [
      '5,000 steps (~3.7 km): Great baseline for desk workers and students.',
      '7,500–8,000 steps (~5.6 km): Strongly linked with improved cardiovascular fitness and energy.',
      '10,000 steps (~7.4 km): Classic active lifestyle milestone burning roughly 400+ kcal.',
    ],
  },
  howToName: 'How to Count Walking Steps Online',
  howToSteps: [
    {
      name: 'Set Your Daily Goal & Stride',
      text: 'Adjust your daily step target (e.g., 6,000 steps) and average stride length in cm.',
    },
    {
      name: 'Tap Start Walking Tracker',
      text: 'Press "Start Walking Tracker" and allow motion sensor access if prompted on iOS.',
    },
    {
      name: 'Walk & Watch Progress',
      text: 'Track live steps, distance in km, and calories burned directly inside the circular goal ring.',
    },
  ],
  faqs: [
    {
      q: 'Does this online step counter continue counting when my phone screen is locked?',
      a: 'Mobile browsers suspend webpage JavaScript sensors when the screen turns off to save battery. Keep the page open on screen (dimmed brightness is fine) while tracking your walk.',
    },
    {
      q: 'How is stride length used to calculate walking distance?',
      a: 'Distance equals Steps × Stride Length. An average adult stride is around 70–76 cm (roughly 0.415 × your height in cm). You can adjust your exact stride slider for accurate km readings.',
    },
    {
      q: 'Are my step counts saved if I refresh the page?',
      a: 'Yes! Today’s step total is saved locally in your browser storage and resets automatically on a new calendar day.',
    },
  ],
  relatedSlugs: [
    'speedometer',
    'altitude-meter',
    'digital-compass',
    'battery-health-estimator',
    'metronome',
    'sound-level-meter',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function PedometerStepCounterPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <PedometerTool />
    </HardwareUtilityPage>
  );
}
