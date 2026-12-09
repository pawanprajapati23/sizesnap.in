import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { RdCalculatorTool } from '@/components/tool-ui/RdCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'rd-calculator',
  breadcrumbName: 'RD Maturity Calculator',
  badgeText: 'Bank & Post Office RD',
  trustBadge: 'Quarterly Compounding + Senior Rate',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Personal Finance Calculators',
  title: 'RD Calculator India — Recurring Deposit Maturity & Interest',
  metaTitle: 'RD Calculator India — SBI, HDFC & Post Office RD Maturity',
  metaDescription:
    'Calculate SBI, HDFC, ICICI & Post Office Recurring Deposit (RD) maturity amount and quarterly compounded interest with Senior Citizen +0.50% rate free.',
  keywords: [
    'rd calculator',
    'recurring deposit calculator india',
    'post office rd calculator',
    'sbi rd calculator',
    'monthly rd interest calculator',
  ],
  intro:
    'Calculate the exact maturity value and interest earned on your monthly Recurring Deposit (RD) across Post Office, SBI, HDFC, ICICI, and Axis Bank. Includes standard Indian quarterly compounding and Senior Citizen +0.50% bonus toggle.',
  schemaName: 'SizeSnap Recurring Deposit (RD) Calculator',
  schemaDescription:
    'Free Indian Recurring Deposit maturity calculator using bank quarterly compounding for Post Office, SBI, and private banks.',
  features: [
    {
      title: 'Post Office & Bank Presets',
      desc: 'Quickly load 5-Year Post Office RD (6.7%), SBI 3-Year RD, or HDFC 5-Year RD rates in one click.',
    },
    {
      title: 'Quarterly Compounding Accuracy',
      desc: 'Compounds every monthly installment quarterly just like Indian scheduled commercial banks.',
    },
    {
      title: 'Senior Citizen +0.50% Option',
      desc: 'Toggle senior citizen status to instantly apply extra bank interest on recurring deposits.',
    },
  ],
  guideHeading: 'Recurring Deposit (RD) Rules & Smart Saving Tips in India',
  guideLeft: {
    title: 'How RD Compounding Works',
    points: [
      'Each monthly deposit earns interest compounded every quarter until the final maturity month.',
      'Minimum tenure is typically 6 months (banks) or 5 years (India Post RD), going up to 10 years.',
      'RD is ideal for building an emergency fund, wedding savings, or short-term 1–3 year goals with zero market risk.',
    ],
  },
  guideRight: {
    title: 'RD vs SIP vs PPF',
    points: [
      'Choose RD for guaranteed short-term savings (1–5 years) where capital safety matters most.',
      'Choose Equity Mutual Fund SIP for long-term 7–15+ year goals to beat inflation.',
      'Note that RD interest is taxable per your income slab, similar to Fixed Deposits.',
    ],
  },
  howToName: 'How to Calculate Recurring Deposit Maturity Online',
  howToSteps: [
    { name: 'Set Monthly RD Deposit', text: 'Enter the fixed amount you plan to save every month.' },
    { name: 'Enter Bank Rate & Senior Toggle', text: 'Set your bank’s annual RD interest rate and tick Senior Citizen if aged 60+.' },
    { name: 'Pick RD Tenure in Months', text: 'Slide from 6 months to 120 months (10 years) to view exact maturity amount.' },
  ],
  faqs: [
    {
      q: 'What is the maturity amount for ₹5,000/month Post Office RD for 5 years?',
      a: 'At 6.7% p.a. compounded quarterly, depositing ₹5,000 every month for 60 months (₹3,00,000 total deposit) grows to approximately ₹3,56,830 at maturity.',
    },
    {
      q: 'Is TDS deducted on Recurring Deposit interest?',
      a: 'Yes, banks deduct 10% TDS if combined FD + RD interest exceeds the annual statutory threshold in a financial year unless Form 15G/15H is submitted.',
    },
    {
      q: 'Can I withdraw my RD early in an emergency?',
      a: 'Yes, banks allow premature RD closure, typically applying the interest rate for the period actually held minus a 0.5%–1% premature withdrawal penalty.',
    },
  ],
  relatedSlugs: [
    'fd-calculator',
    'ppf-calculator',
    'sip-calculator',
    'swp-calculator',
    'epf-calculator',
    'gold-jewellery-price-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function RdCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <RdCalculatorTool />
    </HardwareUtilityPage>
  );
}
