import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { BmiCalculatorTool } from '@/components/tool-ui/BmiCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'bmi-calculator',
  breadcrumbName: 'BMI & Ideal Weight Calculator',
  badgeText: 'Health & Fitness',
  trustBadge: 'WHO + Indian ICMR Guidelines',
  applicationCategory: 'HealthApplication',
  relatedHeading: 'Related Health & Daily Calculators',
  title: 'BMI Calculator — Ideal Weight & Body Fat Estimator',
  metaTitle: 'BMI Calculator Online — Healthy Weight & Body Fat Check',
  metaDescription:
    'Calculate your Body Mass Index (BMI), healthy ideal weight range, and estimated body fat % in cm or feet/inches. Includes WHO & Asian/Indian BMI guidelines.',
  keywords: [
    'bmi calculator',
    'body mass index calculator india',
    'ideal weight calculator for height',
    'bmi calculator in feet and kg',
    'healthy weight range calculator',
  ],
  intro:
    'Check your Body Mass Index (BMI), healthy target weight range, and approximate body fat percentage instantly in either cm/kg or feet-inches/kg. Highlights both global WHO brackets and Asian/Indian ICMR cut-offs.',
  schemaName: 'SizeSnap BMI & Ideal Weight Calculator',
  schemaDescription:
    'Free online BMI calculator supporting cm and feet/inches with visual BMI spectrum, ideal weight range, and Indian ICMR guidance.',
  features: [
    {
      title: 'cm/kg & Feet-Inches Support',
      desc: 'Switch effortlessly between centimeters and feet-inches without manually converting height.',
    },
    {
      title: 'WHO + Asian/Indian Cut-Offs',
      desc: 'Displays standard WHO categories plus alerts for the stricter Indian ICMR 23.0 overweight guideline.',
    },
    {
      title: 'Ideal Weight & Body Fat %',
      desc: 'Shows your exact healthy weight bracket in kilograms and estimates adult body fat percentage.',
    },
  ],
  guideHeading: 'Understanding BMI Categories & Healthy Weight Standards',
  guideLeft: {
    title: 'WHO vs Indian ICMR BMI Ranges',
    points: [
      'Underweight: BMI below 18.5 kg/m².',
      'Normal Weight: 18.5 – 24.9 (Global WHO) | 18.5 – 22.9 (Indian ICMR consensus).',
      'Overweight: 25.0 – 29.9 (WHO) | 23.0 – 24.9 (Indian consensus).',
      'Obese: BMI 30.0 and above (WHO) | 25.0 and above (Indian consensus).',
    ],
  },
  guideRight: {
    title: 'Limitations of BMI to Keep in Mind',
    points: [
      'BMI does not differentiate lean muscle mass from body fat—muscular athletes often show higher BMI while staying healthy.',
      'Pair BMI with Waist Circumference and Daily Calorie/TDEE tracking for a complete picture.',
      'For children and teens under 18, doctors use age-and-sex-specific BMI percentile charts.',
    ],
  },
  howToName: 'How to Calculate Your BMI Online',
  howToSteps: [
    { name: 'Select Gender & Units', text: 'Choose Male or Female and pick cm/kg or ft & in/kg.' },
    { name: 'Enter Age, Height & Weight', text: 'Input your current measurements accurately.' },
    { name: 'Read Your BMI & Ideal Range', text: 'View your BMI score, color-coded category, and healthy weight range immediately.' },
  ],
  faqs: [
    {
      q: 'What is the formula for BMI?',
      a: 'BMI = Weight (in kilograms) ÷ [Height (in meters)]². For example, 68 kg ÷ (1.72 × 1.72) = 23.0.',
    },
    {
      q: 'Why is the Indian BMI cut-off lower than the global WHO cut-off?',
      a: 'South Asian populations tend to carry higher visceral abdominal fat at lower body weights, so ICMR recommends keeping BMI below 23.0 to minimize diabetes and heart risks.',
    },
    {
      q: 'How can I reach my healthy weight range safely?',
      a: 'Aim for a sustainable 300–500 kcal daily deficit using our Daily Calorie & TDEE Calculator, paired with adequate protein and regular walking or strength training.',
    },
  ],
  relatedSlugs: [
    'calorie-tdee-calculator',
    'pedometer-step-counter',
    'speedometer',
    'exam-age-eligibility-calculator',
    'whatsapp-direct-chat',
    'buy-vs-rent-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function BmiCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <BmiCalculatorTool />
    </HardwareUtilityPage>
  );
}
