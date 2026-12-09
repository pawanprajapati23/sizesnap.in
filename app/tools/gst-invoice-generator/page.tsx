import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { GstInvoiceGeneratorTool } from '@/components/tool-ui/GstInvoiceGeneratorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'gst-invoice-generator',
  breadcrumbName: 'GST Invoice Generator',
  badgeText: 'Business & Billing PDF',
  trustBadge: 'Free A4 PDF + UPI QR Code',
  applicationCategory: 'BusinessApplication',
  relatedHeading: 'Related Business & Finance Tools',
  title: 'Free GST Invoice & Bill Generator India (PDF + UPI QR)',
  metaTitle: 'Free GST Invoice Generator India — Download Tax Bill PDF',
  metaDescription:
    'Create professional Indian GST Tax Invoices with CGST, SGST, IGST, HSN/SAC codes, and an embedded UPI Payment QR Code. Download print-ready A4 PDF free.',
  keywords: [
    'gst invoice generator',
    'free gst bill maker online india',
    'gst tax invoice pdf generator',
    'invoice generator with upi qr code',
    'cgst sgst igst invoice maker',
  ],
  intro:
    'Generate clean, GST-compliant Indian tax invoices in seconds without sign-up or watermarks. Supports automatic CGST + SGST (intra-state) or IGST (inter-state) calculation, HSN/SAC codes, and an optional UPI payment QR code right on the downloaded PDF.',
  schemaName: 'SizeSnap Free GST Invoice Generator India',
  schemaDescription:
    'Browser-based Indian GST Tax Invoice generator with CGST/SGST/IGST math, HSN/SAC columns, and embedded UPI payment QR code PDF download.',
  features: [
    {
      title: 'CGST + SGST & IGST Auto-Split',
      desc: 'Switch between intra-state and inter-state supply in one click with 0%, 5%, 12%, 18%, and 28% GST slabs.',
    },
    {
      title: 'Built-In UPI Payment QR on PDF',
      desc: 'Add your UPI ID to automatically print a scannable exact-amount payment QR code on your invoice PDF.',
    },
    {
      title: 'Zero Watermark & 100% Private',
      desc: 'All business, GSTIN, and client details stay strictly on your device—no cloud login or database tracking.',
    },
  ],
  guideHeading: 'GST Invoice Rules & Billing Checklist for Indian Businesses',
  guideLeft: {
    title: 'Mandatory Fields on a Valid GST Tax Invoice',
    points: [
      'Supplier name, address, and 15-digit GSTIN along with unique consecutive Invoice Number and Date.',
      'Recipient name, billing address, and GSTIN (for B2B supplies where input tax credit is claimed).',
      'HSN (for goods) or SAC (for services) code, quantity, taxable value, and applicable GST rate per line item.',
      'Separate tax breakup showing CGST + SGST for same-state sales or IGST for inter-state sales.',
    ],
  },
  guideRight: {
    title: 'Get Paid Faster with UPI QR Invoices',
    points: [
      'Adding your Shop or Freelancer UPI ID embeds a pre-filled amount QR code on the bottom-left of the A4 invoice.',
      'Clients can scan directly via GPay, PhonePe, Paytm, or BHIM without typing bank IFSC or account numbers.',
      'Ideal for Indian shopkeepers, freelancers, consultants, tutors, and small service agencies.',
    ],
  },
  howToName: 'How to Create a GST Tax Invoice PDF Online',
  howToSteps: [
    { name: 'Enter Seller & Client Details', text: 'Fill in your business name, GSTIN, address, and your customer billing details.' },
    { name: 'Add Line Items & GST Slabs', text: 'Enter item descriptions, HSN/SAC codes, quantity, unit rate, and GST percentage.' },
    { name: 'Add UPI ID (Optional)', text: 'Type your UPI ID to embed an exact-amount scan-and-pay QR code on the invoice.' },
    { name: 'Download A4 Tax Invoice PDF', text: 'Click Download GST Invoice PDF to save a crisp, print-ready A4 PDF instantly.' },
  ],
  faqs: [
    {
      q: 'Is this GST invoice generator completely free with no watermark?',
      a: 'Yes! You can generate unlimited GST tax invoices and download print-ready A4 PDFs completely free without any SizeSnap watermark or account creation.',
    },
    {
      q: 'When should I use CGST + SGST vs IGST?',
      a: 'Use CGST + SGST when both the seller and buyer are in the same Indian state (e.g., 18% splits into 9% CGST + 9% SGST). Use IGST when selling to a customer in a different state.',
    },
    {
      q: 'Can I make a non-GST bill or freelance invoice here?',
      a: 'Yes! Simply leave the GSTIN fields blank and set the item GST % to 0% to generate a clean commercial bill or freelance invoice.',
    },
    {
      q: 'Is my client and billing data uploaded to any server?',
      a: 'No. The PDF and UPI QR code are generated 100% locally inside your web browser using client-side JavaScript.',
    },
  ],
  relatedSlugs: [
    'gst-calculator',
    'upi-qr-generator',
    'rent-receipt-generator',
    'salary-slip-generator',
    'sign-pdf',
    'protect-pdf',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function GstInvoiceGeneratorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <GstInvoiceGeneratorTool />
    </HardwareUtilityPage>
  );
}
