import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { UpiQrGeneratorTool } from '@/components/tool-ui/UpiQrGeneratorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'upi-qr-generator',
  breadcrumbName: 'UPI QR Code Generator',
  badgeText: 'NPCI Standard Payment QR Poster',
  trustBadge: 'Zero Fees • All UPI Apps',
  title: 'UPI QR Code Generator with Custom Amount – Free Printable Poster',
  metaTitle: 'Free UPI QR Code Generator with Custom Amount | SizeSnap',
  metaDescription:
    'Generate a printable UPI payment QR code with fixed custom amount, shop name, and invoice note for PhonePe, Google Pay, Paytm & BHIM. 100% free, zero commission.',
  keywords: [
    'upi qr code generator',
    'upi qr generator with amount',
    'custom amount upi qr code',
    'phonepe gpay paytm qr generator',
    'printable upi qr poster',
    'free upi payment qr code maker',
  ],
  intro:
    'Create a crisp, printable UPI payment QR code poster for your shop counter, tuition classes, freelance invoices, or events in seconds. Lock in a fixed Rupee (₹) amount or keep it open—works universally across Google Pay, PhonePe, Paytm, BHIM, Amazon Pay, and every Indian bank UPI app with 0% fees.',
  schemaName: 'SizeSnap Free UPI QR Code Generator with Custom Amount',
  schemaDescription:
    'Client-side NPCI-compliant UPI payment QR code generator supporting custom INR amounts, payee names, payment notes, and high-res printable PNG posters.',
  features: [
    {
      title: 'Fixed or Open Amount (₹)',
      desc: 'Pre-fill an exact Rupee amount so customers cannot make typing mistakes, or leave blank for open payments.',
    },
    {
      title: 'Printable Shop Standee PNG',
      desc: 'Downloads a clean 600×760 branded poster displaying your business name, UPI ID, and accepted UPI apps.',
    },
    {
      title: '100% Private & Zero Fees',
      desc: 'Generated completely inside your browser—payments go straight to your bank with zero middleman fees.',
    },
  ],
  guideHeading: 'How Shops & Freelancers Use Custom-Amount UPI QR Codes',
  guideLeft: {
    title: 'Important Compatibility Tip (RBI / NPCI)',
    points: [
      'Always test-scan your generated QR code with ₹1 from a friend’s phone before printing posters in bulk.',
      'Standard UPI apps (GPay, PhonePe, Paytm, BHIM) support up to ₹2,000 from gallery QR uploads and higher limits via live camera scan.',
      'Double-check your UPI ID spelling (e.g. name@okicici, number@ybl, shop@paytm) because payments go directly to that VPA.',
    ],
  },
  guideRight: {
    title: 'Best Use Cases for Fixed-Amount QR Codes',
    points: [
      'Tuition fees, hostel rent, event entry tickets, and subscription renewals where every payer owes the exact same amount.',
      'Freelance PDF invoices—download the PNG and drop it directly on your bill.',
      'Small retail counters needing a clean laminated backup standee for PhonePe, GPay, and Paytm.',
    ],
  },
  howToName: 'How to Generate a Custom Amount UPI QR Code',
  howToSteps: [
    {
      name: 'Enter Your UPI ID & Business Name',
      text: 'Type your valid UPI VPA (containing @) and your shop or personal display name.',
    },
    {
      name: 'Add Optional Fixed Amount & Note',
      text: 'Enter a fixed INR amount (or leave empty for open amount) and an optional invoice note.',
    },
    {
      name: 'Download & Test Scan',
      text: 'Click "Download Printable PNG" to save your ready-to-print UPI poster or copy the UPI payment link.',
    },
  ],
  faqs: [
    {
      q: 'Does SizeSnap charge any fee or commission on UPI QR payments?',
      a: 'No! The QR code encodes the official NPCI upi://pay link directly with your UPI ID. Money goes straight from the customer’s bank to your bank with zero fees.',
    },
    {
      q: 'Will this UPI QR work with PhonePe, Google Pay, Paytm, and BHIM?',
      a: 'Yes! It follows the universal NPCI UPI linking specification supported by every UPI app in India.',
    },
    {
      q: 'Is my UPI ID saved on your server?',
      a: 'Never. The QR code and PNG poster are rendered 100% locally inside your browser canvas.',
    },
  ],
  relatedSlugs: [
    'qr-barcode-scanner',
    'wifi-qr-generator',
    'url-shortener',
    'sign-pdf',
    'image-to-pdf',
    'compress-image',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function UpiQrGeneratorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <UpiQrGeneratorTool />
    </HardwareUtilityPage>
  );
}
