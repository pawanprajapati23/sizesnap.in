import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { GstCalculatorTool } from '@/components/tool-ui/GstCalculatorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'gst-calculator',
  breadcrumbName: 'GST Calculator India',
  badgeText: 'Goods & Services Tax',
  trustBadge: 'CGST + SGST & IGST Split',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related GST & Business Billing Tools',
  title: 'GST Calculator India — Add or Remove GST (CGST, SGST & IGST)',
  metaTitle: 'GST Calculator India Online — Inclusive & Exclusive CGST/SGST Split',
  metaDescription:
    'Free Indian GST Calculator for 3%, 5%, 12%, 18% & 28% slabs. Add GST (exclusive) or remove GST (reverse/inclusive) with instant CGST, SGST, and IGST breakdown.',
  keywords: [
    'gst calculator india',
    'reverse gst calculator',
    'gst inclusive to exclusive calculator',
    '18 percent gst calculator',
    'cgst sgst igst calculator online',
    'add remove gst online free',
  ],
  intro:
    'Calculate GST-exclusive or GST-inclusive (reverse GST) prices in seconds for all Indian GST slabs (0.25%, 3%, 5%, 12%, 18%, 28%, or custom). View exact CGST + SGST intra-state splits, IGST inter-state totals, and build a quick multi-item bill.',
  schemaName: 'SizeSnap Indian GST Calculator',
  schemaDescription:
    'Free online Indian GST calculator supporting GST exclusive and reverse inclusive modes, CGST/SGST/IGST splits, and multi-item totals.',
  features: [
    {
      title: 'Add & Reverse GST Modes',
      desc: 'Switch instantly between adding GST on base prices or extracting hidden GST from MRP/inclusive invoices.',
    },
    {
      title: 'Intra-State & Inter-State Split',
      desc: 'Automatic 50/50 CGST + SGST division for same-state billing or single IGST for cross-state sales.',
    },
    {
      title: 'Multi-Item Quick Bill',
      desc: 'Combine mixed-rate items (e.g., 5%, 12%, 18%) into a single consolidated taxable + GST summary.',
    },
  ],
  guideHeading: 'Indian GST Formula & Tax Slabs Explained',
  guideLeft: {
    title: 'Exact GST Formulas Used in India',
    points: [
      'Add GST (Exclusive): GST Amount = (Original Price × GST%) / 100. Final Total = Original Price + GST Amount.',
      'Remove GST (Inclusive): Net Price = Inclusive Amount / (1 + GST%/100). GST = Inclusive Amount − Net Price.',
      'Example (18% Reverse GST on ₹1,180): Net Price = 1180 / 1.18 = ₹1,000 and GST = ₹180 (₹90 CGST + ₹90 SGST).',
      'Always divide by (1 + Rate/100) for reverse GST—never simply subtract 18% of the MRP.',
    ],
  },
  guideRight: {
    title: 'Common Indian GST Rate Slabs',
    points: [
      '3% GST: Gold, silver, and precious jewellery (making charges typically attract 5% on job work).',
      '5% GST: Essential packaged foods, economy rail/air transport, small restaurants, and apparel under ₹1,000.',
      '12% GST: Processed foods, business-class hotels (budget tier), and certain medical devices.',
      '18% GST: IT/software services, electronics, consulting, SaaS, professional fees, and most commercial goods.',
      '28% GST: Luxury cars, air conditioners, cement, and demerit goods (often with Compensation Cess).',
    ],
  },
  howToName: 'How to Calculate Exclusive or Inclusive GST Online',
  howToSteps: [
    {
      name: 'Choose Add GST or Remove GST',
      text: 'Select "Add GST (Exclusive)" when quoting a base price, or "Remove GST (Inclusive)" to extract tax from MRP.',
    },
    {
      name: 'Select Intra-State or Inter-State Supply',
      text: 'Pick Intra-State for equal CGST + SGST splits, or Inter-State to display IGST.',
    },
    {
      name: 'Enter Amount & Click Your GST Slab',
      text: 'Type the rupee amount and tap 3%, 5%, 12%, 18%, 28%, or enter any custom rate.',
    },
    {
      name: 'Copy Breakdown or Generate Full PDF Invoice',
      text: 'Copy the formatted summary for WhatsApp/email or jump to our GST Invoice PDF Generator for a print-ready bill.',
    },
  ],
  faqs: [
    {
      q: 'How do I remove 18% GST from an inclusive bill amount?',
      a: 'Divide the GST-inclusive total by 1.18 to get the base taxable price. Subtract the base price from the total to find the exact 18% GST component. For example, on ₹11,800 inclusive, base price is ₹10,000 and GST is ₹1,800.',
    },
    {
      q: 'What is the difference between CGST, SGST, and IGST?',
      a: 'When buyer and seller are in the same Indian state (Intra-State), GST is split equally into Central GST (CGST) and State GST (SGST)—so 18% becomes 9% CGST + 9% SGST. When trading across different states (Inter-State), a single Integrated GST (IGST) of 18% is charged.',
    },
    {
      q: 'Can I generate a proper printable GST Invoice PDF after calculating?',
      a: 'Yes! Use our free GST Invoice Generator PDF tool linked below to create a complete A4 tax invoice with GSTIN, HSN/SAC codes, amount in words, and a scannable UPI payment QR code.',
    },
  ],
  relatedSlugs: [
    'gst-invoice-generator',
    'gold-jewellery-price-calculator',
    'income-tax-calculator',
    'salary-in-hand-calculator',
    'upi-qr-generator',
    'rent-receipt-generator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function GstCalculatorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <GstCalculatorTool />
    </HardwareUtilityPage>
  );
}
