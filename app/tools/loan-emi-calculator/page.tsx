import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { LoanEmiCalculatorTool } from '@/components/tool-ui/LoanEmiCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'loan-emi-calculator',
  breadcrumbName: 'Car, Personal & Education Loan EMI Calculator',
  badgeText: 'Auto · Personal · Education',
  trustBadge: 'Instant Amortization + CSV Export',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Loan & Finance Calculators',
  title: 'Car, Personal & Education Loan EMI Calculator (India)',
  metaTitle: 'Loan EMI Calculator India — Car Loan, Personal Loan & Education Loan',
  metaDescription:
    'Calculate exact monthly EMI, total interest, processing fee, and yearly amortization schedule for Car Loans, Personal Loans, Two-Wheeler, and Education Loans free.',
  keywords: [
    'loan emi calculator india',
    'car loan emi calculator',
    'personal loan emi calculator',
    'education loan emi calculator',
    'bike loan emi calculator',
    'monthly emi schedule csv calculator',
  ],
  intro:
    'Calculate accurate monthly EMIs for Car Loans, Personal Loans, Education Loans, and Two-Wheeler financing in India. Factor in your down payment and bank processing fee, compare principal-to-interest ratio, and export a clean year-by-year repayment schedule CSV.',
  schemaName: 'SizeSnap Car, Personal & Education Loan EMI Calculator',
  schemaDescription:
    'Free Indian loan EMI calculator supporting down payment, processing fees, reducing-balance amortization schedules, and CSV export.',
  features: [
    {
      title: '1-Click Loan Presets',
      desc: 'Switch instantly between realistic Car, Personal, Education, and Two-Wheeler loan benchmarks.',
    },
    {
      title: 'Down Payment & Processing Fee',
      desc: 'Accounts for vehicle/college down payment margin and upfront bank processing charges.',
    },
    {
      title: 'Downloadable Yearly Schedule',
      desc: 'Inspect year-by-year principal vs interest repayment and export directly to Excel/Sheets CSV.',
    },
  ],
  guideHeading: 'Smart Borrowing Rules for Indian Loans',
  guideLeft: {
    title: 'Typical Indian Loan Interest Ranges (2026)',
    points: [
      'New Car Loan: 8.75% – 10.50% p.a. (tenure 3–7 years, 10–20% down payment recommended).',
      'Personal Loan: 10.50% – 16.00% p.a. (unsecured, shorter 2–5 year tenure saves heavy interest).',
      'Education Loan: 9.00% – 11.50% p.a. (interest eligible for Section 80E deduction under Old Tax Regime).',
      'Two-Wheeler Loan: 10.50% – 15.00% p.a. (keep tenure under 36 months to avoid overpaying).',
    ],
  },
  guideRight: {
    title: 'How to Lower Your Total Loan Cost',
    points: [
      'Increase your down payment by even ₹1–2 Lakh on a car loan to slash both EMI and interest cost.',
      'Compare reducing-balance interest rates—never confuse a "flat rate" quote with a reducing EMI rate.',
      'Keep total EMIs across all loans under 35%–40% of your monthly in-hand salary.',
      'Check foreclosure/prepayment penalty clauses before signing a personal or auto loan agreement.',
    ],
  },
  howToName: 'How to Calculate Your Monthly Loan EMI',
  howToSteps: [
    {
      name: 'Pick a Loan Preset',
      text: 'Choose Car Loan, Personal Loan, Education Loan, Two-Wheeler, or Custom Loan to pre-fill typical defaults.',
    },
    {
      name: 'Enter Price & Down Payment',
      text: 'Type the total on-road price or loan requirement and subtract any upfront down payment.',
    },
    {
      name: 'Adjust Interest Rate & Tenure',
      text: 'Slide the annual interest rate and loan duration in years to watch your monthly EMI update live.',
    },
    {
      name: 'Review Schedule & Export CSV',
      text: 'Expand the year-by-year amortization table or export the schedule as CSV for bank comparison.',
    },
  ],
  faqs: [
    {
      q: 'What formula is used to calculate monthly loan EMI?',
      a: 'Indian banks use the standard reducing-balance EMI formula: EMI = [P × R × (1 + R)^N] / [(1 + R)^N − 1], where P is the loan principal, R is the monthly interest rate (annual rate / 12 / 100), and N is the total number of monthly installments.',
    },
    {
      q: 'What is the difference between a flat interest rate and reducing balance rate?',
      a: 'A flat rate charges interest on the original full loan amount throughout the entire tenure, whereas a reducing-balance rate charges interest only on the remaining unpaid principal each month. A 10% flat rate is roughly equal to an ~18% reducing-balance rate!',
    },
    {
      q: 'Does a longer tenure reduce total interest paid?',
      a: 'No—a longer tenure lowers your monthly EMI, but significantly increases the total interest paid to the bank over time. Always pick the shortest tenure whose monthly EMI fits comfortably within your budget.',
    },
  ],
  relatedSlugs: [
    'home-loan-emi-calculator',
    'salary-in-hand-calculator',
    'buy-vs-rent-calculator',
    'sip-calculator',
    'fd-calculator',
    'income-tax-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function LoanEmiCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <LoanEmiCalculatorTool />
    </HardwareUtilityPage>
  );
}
