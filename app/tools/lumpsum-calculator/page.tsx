import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { LumpsumCalculatorTool } from '@/components/tool-ui/LumpsumCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'lumpsum-calculator',
  breadcrumbName: 'Lumpsum & CAGR Calculator',
  badgeText: 'Mutual Fund & Stocks',
  trustBadge: '2-in-1 Future Value + CAGR',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Personal Finance Calculators',
  title: 'Mutual Fund Lumpsum & CAGR Calculator Online',
  metaTitle: 'Lumpsum Calculator & CAGR Calculator — Mutual Fund Returns',
  metaDescription:
    'Calculate one-time mutual fund lumpsum future value, wealth multiplier, and exact annualized CAGR percentage for stocks, ETFs, and mutual funds free.',
  keywords: [
    'lumpsum calculator',
    'mutual fund lumpsum calculator',
    'cagr calculator',
    'compound annual growth rate calculator',
    'one time investment calculator india',
    'stock return cagr calculator',
  ],
  intro:
    'Calculate the projected future value of a one-time lumpsum investment in mutual funds, index ETFs, or stocks—or switch tabs to measure the exact Compound Annual Growth Rate (CAGR %) of your existing portfolio.',
  schemaName: 'SizeSnap Lumpsum & CAGR Calculator',
  schemaDescription:
    'Free 2-in-1 online Mutual Fund Lumpsum Future Value and CAGR (Compound Annual Growth Rate) calculator with Indian Rupee formatting.',
  features: [
    {
      title: '2-in-1 Lumpsum & CAGR Modes',
      desc: 'Project future wealth for a one-time deposit OR calculate true annualized CAGR from past portfolio values.',
    },
    {
      title: 'Wealth Multiple Indicator',
      desc: 'Instantly see how many times (e.g., 5.47x) your money multiplies over 5, 10, 15, or 20+ years.',
    },
    {
      title: 'Compare Against FD & SIP',
      desc: 'Evaluate whether deploying a bonus via lumpsum outperforms fixed deposits or staggered monthly SIPs.',
    },
  ],
  guideHeading: 'Lumpsum Investing vs CAGR: Key Formulas & Investor Tips',
  guideLeft: {
    title: 'When Should You Invest a Lumpsum?',
    points: [
      'Lumpsum investing is ideal when you receive an annual bonus, maturity proceeds, or inheritance with a 7+ year horizon.',
      'Formula: Future Value = P × (1 + r)^t, where P is one-time investment, r is expected annual return, and t is years.',
      'Rule of 72 Shortcut: Divide 72 by your return rate to estimate doubling time (at 12% CAGR, money doubles every ~6 years).',
      'If equity markets feel overheated, park your lumpsum in a Liquid Fund and use an STP (Systematic Transfer Plan) over 6–12 months.',
    ],
  },
  guideRight: {
    title: 'Why CAGR Matters More Than Absolute Return',
    points: [
      'Absolute return ignores time: a 100% gain in 3 years (26% CAGR) is far stronger than a 100% gain in 10 years (7.18% CAGR).',
      'Formula: CAGR = (Final Value ÷ Initial Value)^(1 ÷ Years) − 1.',
      'Use CAGR to fairly compare Mutual Funds, Nifty 50 Index, Gold, Real Estate, and Bank Fixed Deposits on an apples-to-apples annual basis.',
      'Note: For multiple irregular cash flows (like SIPs), use XIRR instead of simple CAGR.',
    ],
  },
  howToName: 'How to Calculate Lumpsum Returns or CAGR Online',
  howToSteps: [
    {
      name: 'Select Lumpsum or CAGR Mode',
      text: 'Choose Lumpsum Future Value to project wealth, or click CAGR Calculator to measure annualized growth rate.',
    },
    {
      name: 'Enter Investment Values & Years',
      text: 'Input your one-time amount, expected return %, and tenure (or Initial Value, Final Value, and Holding Period for CAGR).',
    },
    {
      name: 'Review Total Value & Wealth Multiple',
      text: 'Check exact future corpus, total profit, wealth multiplier, or annualized CAGR percentage immediately.',
    },
  ],
  faqs: [
    {
      q: 'What is the difference between Lumpsum and SIP?',
      a: 'In a Lumpsum investment, you invest a single large amount upfront and the entire capital compounds from Day 1. In a SIP, you invest smaller fixed amounts every month, which averages out market highs and lows.',
    },
    {
      q: 'How much does ₹5 Lakh lumpsum grow to in 15 years at 12%?',
      a: 'At 12% annual compounding, a one-time investment of ₹5,00,000 grows to approximately ₹27,36,783 (a 5.47x wealth multiple) over 15 years.',
    },
    {
      q: 'What is considered a good CAGR in India?',
      a: 'Over 10+ year periods, 6.5%–7.5% is typical for FDs/PPF, 9%–11% for gold/hybrid funds, and 12%–14% is considered strong long-term CAGR for diversified Indian equity mutual funds.',
    },
    {
      q: 'Can CAGR be negative?',
      a: 'Yes. If your final portfolio value is lower than your initial invested amount, the CAGR will be negative, indicating the average annual rate of capital decline.',
    },
    {
      q: 'Does CAGR work for monthly SIP investments?',
      a: 'No—CAGR assumes a single upfront investment. For recurring monthly SIPs where every installment stays invested for a different duration, use XIRR or our SIP Calculator.',
    },
  ],
  relatedSlugs: [
    'sip-calculator',
    'fd-calculator',
    'ppf-calculator',
    'home-loan-emi-calculator',
    'salary-in-hand-calculator',
    'compound-interest-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function LumpsumCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <LumpsumCalculatorTool />
    </HardwareUtilityPage>
  );
}
