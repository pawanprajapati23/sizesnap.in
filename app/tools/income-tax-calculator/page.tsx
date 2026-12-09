import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { IncomeTaxCalculatorTool } from '@/components/tool-ui/IncomeTaxCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'income-tax-calculator',
  breadcrumbName: 'Income Tax Calculator (FY 2026–27)',
  badgeText: 'FY 2026–27 / AY 2027–28',
  trustBadge: 'Old vs New Regime + Marginal Relief',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Indian Tax & Salary Calculators',
  title: 'Income Tax Calculator India (FY 2026–27 / AY 2027–28)',
  metaTitle: 'Income Tax Calculator FY 2026-27 (AY 2027-28) — Old vs New Regime',
  metaDescription:
    'Calculate Indian Income Tax for FY 2026–27 free. Compare New Tax Regime (₹12.75L tax-free for salaried + marginal relief) vs Old Tax Regime with 80C, 80D & HRA.',
  keywords: [
    'income tax calculator fy 2026-27',
    'income tax calculator ay 2027-28',
    'old vs new tax regime calculator india',
    '12 lakh tax free calculator',
    'section 87a rebate marginal relief calculator',
    'salaried income tax calculator india',
  ],
  intro:
    'Compare your exact annual income tax under India’s updated New Tax Regime (FY 2026–27) versus the Old Tax Regime with Chapter VI-A deductions. Includes automatic ₹75,000 Standard Deduction, Section 87A rebate up to ₹12 Lakh taxable income, and Marginal Relief math.',
  schemaName: 'SizeSnap Income Tax Calculator India (FY 2026–27)',
  schemaDescription:
    'Free online Indian Income Tax Calculator for FY 2026–27 comparing Old vs New Tax Regime with slab breakdown, 87A rebate, marginal relief, and 4% cess.',
  features: [
    {
      title: 'Updated FY 2026–27 New Slabs',
      desc: 'Accurate 0–4L (0%), 4–8L (5%), 8–12L (10%), 12–16L (15%), 16–20L (20%), 20–24L (25%), and >24L (30%) slabs.',
    },
    {
      title: 'Automatic Marginal Relief',
      desc: 'Handles edge incomes slightly above ₹12 Lakh taxable income (e.g., ₹12.8L–₹13.4L gross salary) accurately.',
    },
    {
      title: 'Zero Login, Zero Spam Calls',
      desc: 'No phone number or PAN required. Every calculation runs strictly inside your browser.',
    },
  ],
  guideHeading: 'Old vs New Tax Regime in FY 2026–27: Which Saves More?',
  guideLeft: {
    title: 'Key New Tax Regime Highlights',
    points: [
      'Salaried individuals enjoy ₹75,000 Standard Deduction, making gross salary up to ₹12,75,000 effectively ₹0 tax.',
      'Section 87A rebate eliminates slab tax completely when net taxable income is up to ₹12,00,000.',
      'Marginal relief ensures your tax never exceeds the incremental income earned above ₹12,00,000.',
      'No investment lock-ins, rent receipts, or 80C proofs are required to claim lower New Regime slabs.',
    ],
  },
  guideRight: {
    title: 'When Old Regime Still Wins',
    points: [
      'Old Regime only beats New Regime when combined deductions (HRA + 80C + 80D + Home Loan 24(b) + NPS) are substantial.',
      'Typically, for ₹15L–₹24L gross salary, you need ₹6.5L–₹8L+ in eligible deductions for Old Regime to break even.',
      'Don’t forget you must maintain valid HRA rent receipts and landlord PAN if annual rent exceeds ₹1,00,000.',
      'Salaried taxpayers can switch between Old and New Regime every financial year while filing ITR.',
    ],
  },
  howToName: 'How to Calculate Income Tax for FY 2026–27',
  howToSteps: [
    {
      name: 'Select Salaried or Self-Employed & Age Group',
      text: 'Choose your employment type and age bracket so Standard Deduction and Senior Citizen slabs apply automatically.',
    },
    {
      name: 'Enter Annual Gross Income & Other Income',
      text: 'Type your annual gross salary or business income plus any bank FD, savings interest, or rental income.',
    },
    {
      name: 'Add Optional Old Regime Deductions',
      text: 'Enter your Section 80C, 80D health insurance, HRA exemption, Home Loan 24(b), and NPS 80CCD(1B) claims.',
    },
    {
      name: 'Compare Verdict & Slab Breakdown',
      text: 'See which regime saves you more tax per year, inspect your exact monthly TDS outflow, and review every slab.',
    },
  ],
  faqs: [
    {
      q: 'Is ₹12.75 Lakh salary completely tax-free in FY 2026–27?',
      a: 'Yes, for salaried individuals opting for the New Tax Regime. After subtracting the ₹75,000 Standard Deduction, net taxable income is ₹12,00,000, which qualifies for full Section 87A tax rebate (bringing payable income tax to ₹0).',
    },
    {
      q: 'What is Marginal Relief above ₹12 Lakh in the New Tax Regime?',
      a: 'If your net taxable income is slightly above ₹12,00,000 (for example, ₹12,20,000), normal slab tax would jump to ₹63,000. Marginal relief caps your base tax to the excess income over ₹12L (₹20,000 + 4% cess) so earning a small raise never leaves you with less net money.',
    },
    {
      q: 'Does Section 87A rebate apply to short-term or long-term capital gains?',
      a: 'No. Special-rate incomes like STCG (Section 111A) and LTCG (Section 112A) are taxed at special flat rates and do not receive Section 87A rebate. This calculator covers regular slab-rate income (salary, business, FD/interest).',
    },
    {
      q: 'Can I claim HRA or Section 80C under the New Tax Regime?',
      a: 'No. HRA exemption, Section 80C, Section 80D, and self-occupied home loan interest under Section 24(b) are available only under the Old Tax Regime. The New Regime provides ₹75,000 Standard Deduction and lower slab rates instead.',
    },
  ],
  relatedSlugs: [
    'salary-in-hand-calculator',
    'rent-receipt-generator',
    'sip-calculator',
    'ppf-calculator',
    'epf-calculator',
    'gst-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function IncomeTaxCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <IncomeTaxCalculatorTool />
    </HardwareUtilityPage>
  );
}
