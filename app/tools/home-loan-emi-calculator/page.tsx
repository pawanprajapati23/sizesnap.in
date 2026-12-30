import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { HomeLoanEmiTool } from '@/components/tool-ui/HomeLoanEmiTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'home-loan-emi-calculator',
  breadcrumbName: 'Home Loan EMI & Prepayment Calculator',
  badgeText: 'Home Loan & Prepayment',
  trustBadge: 'Amortization + Interest Saved',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Personal Finance Calculators',
  title: 'Home Loan EMI & Prepayment Savings Calculator',
  metaTitle: 'Home Loan EMI Calculator with Prepayment Savings India',
  metaDescription:
    'Calculate Home Loan EMI, total bank interest, and exact lakhs saved with yearly or lump-sum prepayments. Free year-by-year amortization schedule.',
  keywords: [
    'home loan emi calculator',
    'home loan prepayment calculator',
    'sbi home loan emi calculator',
    'hdfc home loan calculator',
    'housing loan interest savings calculator',
    'loan amortization schedule india',
  ],
  intro:
    'Calculate your exact monthly Home Loan EMI and simulate how annual or one-time lump sum prepayments slash years off your tenure and save ₹10–₹30+ Lakh in bank interest. Works for SBI, HDFC, ICICI, LIC Housing, and all floating-rate loans.',
  schemaName: 'SizeSnap Home Loan EMI & Prepayment Calculator',
  schemaDescription:
    'Free online Home Loan EMI calculator with yearly and one-time prepayment simulator, interest saved summary, and amortization schedule.',
  features: [
    {
      title: 'Prepayment Savings Simulator',
      desc: 'Test paying 1 extra EMI/year or a lump-sum bonus to see exact interest saved and months shaved off your loan.',
    },
    {
      title: 'Yearly Amortization Schedule',
      desc: 'Track principal repayment, interest outgo, prepayments, and closing balance for every year of your housing loan.',
    },
    {
      title: 'Zero Prepayment Penalty Aware',
      desc: 'Built around RBI rules where individual floating-rate home loans carry zero foreclosure or part-prepayment charges.',
    },
  ],
  guideHeading: 'Smart Strategies to Become Home-Loan Free Years Earlier',
  guideLeft: {
    title: 'Why Early Prepayments Save Massive Interest',
    points: [
      'In a 20-year home loan at 8.5%, nearly 70%–80% of your initial EMIs go purely toward bank interest, not principal.',
      'Prepaying even ₹1,00,000 per year on a ₹50 Lakh loan at 8.5% can save over ₹17 Lakh in interest and close the loan ~5+ years early.',
      'Always instruct your bank to reduce Loan Tenure (not EMI) after a part-prepayment to maximize interest savings.',
      'Prepaying during Years 1 to 7 delivers 3x–4x higher interest savings than prepaying in the final 5 years.',
    ],
  },
  guideRight: {
    title: 'Home Loan EMI & Tax Benefits Checklist (India)',
    points: [
      'Follow the 40% Rule: Keep total monthly EMIs under 35%–40% of your net take-home monthly salary.',
      'Under the Old Tax Regime, Section 24(b) allows up to ₹2 Lakh interest deduction and Section 80C covers ₹1.5 Lakh principal.',
      'Always compare MCLR/EBLR repo-linked floating rates across lenders before signing your sanction letter.',
      'Compare your home loan rate (e.g., 8.5%) vs expected post-tax investment returns before deciding whether to prepay or invest.',
    ],
  },
  howToName: 'How to Calculate Home Loan EMI & Prepayment Savings',
  howToSteps: [
    {
      name: 'Enter Loan Amount, Interest Rate & Tenure',
      text: 'Set your housing loan principal (₹5 Lakh to ₹5 Crore), annual interest rate, and tenure (5–30 years).',
    },
    {
      name: 'Add Yearly or Lump-Sum Prepayments',
      text: 'Enter an optional extra prepayment amount per year or a one-time bonus payment in Year 2.',
    },
    {
      name: 'Check EMI & Interest Saved',
      text: 'Instantly view your monthly EMI, total interest saved in ₹, and exact years/months shaved off your tenure.',
    },
    {
      name: 'Inspect Yearly Amortization Table',
      text: 'Expand the amortization schedule to track your year-by-year principal and closing balance.',
    },
  ],
  faqs: [
    {
      q: 'What is the EMI for a ₹50 Lakh home loan for 20 years at 8.5%?',
      a: 'For a ₹50,00,000 home loan at 8.5% p.a. over 20 years, the monthly EMI is ₹43,391. Without prepayments, total interest payable over 20 years is approximately ₹54.14 Lakh.',
    },
    {
      q: 'Do Indian banks charge a penalty on home loan prepayment?',
      a: 'No. Under Reserve Bank of India (RBI) regulations, banks and housing finance companies cannot charge any prepayment or foreclosure penalty on floating-rate home loans taken by individual borrowers.',
    },
    {
      q: 'After prepaying a lump sum, should I reduce EMI or reduce Tenure?',
      a: 'Always choose to reduce Loan Tenure while keeping your EMI the same. Reducing tenure cuts total interest outgo dramatically and frees you from debt years earlier.',
    },
    {
      q: 'How does paying 1 extra EMI every year help?',
      a: 'Paying just one extra EMI every year directly reduces your outstanding principal. On a standard 20-year loan at 8.5%, paying 1 extra EMI annually typically reduces your tenure by 3 to 4 years.',
    },
    {
      q: 'Can I claim home loan tax deductions under the New Tax Regime?',
      a: 'For a self-occupied home, Section 24(b) interest deduction (₹2 Lakh) and Section 80C principal deduction are available only under the Old Tax Regime, not the New Tax Regime.',
    },
  ],
  relatedSlugs: [
    'loan-emi-calculator',
    'salary-in-hand-calculator',
    'sip-calculator',
    'fd-calculator',
    'ppf-calculator',
    'lumpsum-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function HomeLoanEmiPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <HomeLoanEmiTool />
    </HardwareUtilityPage>
  );
}
