import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { PpfCalculatorTool } from '@/components/tool-ui/PpfCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'ppf-calculator',
  breadcrumbName: 'PPF Calculator (15-Year)',
  badgeText: 'Govt Backed • EEE Tax-Free',
  trustBadge: '15–35 Year Extension Blocks',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Personal Finance Calculators',
  title: 'PPF Calculator India — 15-Year Public Provident Fund',
  metaTitle: 'PPF Calculator India — 15-Year Tax-Free Maturity Calculator',
  metaDescription:
    'Calculate 15-year, 20-year, or 25-year PPF maturity amount and tax-free interest at 7.1% p.a. View year-by-year PPF passbook growth schedule free.',
  keywords: [
    'ppf calculator',
    'public provident fund calculator',
    '15 year ppf calculator',
    'sbi ppf calculator',
    'post office ppf calculator',
    'ppf interest calculator 7.1',
  ],
  intro:
    'Calculate your sovereign-backed Public Provident Fund (PPF) maturity corpus and 100% tax-free interest over 15, 20, 25, 30, or 35 years. See how disciplined yearly deposits of ₹1,50,000 can build a crorepati tax-free retirement reserve.',
  schemaName: 'SizeSnap Public Provident Fund (PPF) Calculator',
  schemaDescription:
    'Free online Indian PPF calculator for 15 to 35 years showing tax-free EEE maturity amount and year-by-year closing balance passbook.',
  features: [
    {
      title: '15-Year + 5-Year Extension Blocks',
      desc: 'Simulate standard 15-year maturity or extended 20, 25, 30, and 35-year compounding periods in one click.',
    },
    {
      title: 'Year-by-Year Passbook View',
      desc: 'Track annual deposit, interest credited every March 31, and closing balance across the entire tenure.',
    },
    {
      title: 'EEE Tax-Free Sovereign Safety',
      desc: 'Plan risk-free wealth backed by the Government of India with zero tax on interest earned or maturity withdrawal.',
    },
  ],
  guideHeading: 'Essential PPF Rules & Pro Tips to Maximize Interest',
  guideLeft: {
    title: 'Key Public Provident Fund Rules (India)',
    points: [
      'Minimum deposit is ₹500 and maximum deposit is ₹1,50,000 per financial year (April 1 to March 31).',
      'Mandatory lock-in is 15 full financial years; partial withdrawals are permitted from the 7th financial year.',
      'After 15 years, you can extend your PPF account indefinitely in 5-year blocks—with or without fresh deposits.',
      'PPF enjoys EEE (Exempt-Exempt-Exempt) status: interest earned and final maturity payout are 100% tax-free in both regimes.',
    ],
  },
  guideRight: {
    title: 'The April 5th Rule (Earn Extra Free Interest)',
    points: [
      'PPF interest is calculated monthly on the lowest balance between the 5th and the last day of each month, and credited on March 31.',
      'Depositing your yearly ₹1.5 Lakh lump sum between April 1 and April 5 earns interest for all 12 months of that financial year.',
      'If you invest monthly instead, always deposit on or before the 5th of every month so you never lose that month’s interest.',
      'Over 15 years, following the April 1–5 rule can add ₹2.5+ Lakh extra tax-free interest compared to depositing in March.',
    ],
  },
  howToName: 'How to Calculate Your PPF Maturity Amount',
  howToSteps: [
    {
      name: 'Choose Yearly PPF Deposit',
      text: 'Set your annual contribution between ₹500 and ₹1,50,000 (the maximum allowed limit per financial year).',
    },
    {
      name: 'Select Lock-In or Extension Period',
      text: 'Pick 15 years for initial maturity, or select 20, 25, 30, or 35 years to model 5-year extensions.',
    },
    {
      name: 'Verify PPF Interest Rate',
      text: 'Keep the current 7.1% rate or test alternate interest rate scenarios.',
    },
    {
      name: 'Inspect Passbook Schedule',
      text: 'Review total deposits, tax-free interest gained, and expand the yearly passbook projection.',
    },
  ],
  faqs: [
    {
      q: 'How much will I get if I invest ₹1.5 Lakh per year in PPF for 15 years?',
      a: 'At 7.1% p.a. interest (deposited before April 5 each year), investing ₹1,50,000 annually for 15 years totals ₹22,50,000 in deposits and matures at approximately ₹40,68,209—earning ₹18,18,209 completely tax-free.',
    },
    {
      q: 'Can PPF make me a Crorepati?',
      a: 'Yes! If you deposit ₹1,50,000 every year at 7.1% p.a. and extend your PPF account twice (for a total of 25 years), your total deposit of ₹37.5 Lakh compounds to over ₹1.03 Crore—100% tax-free.',
    },
    {
      q: 'Is PPF maturity tax-free under the New Tax Regime?',
      a: 'Yes. While Section 80C deduction on deposits applies only under the Old Tax Regime, the annual interest earned and final maturity withdrawal from PPF remain 100% tax-free under both Old and New Tax Regimes.',
    },
    {
      q: 'What happens if I deposit after the 5th of the month?',
      a: 'PPF interest for any month is calculated on the minimum balance between the 5th and the end of that month. Any deposit made on the 6th or later starts earning interest from the next month.',
    },
    {
      q: 'Can I open a PPF account in my child’s name?',
      a: 'Yes, a parent or guardian can open a PPF account for a minor child. However, the combined annual contribution across the guardian’s own PPF and the minor’s PPF cannot exceed ₹1,50,000 per financial year.',
    },
  ],
  relatedSlugs: [
    'fd-calculator',
    'sip-calculator',
    'lumpsum-calculator',
    'salary-in-hand-calculator',
    'home-loan-emi-calculator',
    'compound-interest-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function PpfCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <PpfCalculatorTool />
    </HardwareUtilityPage>
  );
}
