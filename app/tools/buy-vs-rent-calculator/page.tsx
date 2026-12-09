import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { BuyVsRentCalculatorTool } from '@/components/tool-ui/BuyVsRentCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'buy-vs-rent-calculator',
  breadcrumbName: 'Buy vs Rent Home Calculator',
  badgeText: 'Real Estate vs SIP Math',
  trustBadge: '20-Year Net Wealth Comparison',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Real Estate & Finance Calculators',
  title: 'Buy vs Rent Home Calculator India (EMI vs Rent + SIP)',
  metaTitle: 'Buy vs Rent Calculator India — Home Loan vs Rent + SIP',
  metaDescription:
    'Should you buy a flat on Home Loan or rent and invest the difference in Mutual Fund SIP? Compare 20-year net wealth with stamp duty, EMI & rent hikes.',
  keywords: [
    'buy vs rent calculator india',
    'rent vs buy home calculator',
    'home loan emi vs rent sip calculator',
    'should i buy a house or rent india',
    'real estate vs mutual fund calculator',
  ],
  intro:
    'Make India’s biggest personal finance decision with real math, not guesswork. Compare the 10-to-30-year net wealth of buying a house on Home Loan (including down payment & 6% stamp duty) versus renting and investing the monthly difference in Mutual Fund SIPs.',
  schemaName: 'SizeSnap Buy vs Rent Home Calculator India',
  schemaDescription:
    'Free Indian Buy vs Rent financial comparison tool comparing home appreciation and EMI against rent escalation and equity SIP investing.',
  features: [
    {
      title: 'True Indian Stamp Duty Included',
      desc: 'Accounts for ~6% upfront stamp duty & registration costs that most basic EMI calculators ignore.',
    },
    {
      title: 'Rent + Invest-the-Difference Math',
      desc: 'Simulates investing both your down payment and the monthly (EMI − Rent) savings into a compounding SIP.',
    },
    {
      title: 'Clear 20-Year Financial Verdict',
      desc: 'Highlights whether Buying or Renting + Investing builds greater net wealth over your chosen horizon.',
    },
  ],
  guideHeading: 'Buy vs Rent in Indian Metro Cities: The 3% Rental Yield Rule',
  guideLeft: {
    title: 'Why Renting Often Wins Mathematically in Indian Metros',
    points: [
      'In Bengaluru, Mumbai, Pune, and Delhi-NCR, rental yields average just 2.5%–3.5% while home loan interest costs 8.4%–9.0%.',
      'For an ₹80 Lakh flat, rent is often ₹25,000/mo whereas EMI is ~₹55,000/mo—leaving ₹30,000/mo plus ₹20 Lakh down payment free to compound in SIPs.',
      'Renting gives job mobility and zero maintenance/society sinking fund surprises.',
    ],
  },
  guideRight: {
    title: 'When Buying a Home Still Makes Complete Sense',
    points: [
      'When you plan to live in the same city for 10+ years and value emotional security and customization.',
      'When property price is under 4x–5x your annual household income and EMI stays below 35% of take-home pay.',
      'When buying in a high-growth Tier-2 city or corridor with 8%+ long-term appreciation potential.',
    ],
  },
  howToName: 'How to Compare Buying vs Renting a Home in India',
  howToSteps: [
    { name: 'Enter Property & Home Loan Details', text: 'Set home price, down payment %, loan interest rate, and expected yearly property growth.' },
    { name: 'Enter Current Rent & SIP Return', text: 'Input monthly rent for a similar flat, expected annual rent hike %, and expected SIP return %.' },
    { name: 'Compare Net Wealth Verdict', text: 'Review future owned home value against the Rent + SIP portfolio over 15–25 years.' },
  ],
  faqs: [
    {
      q: 'What is a good rent-to-price ratio for buying a home in India?',
      a: 'If the property price is more than 25× to 30× the annual rent (rental yield below 3.5%), renting and investing the EMI difference in equity SIPs usually beats buying financially.',
    },
    {
      q: 'Does this calculator include down payment opportunity cost?',
      a: 'Yes! In the Renting scenario, the entire down payment plus 6% stamp duty cash is assumed to be invested from Day 1 alongside monthly (EMI − Rent) savings.',
    },
    {
      q: 'Should I decide purely on numbers?',
      a: 'Numbers protect you from becoming "house poor" under crushing EMIs, while family stability, kids’ schools, and emotional peace of mind should also weigh into your final choice.',
    },
  ],
  relatedSlugs: [
    'home-loan-emi-calculator',
    'sip-calculator',
    'rent-receipt-generator',
    'salary-in-hand-calculator',
    'lumpsum-calculator',
    'ppf-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function BuyVsRentCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <BuyVsRentCalculatorTool />
    </HardwareUtilityPage>
  );
}
