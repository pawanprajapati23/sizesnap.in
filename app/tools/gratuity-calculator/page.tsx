import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { GratuityCalculatorTool } from '@/components/tool-ui/GratuityCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'gratuity-calculator',
  breadcrumbName: 'Gratuity Calculator India',
  badgeText: 'Payment of Gratuity Act',
  trustBadge: '5-Year Eligibility + ₹20L Tax Exemption',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Salary & Exit Calculators',
  title: 'Gratuity Calculator India — Exact Payout & Tax Exemption',
  metaTitle: 'Gratuity Calculator India — Exact Formula & Tax-Free Limit',
  metaDescription:
    'Calculate exact Gratuity payout in India using the Payment of Gratuity Act formula (Basic+DA × 15 × Years ÷ 26). Check 5-year eligibility & ₹20 Lakh tax exemption.',
  keywords: [
    'gratuity calculator',
    'gratuity calculator india',
    'gratuity calculation formula 15/26',
    '5 years gratuity calculator',
    'private employee gratuity tax limit 20 lakh',
  ],
  intro:
    'Find your exact statutory Gratuity payout when resigning or retiring after 5+ years with an Indian company. Supports both Covered (÷ 26) and Non-Covered (÷ 30) organizations, 6-month service rounding, and ₹20 Lakh tax exemption check.',
  schemaName: 'SizeSnap Gratuity Calculator India',
  schemaDescription:
    'Free online Indian Gratuity calculator using the statutory 15/26 formula with 6-month rounding rule and ₹20 Lakh tax-free limit check.',
  features: [
    {
      title: 'Official 15/26 Statutory Formula',
      desc: 'Computes (Last Drawn Basic + DA) × 15 × Rounded Years ÷ 26 with automatic >6-month round-up.',
    },
    {
      title: 'Covered vs Non-Covered Modes',
      desc: 'Switch seamlessly between organizations covered under the Gratuity Act (10+ employees) and smaller firms.',
    },
    {
      title: '₹20 Lakh Tax-Free Limit Check',
      desc: 'Instantly splits your gratuity payout into tax-exempt and taxable portions for private sector employees.',
    },
  ],
  guideHeading: 'Payment of Gratuity Act Rules Every Salaried Indian Should Know',
  guideLeft: {
    title: 'Formula & 6-Month Rounding Rule',
    points: [
      'Covered companies (10+ staff): Gratuity = (Last Monthly Basic + DA) × 15 × Years ÷ 26.',
      'Any fraction exceeding 6 months is rounded up to the next full year (e.g., 7 years 7 months = 8 years).',
      'Minimum 5 years of continuous service with the same employer is required (many courts/companies honor 4 years 240 days).',
    ],
  },
  guideRight: {
    title: 'Income Tax Exemption on Gratuity',
    points: [
      'Private sector employees: Gratuity is tax-free up to ₹20,00,000 lifetime limit under Section 10(10).',
      'Central & State Government employees: 100% of gratuity received at retirement is tax-exempt.',
      'Gratuity exemption under Section 10(10) applies under BOTH the Old and New Tax Regimes!',
    ],
  },
  howToName: 'How to Calculate Gratuity Online in India',
  howToSteps: [
    { name: 'Enter Last Drawn Monthly Basic + DA', text: 'Check your latest payslip for Basic Salary plus Dearness Allowance.' },
    { name: 'Select Completed Years & Extra Months', text: 'Set your total continuous tenure with the employer.' },
    { name: 'Check Gratuity Payout & Tax Status', text: 'Review your rounded tenure, statutory gratuity amount, and tax-free portion.' },
  ],
  faqs: [
    {
      q: 'What is the gratuity for 5 years of service if Basic salary is ₹50,000?',
      a: 'Using the statutory formula (50,000 × 15 × 5) ÷ 26, your gratuity payout is approximately ₹1,44,231—completely tax-free.',
    },
    {
      q: 'Am I eligible for gratuity after 4 years and 8 months?',
      a: 'Under judicial interpretations (4 years and 240 days for a 5-day/6-day workweek), many Indian companies consider 4 years 8 months eligible as 5 completed years, though HR policies vary.',
    },
    {
      q: 'Is Gratuity tax-free under the New Tax Regime?',
      a: 'Yes! Gratuity exemption under Section 10(10) (up to ₹20 Lakh for private employees) remains available under both New and Old Tax Regimes.',
    },
  ],
  relatedSlugs: [
    'epf-calculator',
    'salary-in-hand-calculator',
    'salary-slip-generator',
    'ppf-calculator',
    'swp-calculator',
    'fd-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function GratuityCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <GratuityCalculatorTool />
    </HardwareUtilityPage>
  );
}
