import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { CalorieTdeeCalculatorTool } from '@/components/tool-ui/CalorieTdeeCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'calorie-tdee-calculator',
  breadcrumbName: 'Calorie, TDEE & Macro Calculator',
  badgeText: 'Nutrition & Fitness',
  trustBadge: 'Mifflin-St Jeor + Water Intake',
  applicationCategory: 'HealthApplication',
  relatedHeading: 'Related Health & Fitness Tools',
  title: 'Daily Calorie, TDEE, Protein & Water Intake Calculator',
  metaTitle: 'Calorie & TDEE Calculator — Fat Loss, Protein & Water Goal',
  metaDescription:
    'Calculate your resting BMR, maintenance TDEE calories, fat loss & lean bulk targets, daily Protein/Carbs/Fats macros, and daily water intake in Litres free.',
  keywords: [
    'tdee calculator',
    'daily calorie calculator',
    'calorie deficit calculator for weight loss',
    'daily protein calculator india',
    'bmr and macro calculator',
  ],
  intro:
    'Discover exactly how many calories your body burns every day (TDEE), your resting metabolic rate (BMR), safe calorie deficit targets for fat loss, optimal daily Protein/Carbs/Fats grams, and recommended hydration in Litres.',
  schemaName: 'SizeSnap Daily Calorie, TDEE & Protein Calculator',
  schemaDescription:
    'Free online BMR, TDEE, weight loss calorie deficit, macronutrient (protein/carbs/fats), and daily water intake calculator.',
  features: [
    {
      title: 'Clinical Mifflin-St Jeor Equation',
      desc: 'Uses the gold-standard BMR formula multiplied by 5 realistic daily activity levels.',
    },
    {
      title: 'Fat Loss, Mild Cut & Lean Bulk',
      desc: 'Instantly gives safe calorie targets for steady 0.5 kg/week fat loss or clean muscle gain.',
    },
    {
      title: 'Protein, Macros & Daily Water',
      desc: 'Calculates balanced gram targets for Protein, Carbs, Healthy Fats, plus daily water intake in Litres.',
    },
  ],
  guideHeading: 'How to Use TDEE & Protein Targets for Sustainable Results',
  guideLeft: {
    title: 'Understanding BMR vs TDEE',
    points: [
      'BMR (Basal Metabolic Rate) is the energy your body burns purely at complete rest to sustain organs.',
      'TDEE (Total Daily Energy Expenditure) includes walking, workouts, and digesting food—eating at TDEE maintains weight.',
      'Eating 300–500 kcal below TDEE creates a sustainable fat loss deficit without crashing energy or metabolism.',
    ],
  },
  guideRight: {
    title: 'High-Protein Indian Diet Tips',
    points: [
      'Most Indian meals are carb-heavy; prioritize paneer, soya chunks, dals + curd, eggs, chicken breast, tofu, or whey to hit daily protein goals.',
      'Combine 7,000–10,000 daily steps (track with our Pedometer tool) with 3–4 weekly resistance workouts.',
      'Drink ~35 ml of water per kg of body weight daily to support digestion and workout recovery.',
    ],
  },
  howToName: 'How to Calculate Daily Calories & Protein Needs',
  howToSteps: [
    { name: 'Enter Gender, Age, Height & Weight', text: 'Select your sex and input accurate age, height (cm), and body weight (kg).' },
    { name: 'Choose Activity Level', text: 'Pick the option that best matches your weekly workout and daily step routine.' },
    { name: 'Review Calories, Macros & Water', text: 'Use the Fat Loss or Lean Bulk calorie targets along with daily protein and water goals.' },
  ],
  faqs: [
    {
      q: 'How big should my calorie deficit be for healthy weight loss?',
      a: 'A moderate deficit of 300 to 500 kcal below your TDEE typically produces steady fat loss of 0.3 to 0.5 kg per week while preserving lean muscle.',
    },
    {
      q: 'How much protein should I eat per day?',
      a: 'For active adults or during fat loss, aiming for 1.2g to 1.6g of protein per kg of ideal body weight (or roughly 25%–30% of daily calories) supports muscle retention and fullness.',
    },
    {
      q: 'Should I eat below my BMR?',
      a: 'Avoid extreme crash diets far below your BMR for extended periods without medical supervision, as very low calories can cause fatigue and muscle loss.',
    },
  ],
  relatedSlugs: [
    'bmi-calculator',
    'pedometer-step-counter',
    'speedometer',
    'whatsapp-direct-chat',
    'buy-vs-rent-calculator',
    'sip-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function CalorieTdeeCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <CalorieTdeeCalculatorTool />
    </HardwareUtilityPage>
  );
}
