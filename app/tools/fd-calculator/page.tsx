import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { FdCalculatorTool } from '@/components/tool-ui/FdCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'fd-calculator',
  breadcrumbName: 'Fixed Deposit (FD) Calculator',
  badgeText: 'Bank & Post Office FD',
  trustBadge: 'Quarterly Compounding + Senior Rate',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Personal Finance Calculators',
  title: 'Fixed Deposit (FD) Calculator — Maturity & Interest',
  metaTitle: 'FD Calculator India — Fixed Deposit Maturity & Interest',
  metaDescription:
    'Calculate Indian Bank & Post Office Fixed Deposit (FD) maturity amount, quarterly compounding interest, effective yield, and Senior Citizen +0.50% returns.',
  keywords: [
    'fd calculator',
    'fixed deposit calculator india',
    'sbi fd calculator',
    'hdfc fd interest calculator',
    'senior citizen fd calculator',
    'fd maturity calculator quarterly compounding',
  ],
  intro:
    'Estimate your exact Fixed Deposit (FD) maturity value and total interest earned across SBI, HDFC, ICICI, Axis, and Post Office schemes. Includes Indian quarterly compounding, Senior Citizen +0.50% bonus toggle, and TDS threshold alerts.',
  schemaName: 'SizeSnap Fixed Deposit (FD) Calculator',
  schemaDescription:
    'Free online Indian Fixed Deposit maturity and interest calculator with quarterly compounding, Senior Citizen rate toggle, and TDS check.',
  features: [
    {
      title: 'Indian Quarterly Compounding',
      desc: 'Uses the exact A = P × (1 + r/4)^(4t) quarterly formula standard across Indian banks, plus monthly/yearly modes.',
    },
    {
      title: 'Senior Citizen +0.50% Toggle',
      desc: 'Instantly add the 0.50% senior citizen interest bonus and check the higher ₹1,00,000 TDS exemption limit.',
    },
    {
      title: 'Effective Annual Yield & TDS Alert',
      desc: 'Displays true annualized yield after compounding and alerts you if annual interest crosses the TDS threshold.',
    },
  ],
  guideHeading: 'Understanding Bank Fixed Deposit Interest & Taxation in India',
  guideLeft: {
    title: 'How Quarterly Compounding Increases FD Yield',
    points: [
      'Most Indian banks compound cumulative FD interest every quarter (4 times a year), so earned interest earns further interest.',
      'For example, a 7.10% p.a. nominal FD rate compounded quarterly delivers an effective annual yield of 7.29% p.a.',
      'Cumulative FDs pay all accumulated interest at maturity—ideal for wealth preservation without monthly cash needs.',
      'DICGC insures bank deposits (principal + interest) up to ₹5 Lakh per depositor per scheduled commercial bank.',
    ],
  },
  guideRight: {
    title: 'FD Taxation, TDS Rules & Form 15G/15H',
    points: [
      'FD interest is taxed every year according to your income tax slab rate under Income from Other Sources.',
      'Banks deduct 10% TDS if yearly FD interest exceeds ₹50,000 for regular citizens or ₹1,00,000 for senior citizens (60+).',
      'If your total annual income is below the taxable limit, submit Form 15G (under 60) or Form 15H (60+) online to avoid TDS.',
      '5-Year Tax-Saver FDs qualify for Section 80C deduction (up to ₹1.5 Lakh) under the Old Tax Regime with a 5-year lock-in.',
    ],
  },
  howToName: 'How to Calculate Fixed Deposit Maturity Online',
  howToSteps: [
    {
      name: 'Enter Deposit Principal',
      text: 'Slide or type the lump sum deposit amount you plan to invest in the FD.',
    },
    {
      name: 'Set Bank Interest Rate & Senior Status',
      text: 'Enter the bank interest rate and tick the Senior Citizen checkbox if aged 60+ to add +0.50%.',
    },
    {
      name: 'Select Tenure & Compounding Frequency',
      text: 'Choose years and extra months, and leave compounding on Quarterly for standard Indian bank FDs.',
    },
    {
      name: 'Check Maturity Value & TDS Notice',
      text: 'View your total maturity payout, net interest earned, effective annual yield, and any TDS alert.',
    },
  ],
  faqs: [
    {
      q: 'How is FD interest calculated in Indian banks like SBI and HDFC?',
      a: 'For FDs above 6 months, Indian banks compound interest quarterly using the formula A = P × (1 + r/4)^(4×t), where P is principal, r is annual interest rate in decimals, and t is tenure in years.',
    },
    {
      q: 'What is the extra FD interest rate for Senior Citizens?',
      a: 'Most scheduled banks in India offer an additional 0.50% per annum over regular FD card rates to resident senior citizens aged 60 years and above.',
    },
    {
      q: 'When do banks deduct TDS on Fixed Deposit interest?',
      a: 'Under updated Indian tax rules, banks deduct 10% TDS if aggregate FD interest with that bank exceeds ₹50,000 in a financial year for general citizens, or ₹1,00,000 for senior citizens (20% if PAN is not linked).',
    },
    {
      q: 'Is FD interest completely tax-free if no TDS is deducted?',
      a: 'No. Even if no TDS is deducted, FD interest must be declared in your Income Tax Return (ITR) and taxed at your applicable income slab rate.',
    },
    {
      q: 'Should I choose FD or PPF for 15-year goals?',
      a: 'PPF offers 100% tax-free interest and maturity (EEE status), whereas FD interest is taxable every year. For long-term horizons above 10–15 years, PPF generally beats bank FDs on post-tax returns.',
    },
  ],
  relatedSlugs: [
    'ppf-calculator',
    'sip-calculator',
    'lumpsum-calculator',
    'home-loan-emi-calculator',
    'salary-in-hand-calculator',
    'simple-interest-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function FdCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <FdCalculatorTool />
    </HardwareUtilityPage>
  );
}
