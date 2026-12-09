import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { EpfCalculatorTool } from '@/components/tool-ui/EpfCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'epf-calculator',
  breadcrumbName: 'EPF / PF Corpus Calculator',
  badgeText: 'EPFO Retirement Savings',
  trustBadge: '8.25% EPFO Rate + Annual Hike',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Salary & Retirement Calculators',
  title: 'EPF Calculator India — PF Retirement Corpus Estimator',
  metaTitle: 'EPF Calculator India — Provident Fund Corpus at Retirement',
  metaDescription:
    'Estimate your EPFO Provident Fund (PF) retirement corpus at age 58/60 with 8.25% interest, annual salary hike %, and employer EPS split. Free online tool.',
  keywords: [
    'epf calculator',
    'pf calculator india',
    'epfo retirement corpus calculator',
    'provident fund interest calculator 8.25',
    'employee provident fund calculator',
  ],
  intro:
    'Project your Employees’ Provident Fund (EPF) retirement wealth based on your monthly Basic + DA, existing PF balance, expected annual salary increments, and current EPFO interest rate (8.25%).',
  schemaName: 'SizeSnap EPF Retirement Corpus Calculator',
  schemaDescription:
    'Free online Indian EPF / PF retirement calculator modeling 12% employee contribution, employer EPF-EPS split, annual hikes, and EPFO compounding.',
  features: [
    {
      title: 'Accurate EPF vs EPS Split',
      desc: 'Models 12% employee share plus employer 12% minus the statutory ₹1,250/month EPS pension cap.',
    },
    {
      title: 'Annual Salary Hike Factor',
      desc: 'Includes realistic yearly salary increments so your long-term retirement projection isn’t underestimated.',
    },
    {
      title: 'Existing PF Balance Included',
      desc: 'Add your current UAN passbook balance to see how it compounds alongside fresh monthly deposits.',
    },
  ],
  guideHeading: 'How EPFO Provident Fund Compounding Builds Crorepati Retirement Wealth',
  guideLeft: {
    title: 'EPF Contribution Split Rules',
    points: [
      'Employee contributes 12% of (Basic + DA) directly into the EPF account every month.',
      'Employer matches 12%: 8.33% (capped at ₹1,250/month on ₹15,000 wage ceiling) goes to EPS Pension, and the remaining balance goes into EPF.',
      'Interest is computed monthly on running balance and credited annually on March 31.',
    ],
  },
  guideRight: {
    title: 'EPF Tax Rules for Salaried Employees',
    points: [
      'Withdrawal after 5 years of continuous service (even across job changes using the same UAN) is completely tax-free.',
      'Interest earned on employee EPF + VPF contributions above ₹2,50,000 per financial year is taxable.',
      'Never withdraw your PF balance when switching jobs—transfer online via the EPFO UAN portal to preserve compounding.',
    ],
  },
  howToName: 'How to Calculate Your EPF Retirement Corpus',
  howToSteps: [
    { name: 'Enter Monthly Basic + DA & Current Balance', text: 'Input your current monthly Basic salary and existing EPFO passbook balance.' },
    { name: 'Set Age, Retirement Age & Annual Hike', text: 'Choose current age, retirement age (58 or 60), and average yearly increment %.' },
    { name: 'View Retirement Corpus', text: 'See your projected total EPF balance, employee share, employer share, and compound interest.' },
  ],
  faqs: [
    {
      q: 'What is the current EPF interest rate in India?',
      a: 'The EPFO interest rate has been 8.25% per annum—one of the highest sovereign-backed fixed-income returns available to salaried Indians.',
    },
    {
      q: 'Why does the employer’s full 12% not show up in my EPF column?',
      a: 'Under EPFO rules, out of the employer’s 12% share, 8.33% (capped at ₹1,250/month) goes into the Employees’ Pension Scheme (EPS), and the remainder goes into your EPF passbook.',
    },
    {
      q: 'Is EPF maturity tax-free after 5 years?',
      a: 'Yes, provided you complete 5 years of continuous service (across one or multiple employers via UAN transfer) and employee annual contributions stay within the ₹2.5 Lakh tax-free cap.',
    },
  ],
  relatedSlugs: [
    'gratuity-calculator',
    'salary-in-hand-calculator',
    'ppf-calculator',
    'sip-calculator',
    'swp-calculator',
    'salary-slip-generator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function EpfCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <EpfCalculatorTool />
    </HardwareUtilityPage>
  );
}
