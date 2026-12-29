import React from 'react';
import type { Metadata } from 'next';
import { ExactPixelToolPage } from '@/components/tool-ui/ExactPixelToolPage';

export const metadata: Metadata = {
  title: 'Resize Image to 200x230 Pixels Online Free (20-50 KB JPG) | SizeSnap',
  description:
    'Convert any photo to exact 200×230 pixels (200 DPI, 20KB–50KB JPG) for IBPS PO/Clerk, SBI, RBI, and HSSC CET applications. 100% free & private browser tool.',
  keywords: [
    'resize image to 200x230 pixels',
    '200x230 pixel photo converter',
    'ibps photo resizer 200x230',
    'sbi photo 200x230 20kb to 50kb',
    '200 x 230 pixels jpg converter',
  ],
  alternates: { canonical: 'https://www.sizesnap.in/tools/resize-image-200x230-pixels' },
  openGraph: {
    title: 'Resize Image to 200×230 Pixels (20–50 KB JPG) | SizeSnap',
    description: '1-click 200×230 px passport photo converter locked inside 20KB–50KB for IBPS, SBI & HSSC.',
    url: 'https://www.sizesnap.in/tools/resize-image-200x230-pixels',
    type: 'website',
  },
};

export default function Resize200x230Page() {
  return (
    <ExactPixelToolPage
      config={{
        slug: 'resize-image-200x230-pixels',
        title: 'Resize Image to 200×230 Pixels',
        h1: 'Resize Image to 200 × 230 Pixels Online (20–50 KB JPG)',
        subtitle:
          'Instantly convert any mobile photo to exact 200 × 230 pixels at 200 DPI and lock it under 40 KB (safely inside 20–50 KB) for IBPS PO/Clerk, SBI, RRB Bank, and HSSC CET forms.',
        widthPx: 200,
        heightPx: 230,
        dpi: 200,
        targetKb: 40,
        kbRangeLabel: '20–50 KB Safe',
        badge: 'Banking Photo Standard',
        usedFor: [
          'IBPS PO, Clerk, SO & RRB Banking Passport Photo',
          'SBI PO, SBI Clerk & RBI Assistant Forms',
          'HSSC CET Haryana Group C & Group D Photos',
          'Insurance Exams (LIC AAO, NIACL, UIIC)',
        ],
        tips: [
          'Stand against a plain white or light wall with even lighting before clicking.',
          'Crop closely around head and shoulders so face fills ~70–80% of the 200×230 frame.',
          'Always keep the final JPG between 25 KB and 45 KB — well inside the 20–50 KB cap.',
        ],
        relatedExams: [
          { label: 'IBPS & SBI Complete Pack', href: '/exams/ibps-bank-photo-signature-resizer' },
          { label: 'HSSC CET Haryana Resizer', href: '/exams/hssc-cet-haryana-photo-signature-resizer' },
        ],
        faqs: [
          {
            q: 'What is the ideal file size for a 200×230 pixel IBPS or SBI photo?',
            a: 'IBPS and SBI strictly accept JPG files between 20 KB and 50 KB. Locking to 40 KB ensures clear quality without hitting the 50 KB limit.',
          },
          {
            q: 'Does this 200×230 px converter upload my photo to any server?',
            a: 'No. Everything runs locally inside your browser using HTML5 Canvas, keeping your photo 100% private.',
          },
        ],
      }}
    />
  );
}
