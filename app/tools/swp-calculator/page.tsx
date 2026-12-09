import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { SwpCalculatorTool } from '@/components/tool-ui/SwpCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'swp-calculator',
  breadcrumbName: 'SWP Monthly Income Calculator',
  badgeText: 'Retirement & Passive Income',
  trustBadge: 'Corpus Sustainability Check',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Personal Finance Calculators',
  title: 'SWP Calculator India — Systematic Withdrawal Plan Income',
  metaTitle: 'SWP Calculator India — Mutual Fund Monthly Income Planner',
  metaDescription:
    'Calculate monthly passive income and remaining balance from a Mutual Fund SWP (Systematic Withdrawal Plan). Check if your retirement corpus lasts 20+ years.',
  keywords: [
    'swp calculator',
    'systematic withdrawal plan calculator india',
    'mutual fund monthly income calculator',
    'retirement swp calculator',
    '50 lakh swp monthly income',
  ],
  intro:
    'Plan a steady monthly pension from your mutual fund investments using our free SWP (Systematic Withdrawal Plan) Calculator. Instantly check total monthly income withdrawn, final remaining corpus, and safe withdrawal rate sustainability.',
  schemaName: 'SizeSnap SWP Monthly Income Calculator',
  schemaDescription:
    'Free online Indian Mutual Fund Systematic Withdrawal Plan (SWP) calculator showing monthly income, total withdrawal, and corpus sustainability.',
  features: [
    {
      title: 'Safe Withdrawal Rate Check',
      desc: 'Alerts you immediately if your monthly withdrawal depletes your retirement corpus earlier than planned.',
    },
    {
      title: 'Preset Retirement Plans',
      desc: 'Test ₹25 Lakh, ₹50 Lakh, and ₹1 Crore SWP scenarios in one click.',
    },
    {
      title: 'Tax-Efficient vs FD Comparison',
      desc: 'Understand why SWP withdrawals incur far lower tax than Fixed Deposit interest for retirees.',
    },
  ],
  guideHeading: 'How Mutual Fund SWP Generates Tax-Smart Monthly Income',
  guideLeft: {
    title: 'The 6% Safe Withdrawal Rule (India)',
    points: [
      'If your hybrid/balanced mutual fund averages 9%–10% annual returns, withdrawing 6%–7% per year lets your principal stay intact or even grow.',
      'Example: ₹50 Lakh corpus at 9.5% return with ₹35,000/month SWP pays ₹84 Lakh over 20 years while still leaving significant capital.',
      'Always keep 1–2 years of withdrawals in a Liquid Fund to avoid selling equity units during market crashes.',
    ],
  },
  guideRight: {
    title: 'Why SWP Beats Bank FD for Monthly Income',
    points: [
      'In a Bank FD, 100% of your interest payout is taxed at your income slab rate (up to 30%).',
      'In an SWP, each withdrawal is a mix of your original principal (tax-free) + capital gains (only gains are taxed).',
      'Equity-oriented hybrid funds enjoy ₹1.25 Lakh annual LTCG tax-free exemption after 1 year.',
    ],
  },
  howToName: 'How to Calculate Mutual Fund SWP Monthly Income',
  howToSteps: [
    { name: 'Enter Total Corpus', text: 'Input your lump sum mutual fund investment amount (e.g., ₹50,00,000).' },
    { name: 'Set Monthly SWP Withdrawal', text: 'Choose how much monthly income you want credited to your bank account.' },
    { name: 'Adjust Expected Return & Duration', text: 'Enter expected annual return (e.g., 9%–10% for balanced advantage funds) and years.' },
    { name: 'Check Sustainability', text: 'Verify total withdrawn income and confirm whether your balance lasts the entire horizon.' },
  ],
  faqs: [
    {
      q: 'How much monthly income can ₹50 Lakh give in SWP?',
      a: 'At a conservative 6%–7% annual withdrawal rate, ₹50 Lakh comfortably generates ₹25,000 to ₹30,000 per month while letting your capital beat inflation over 15–20 years.',
    },
    {
      q: 'Is SWP guaranteed like a Fixed Deposit?',
      a: 'No. Mutual fund SWP returns are market-linked. Using Balanced Advantage or Conservative Hybrid funds reduces volatility compared to pure small-cap funds.',
    },
    {
      q: 'Can I change or stop my monthly SWP amount later?',
      a: 'Yes, SWPs are completely flexible—you can increase, pause, or stop your monthly withdrawal anytime online.',
    },
  ],
  relatedSlugs: [
    'sip-calculator',
    'lumpsum-calculator',
    'fd-calculator',
    'ppf-calculator',
    'epf-calculator',
    'gratuity-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function SwpCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <SwpCalculatorTool />
    </HardwareUtilityPage>
  );
}
