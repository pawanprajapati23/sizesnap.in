import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { RentReceiptGeneratorTool } from '@/components/tool-ui/RentReceiptGeneratorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'rent-receipt-generator',
  breadcrumbName: 'HRA Rent Receipt Generator',
  badgeText: 'HRA Income Tax Proof',
  trustBadge: '3 Receipts/Page + Revenue Stamp Box',
  applicationCategory: 'FinanceApplication',
  relatedHeading: 'Related Tax & Salary Tools',
  title: 'Free Rent Receipt Generator Online (HRA Tax Proof PDF)',
  metaTitle: 'Rent Receipt Generator Online India — Free HRA Proof PDF',
  metaDescription:
    'Generate monthly HRA rent receipts in A4 PDF with Landlord PAN and ₹1 Revenue Stamp box for Indian Income Tax & HR submission. 100% free & private.',
  keywords: [
    'rent receipt generator',
    'hra rent receipt pdf online',
    'house rent receipt format india',
    'free monthly rent receipt maker',
    'hra tax proof generator',
  ],
  intro:
    'Create print-ready monthly House Rent Receipts in seconds for HRA (House Rent Allowance) tax exemption proof. Automatically generates up to 24 monthly receipts cleanly formatted 3-per-A4-page with a Landlord PAN field and ₹1 Revenue Stamp box.',
  schemaName: 'SizeSnap HRA Rent Receipt Generator',
  schemaDescription:
    'Free online Indian HRA Rent Receipt PDF generator with landlord PAN check, multi-month date range, and revenue stamp signature box.',
  features: [
    {
      title: 'Multi-Month Bulk PDF',
      desc: 'Select From Month and To Month (e.g., April to March) to generate all 12 monthly receipts in one A4 PDF.',
    },
    {
      title: 'Landlord PAN & ₹1 Stamp Box',
      desc: 'Includes automatic ₹1,00,000/year PAN requirement alert and a dedicated dashed box for a ₹1 revenue stamp.',
    },
    {
      title: '100% Private Local Generation',
      desc: 'Your landlord PAN, address, and rent amount never leave your browser.',
    },
  ],
  guideHeading: 'Indian HRA Rent Receipt Rules You Must Know',
  guideLeft: {
    title: 'When Is Landlord PAN Mandatory?',
    points: [
      'If your annual house rent exceeds ₹1,00,000 (more than ₹8,333/month), quoting your Landlord’s PAN is mandatory for HRA exemption.',
      'If your landlord does not have a PAN, obtain a signed declaration form along with Form 60.',
      'Rent receipts are valid for HRA claims under the Old Tax Regime (Section 10(13A)).',
    ],
  },
  guideRight: {
    title: 'Revenue Stamp & Payment Proof Tips',
    points: [
      'Affix a ₹1 Revenue Stamp on each receipt if rent above ₹5,000 was paid in cash (available at any post office or stationery shop).',
      'For UPI / NEFT / Bank Transfer rent payments, keep bank statements alongside signed receipts for smooth HR verification.',
      'Never forget to get the landlord’s physical signature across the signature/stamp area before uploading.',
    ],
  },
  howToName: 'How to Generate HRA Rent Receipts PDF Online',
  howToSteps: [
    { name: 'Enter Tenant & Rent Amount', text: 'Type your employee name and monthly rent paid in Rupees.' },
    { name: 'Add Landlord Name, PAN & Address', text: 'Fill in your landlord details and the full rented property address.' },
    { name: 'Choose Month Range', text: 'Select From Month and To Month to generate all required monthly receipts at once.' },
    { name: 'Download & Print A4 PDF', text: 'Download the A4 PDF, print it, and get your landlord’s signature before HR submission.' },
  ],
  faqs: [
    {
      q: 'Can I claim HRA if I pay rent to my parents?',
      a: 'Yes, salaried individuals can claim HRA by paying genuine monthly rent to parents who own the house, provided the rent is actually transferred via bank/UPI and declared in the parents’ income tax return.',
    },
    {
      q: 'Is a ₹1 revenue stamp compulsory on rent receipts?',
      a: 'A ₹1 revenue stamp is legally required on receipts when cash payment exceeds ₹5,000. For online bank/UPI transfers it is optional, though many HR portals still prefer it.',
    },
    {
      q: 'Can I claim HRA under the New Tax Regime?',
      a: 'No. Section 10(13A) HRA exemption is only available under the Old Tax Regime. Use our In-Hand Salary Calculator to compare New vs Old Regime.',
    },
  ],
  relatedSlugs: [
    'salary-in-hand-calculator',
    'salary-slip-generator',
    'gst-invoice-generator',
    'buy-vs-rent-calculator',
    'sign-pdf',
    'merge-pdf',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function RentReceiptGeneratorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <RentReceiptGeneratorTool />
    </HardwareUtilityPage>
  );
}
