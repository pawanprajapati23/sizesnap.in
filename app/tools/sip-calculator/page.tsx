import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { SipCalculatorTool } from '@/components/tool-ui/SipCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'sip-calculator',
  breadcrumbName: 'SIP & Step-Up SIP Calculator',
  badgeText: 'Mutual Fund & Wealth',
  trustBadge: 'Instant Indian ₹ Formatting',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Personal Finance Calculators',
  title: 'SIP & Step-Up SIP Calculator (Mutual Fund Returns)',
  metaTitle: 'SIP Calculator & Step-Up SIP Mutual Fund Return Calculator',
  metaDescription:
    'Calculate mutual fund SIP & Annual Step-Up SIP returns in Indian Rupees. View total wealth, compounding gains, and year-by-year growth schedule free.',
  keywords: [
    'sip calculator',
    'step up sip calculator',
    'mutual fund sip calculator india',
    'monthly sip return calculator',
    'sip wealth calculator crorepati',
    'top up sip calculator online',
  ],
  intro:
    'Plan your long-term mutual fund investments with our free SIP & Annual Step-Up SIP Calculator. See how increasing your monthly SIP by 5%–15% every year accelerates compounding and helps you reach ₹1 Crore+ faster.',
  schemaName: 'SizeSnap SIP & Step-Up SIP Calculator',
  schemaDescription:
    'Free online Indian Mutual Fund SIP and Step-Up SIP calculator with year-by-year compounding schedule and wealth multiplier.',
  features: [
    {
      title: 'Regular & Step-Up SIP Modes',
      desc: 'Compare flat monthly SIP against an annual 10% Step-Up SIP to see extra wealth created automatically.',
    },
    {
      title: 'Year-by-Year Growth Table',
      desc: 'Inspect your invested principal, annual SIP increase, and compounding gains for every single year.',
    },
    {
      title: '100% Private Browser Math',
      desc: 'Zero login, zero spam calls from brokers, and zero data tracking. All calculations run locally.',
    },
  ],
  guideHeading: 'How SIP & Step-Up Compounding Works in Indian Mutual Funds',
  guideLeft: {
    title: 'Why Step-Up SIP Beats Flat SIP',
    points: [
      'A flat ₹10,000/month SIP for 15 years at 12% p.a. invests ₹18 Lakh and grows to ~₹50.4 Lakh.',
      'Adding just a 10% annual Step-Up matches typical yearly salary increments and pushes the final corpus to ~₹86.9 Lakh.',
      'Starting 3–5 years earlier often produces more wealth than doubling your monthly SIP later.',
      'Rupee Cost Averaging buys more mutual fund units during market dips and fewer units at peaks.',
    ],
  },
  guideRight: {
    title: 'Smart SIP Planning Benchmarks (India)',
    points: [
      'Large-Cap / Nifty 50 Index Funds: Historically 11%–12% long-term CAGR over 10+ years.',
      'Flexi-Cap & Mid-Cap Equity Funds: Historically 12%–15% with higher short-term volatility.',
      'Short-Term Debt / Liquid Funds: Typically 6%–7.5% for goals under 3 years.',
      'Remember LTCG tax: Equity gains above ₹1.25 Lakh in a financial year are currently taxed at 12.5%.',
    ],
  },
  howToName: 'How to Calculate SIP & Step-Up Mutual Fund Returns',
  howToSteps: [
    {
      name: 'Enter Monthly SIP Amount',
      text: 'Move the slider or type your starting monthly investment amount between ₹500 and ₹5,00,000.',
    },
    {
      name: 'Set Expected Annual Return & Tenure',
      text: 'Choose an expected return rate (e.g., 12% for equity index funds) and investment horizon in years.',
    },
    {
      name: 'Add Annual Step-Up Percentage',
      text: 'Keep Step-Up at 0% for regular SIP, or set 5%–15% to simulate annual salary-linked top-ups.',
    },
    {
      name: 'Review Corpus & Yearly Schedule',
      text: 'Check total invested amount, estimated returns, Step-Up extra gains, and expand the yearly schedule.',
    },
  ],
  faqs: [
    {
      q: 'What is a Step-Up SIP (Top-Up SIP)?',
      a: 'A Step-Up SIP automatically increases your monthly SIP amount by a fixed percentage (such as 10%) every year. Because your income rises annually, stepping up your SIP lets you build significantly larger wealth without feeling budget strain.',
    },
    {
      q: 'How much monthly SIP is needed to reach ₹1 Crore in 15 years?',
      a: 'At an assumed 12% annual return, a flat SIP of roughly ₹20,000/month reaches ~₹1 Crore in 15 years. With a 10% annual Step-Up, you can start with only ~₹11,500/month and still cross ₹1 Crore in 15 years.',
    },
    {
      q: 'Is SIP better than Lumpsum investment?',
      a: 'SIP is ideal for salaried investors who invest from monthly cash flows and want Rupee Cost Averaging during market volatility. Lumpsum works well when investing a large bonus or inheritance over a long 7–10+ year horizon.',
    },
    {
      q: 'Can I pause or stop my mutual fund SIP anytime?',
      a: 'Yes. Except for ELSS tax-saving funds (which have a 3-year lock-in per installment), open-ended mutual fund SIPs can be paused, modified, or stopped anytime with zero penalty.',
    },
    {
      q: 'Does this SIP calculator account for inflation or exit load?',
      a: 'This calculator shows nominal pre-tax corpus projections. To estimate inflation-adjusted purchasing power, reduce the expected return rate by 5%–6% (e.g., enter 6% real return instead of 12% nominal return).',
    },
  ],
  relatedSlugs: [
    'lumpsum-calculator',
    'ppf-calculator',
    'fd-calculator',
    'home-loan-emi-calculator',
    'salary-in-hand-calculator',
    'compound-interest-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function SipCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <SipCalculatorTool />
    </HardwareUtilityPage>
  );
}
