import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { GoldJewelleryCalculatorTool } from '@/components/tool-ui/GoldJewelleryCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'gold-jewellery-price-calculator',
  breadcrumbName: 'Gold Jewellery Price Calculator',
  badgeText: '24K / 22K / 18K + 3% GST',
  trustBadge: 'Verify Any Jeweller Bill',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Indian Finance Calculators',
  title: 'Gold Jewellery Price, Making Charges & 3% GST Calculator',
  metaTitle: 'Gold Jewellery Price Calculator India — 22K Making & 3% GST',
  metaDescription:
    'Verify your gold jeweller bill instantly. Calculate 24K, 22K (916), 18K & 14K gold jewellery price with making charges (% or ₹/gram) and exact 3% GST.',
  keywords: [
    'gold jewellery price calculator',
    '22k gold making charges calculator',
    'gold bill calculator with 3 percent gst',
    '916 gold rate calculator india',
    'jewellery price calculator per gram',
  ],
  intro:
    'Never overpay at a jewellery showroom again. Enter today’s 24K gold rate, select 22K (916) or 18K purity, add weight and making charges (% or ₹/gram), and verify the exact final bill including 3% Indian GST.',
  schemaName: 'SizeSnap Gold Jewellery Price & GST Calculator',
  schemaDescription:
    'Free online Indian gold jewellery bill calculator computing 24K/22K/18K/14K purity rates, making charges, stone cost, and 3% GST.',
  features: [
    {
      title: '24K, 22K (916), 18K & 14K Purity',
      desc: 'Auto-converts 24K per-10g market rate into exact per-gram purity rate for 916 hallmark or diamond jewellery.',
    },
    {
      title: '% or Flat ₹/Gram Making Charges',
      desc: 'Compare percentage-based making charges (e.g., 12%) against flat ₹/gram quotes to negotiate better deals.',
    },
    {
      title: 'Exact 3% Indian Jewellery GST',
      desc: 'Applies official 3% GST on total taxable value (Gold + Making Charges + Stones) just like showroom invoices.',
    },
  ],
  guideHeading: 'Smart Gold Jewellery Buying Checklist in India',
  guideLeft: {
    title: 'How Jewellers Calculate Your Final Bill',
    points: [
      'Gold Value = (Weight in Grams) × (Purity Rate per Gram, e.g., 22K = 91.67% of 24K).',
      'Making Charges are added either as a percentage of gold value (typically 8%–18%) or a flat ₹450–₹900 per gram.',
      '3% GST is legally applied on the sum of Gold Value + Making Charges (not 18%).',
    ],
  },
  guideRight: {
    title: 'How to Save Thousands on Gold Purchases',
    points: [
      'Always check the 6-character alphanumeric BIS HUID Hallmark code on the jewellery via the BIS Care app.',
      'Ensure stone or pearl weight is subtracted from gross weight—never pay gold price for non-gold stones.',
      'Negotiate making charges down from percentage (%) to a fixed ₹/gram rate when gold prices are high.',
    ],
  },
  howToName: 'How to Calculate Gold Jewellery Final Bill Online',
  howToSteps: [
    { name: 'Enter Today’s 24K Rate & Weight', text: 'Type the city 24K gold rate per 10 grams and the net gold weight in grams.' },
    { name: 'Pick Gold Purity', text: 'Select 22K (916) for traditional jewellery, 18K for studded jewellery, or 24K for coins.' },
    { name: 'Add Making Charges', text: 'Enter making charges as % or ₹/g and optional stone/HUID fee.' },
    { name: 'Verify Final Bill with 3% GST', text: 'Compare our itemized breakup against your jeweller’s quote before paying.' },
  ],
  faqs: [
    {
      q: 'What is the GST rate on gold jewellery in India?',
      a: 'Gold bullion and gold jewellery attract a flat 3% GST (1.5% CGST + 1.5% SGST) on the total invoice value including making charges.',
    },
    {
      q: 'What does 916 Hallmark gold mean?',
      a: '916 Hallmark stands for 22-Karat gold, meaning 91.6% pure gold mixed with 8.4% strengthening alloys like copper or silver so ornaments keep their shape.',
    },
    {
      q: 'Is percentage making charge or ₹/gram making charge cheaper?',
      a: 'When gold prices are high (₹80,000+ per 10g), a flat ₹500–₹700/gram making charge is usually much cheaper than a 12%–15% making charge.',
    },
  ],
  relatedSlugs: [
    'gst-calculator',
    'gst-invoice-generator',
    'fd-calculator',
    'sip-calculator',
    'income-tax-calculator',
    'rd-calculator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function GoldJewelleryCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <GoldJewelleryCalculatorTool />
    </HardwareUtilityPage>
  );
}
