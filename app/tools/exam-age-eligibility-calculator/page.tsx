import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { ExamAgeEligibilityTool } from '@/components/tool-ui/ExamAgeEligibilityTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'exam-age-eligibility-calculator',
  breadcrumbName: 'Govt Exam Age Eligibility Calculator',
  badgeText: 'SSC • UPSC • Agniveer • RRB',
  trustBadge: 'OBC / SC / ST / PwBD Relaxation',
  applicationCategory: 'EducationalApplication',
  relatedHeading: 'Related Government Exam Tools',
  title: '2026 Govt Exam Age Eligibility Calculator (SSC, UPSC, Agniveer)',
  metaTitle: 'Govt Exam Age Eligibility Calculator 2026 — SSC, UPSC, RRB',
  metaDescription:
    'Check your exact age on notification cut-off date and instant eligibility for SSC CGL, CHSL, GD, UPSC IAS, Agniveer, IBPS PO & RRB NTPC with category relaxation.',
  keywords: [
    'exam age eligibility calculator',
    'ssc age limit calculator 2026',
    'upsc age eligibility checker',
    'agniveer age limit calculator',
    'govt job age calculator with obc sc st relaxation',
  ],
  intro:
    'Instantly calculate your exact age in Years, Months, and Days on any exam cut-off date and check eligibility across 8 major Indian Government Exams—including SSC CGL, CHSL, GD, UPSC CSE, Agniveer, IBPS PO, RRB NTPC, and NDA.',
  schemaName: 'SizeSnap 2026 Govt Exam Age Eligibility Calculator',
  schemaDescription:
    'Free online Indian government exam age calculator with automatic OBC (+3 yrs), SC/ST (+5 yrs), and PwBD (+10 yrs) upper age relaxation check.',
  features: [
    {
      title: '8 Major Indian Exams Checked at Once',
      desc: 'Stop checking PDF notifications manually—view Eligible, Underage, or Overage badges across SSC, UPSC, Bank, Railway, and Defence.',
    },
    {
      title: 'Category Relaxation Built-In',
      desc: 'Automatically applies +3 yrs for OBC-NCL, +5 yrs for SC/ST, and +10 yrs for PwBD where applicable.',
    },
    {
      title: 'Custom Notification Cut-Off Date',
      desc: 'Set any cut-off date (like 01 Aug 2026 or 01 Jan 2026) directly from your recruitment advertisement.',
    },
  ],
  guideHeading: 'How Government Exam Age Cut-Off Dates Work in India',
  guideLeft: {
    title: 'Common Cut-Off Dates by Exam Body',
    points: [
      'UPSC Civil Services (IAS/IPS): Typically reckons age as on August 1 of the examination year.',
      'SSC CGL / CHSL: Uses either January 1 or August 1 depending on the recruitment cycle notification.',
      'Agniveer & NDA: Strictly follows date-of-birth brackets with zero caste-based upper age relaxation.',
    ],
  },
  guideRight: {
    title: 'Standard Central Govt Age Relaxation Rules',
    points: [
      'OBC (Non-Creamy Layer): +3 Years upper age relaxation on eligible civil posts.',
      'SC / ST Candidates: +5 Years upper age relaxation across Central & State civil services.',
      'PwBD Candidates: +10 Years (Gen), +13 Years (OBC), +15 Years (SC/ST) subject to post suitability.',
    ],
  },
  howToName: 'How to Check Your 2026 Govt Exam Age Eligibility',
  howToSteps: [
    { name: 'Enter Date of Birth', text: 'Select your exact Date of Birth as printed on your Class 10th marksheet.' },
    { name: 'Set Cut-Off Date', text: 'Enter the reckoning date mentioned in the official recruitment notification (default 01 Aug 2026).' },
    { name: 'Choose Category', text: 'Pick General/EWS, OBC-NCL, SC/ST, or PwBD to apply upper age relaxation.' },
    { name: 'Review Scorecard', text: 'Check your exact age and see which major 2026 Indian government exams you qualify for.' },
  ],
  faqs: [
    {
      q: 'What is the age limit for SSC CGL 2026?',
      a: 'Most SSC CGL posts allow 18 to 30 years for General/EWS candidates (some posts are 18–27 or up to 32 years), with +3 years for OBC and +5 years for SC/ST.',
    },
    {
      q: 'Does Agniveer offer OBC or SC/ST age relaxation?',
      a: 'No. Indian Army, Navy, and Airforce Agniveer schemes follow a strict 17.5 to 21 years age window with no category-based relaxation.',
    },
    {
      q: 'Which Date of Birth proof is accepted by SSC and UPSC?',
      a: 'Only the Date of Birth recorded in your Matriculation / Class 10th Secondary Examination certificate is accepted as final proof.',
    },
  ],
  relatedSlugs: [
    'typing-speed-test',
    'kruti-dev-to-unicode',
    'passport-photo-maker',
    'compress-image-to-20kb',
    'percentage-calculator',
    'attendance-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function ExamAgeEligibilityPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <ExamAgeEligibilityTool />
    </HardwareUtilityPage>
  );
}
