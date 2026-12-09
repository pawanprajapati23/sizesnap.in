import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { SalaryCalculatorTool } from '@/components/tool-ui/SalaryCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'salary-in-hand-calculator',
  breadcrumbName: 'CTC to In-Hand Salary Calculator',
  badgeText: 'India FY 2026–27 Tax Slabs',
  trustBadge: 'New vs Old Regime Side-by-Side',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Personal Finance Calculators',
  title: 'CTC to In-Hand Salary Calculator India (FY 2026–27)',
  metaTitle: 'In-Hand Salary Calculator India FY 2026-27 (New vs Old Tax)',
  metaDescription:
    'Convert Annual CTC to exact monthly in-hand take-home salary for FY 2026–27. Compare New Tax Regime (zero tax up to ₹12.75L) vs Old Regime with EPF breakdown.',
  keywords: [
    'in hand salary calculator',
    'ctc to in hand salary calculator india',
    'salary calculator fy 2026 27',
    'new vs old tax regime calculator 2026',
    'take home salary calculator india',
    '12 lpa in hand salary',
  ],
  intro:
    'Find your real monthly take-home pay from any Indian job offer CTC package. Automatically compares FY 2026–27 New Tax Regime (₹75,000 standard deduction & Section 87A rebate up to ₹12L taxable income) against the Old Tax Regime with EPF and Professional Tax breakdown.',
  schemaName: 'SizeSnap CTC to In-Hand Salary Calculator India',
  schemaDescription:
    'Free online Indian CTC to Monthly In-Hand Salary and Income Tax Calculator comparing FY 2026-27 New Tax Regime vs Old Tax Regime.',
  features: [
    {
      title: 'Updated FY 2026–27 New Regime Slabs',
      desc: 'Applies ₹75,000 standard deduction, Section 87A zero-tax rebate up to ₹12L taxable income (₹12.75L salaried), and marginal relief.',
    },
    {
      title: 'Instant New vs Old Winner',
      desc: 'Compares both tax regimes side-by-side and highlights the exact rupees you save every year.',
    },
    {
      title: 'Full Monthly Salary Slip',
      desc: 'Breaks down Monthly Gross, Employee EPF, Professional Tax, Monthly Income Tax TDS, and final Net In-Hand Pay.',
    },
  ],
  guideHeading: 'Understanding CTC vs Gross vs Monthly In-Hand Salary (FY 2026–27)',
  guideLeft: {
    title: 'FY 2026–27 New Tax Regime Slabs (Salaried)',
    points: [
      'Standard Deduction: ₹75,000 flat for all salaried employees (no bills or investment proofs needed).',
      'Slabs: ₹0–4L (0%), ₹4–8L (5%), ₹8–12L (10%), ₹12–16L (15%), ₹16–20L (20%), ₹20–24L (25%), Above ₹24L (30%).',
      'Zero Tax up to ₹12.75 Lakh Gross Salary: ₹12.75L minus ₹75K standard deduction = ₹12L taxable income, fully rebated under Section 87A.',
      '4% Health & Education Cess applies on calculated tax payable.',
    ],
  },
  guideRight: {
    title: 'Why Your In-Hand Is Lower Than CTC ÷ 12',
    points: [
      'Employer EPF Contribution (usually 12% of Basic or ₹1,800/mo) is included inside CTC by most Indian companies.',
      'Employee EPF (matching 12% of Basic or ₹1,800/mo) is deducted monthly from your gross salary into your PF account.',
      'Variable Pay / Performance Bonus (5%–20% of CTC) is paid quarterly or annually, not every month.',
      'Professional Tax (up to ₹200/month depending on state) and Income Tax TDS are deducted before net bank credit.',
    ],
  },
  howToName: 'How to Calculate Monthly In-Hand Salary from Annual CTC',
  howToSteps: [
    {
      name: 'Enter Your Annual CTC',
      text: 'Slide or type your annual Cost to Company (CTC) offer in ₹ (or click quick presets like ₹12 LPA or ₹18 LPA).',
    },
    {
      name: 'Adjust Bonus, Basic % & PF Settings',
      text: 'Enter variable bonus percentage, basic salary %, and choose whether PF is 12% of Basic or capped at ₹1,800/month.',
    },
    {
      name: 'Add Old Regime Deductions (Optional)',
      text: 'Enter your 80C, 80D, HRA, and NPS deductions if you want an accurate comparison against the Old Tax Regime.',
    },
    {
      name: 'Compare Regimes & View Salary Slip',
      text: 'See which regime saves you more tax and inspect your exact monthly take-home pay breakdown.',
    },
  ],
  faqs: [
    {
      q: 'What is the in-hand salary for ₹12 LPA in India in FY 2026–27?',
      a: 'Under the FY 2026–27 New Tax Regime, income tax on ₹12 LPA is ₹0 due to the ₹75,000 standard deduction and Section 87A rebate. After standard EPF and Professional Tax deductions, estimated monthly in-hand is roughly ₹87,000 to ₹94,000 depending on PF cap and variable pay.',
    },
    {
      q: 'Is salary up to ₹12.75 Lakh completely tax-free in the New Regime?',
      a: 'Yes! Salaried taxpayers get a ₹75,000 standard deduction, bringing ₹12.75 Lakh down to ₹12.00 Lakh taxable income, which qualifies for full Section 87A tax rebate (₹0 income tax).',
    },
    {
      q: 'When is the Old Tax Regime still better than the New Regime?',
      a: 'The Old Tax Regime usually wins only at higher incomes (above ₹18–₹24 LPA) when you claim very large deductions—typically exceeding ₹7–₹8+ Lakh combined across HRA, Section 80C, 80D health insurance, NPS, and ₹2 Lakh Home Loan interest.',
    },
    {
      q: 'Why does Employer PF reduce my monthly take-home?',
      a: 'Most Indian private companies include their own 12% Employer PF share inside your CTC figure. That money goes directly to your EPFO passbook rather than your monthly bank account, and an equal Employee PF share is also deducted from your gross pay.',
    },
    {
      q: 'Does this calculator save my salary details?',
      a: 'Never. All calculations happen 100% locally in your web browser—no salary or tax information is ever uploaded or stored on any server.',
    },
  ],
  relatedSlugs: [
    'sip-calculator',
    'home-loan-emi-calculator',
    'ppf-calculator',
    'fd-calculator',
    'lumpsum-calculator',
    'gst-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function SalaryInHandCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <SalaryCalculatorTool />
    </HardwareUtilityPage>
  );
}
