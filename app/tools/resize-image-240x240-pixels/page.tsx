import React from 'react';
import type { Metadata } from 'next';
import { ExactPixelToolPage } from '@/components/tool-ui/ExactPixelToolPage';

export const metadata: Metadata = {
  title: 'Resize Thumb Impression to 240x240 Pixels (20-50 KB JPG) | SizeSnap',
  description:
    'Convert your left thumb impression scan to exact 240×240 pixels (200 DPI, 20KB–50KB JPG) for IBPS, SBI, and government exam portals. 100% private.',
  keywords: [
    'resize image to 240x240 pixels',
    '240x240 pixel thumb impression converter',
    'ibps thumb impression resizer 240x240',
    'left thumb impression 20kb to 50kb',
  ],
  alternates: { canonical: 'https://www.sizesnap.in/tools/resize-image-240x240-pixels' },
  openGraph: {
    title: 'Resize Thumb Impression to 240×240 Pixels (20–50 KB) | SizeSnap',
    description: '1-click 240×240 px Left Thumb Impression converter for IBPS, SBI & Agniveer.',
    url: 'https://www.sizesnap.in/tools/resize-image-240x240-pixels',
    type: 'website',
  },
};

export default function Resize240x240Page() {
  return (
    <ExactPixelToolPage
      config={{
        slug: 'resize-image-240x240-pixels',
        title: 'Resize Image to 240×240 Pixels',
        h1: 'Resize Left Thumb Impression to 240 × 240 Pixels (20–50 KB)',
        subtitle:
          'Format a crisp 240 × 240 pixel square JPEG at 200 DPI (locked safely at 35 KB inside 20–50 KB) for IBPS, SBI, RRB, and Agniveer thumb impression uploads.',
        widthPx: 240,
        heightPx: 240,
        dpi: 200,
        targetKb: 35,
        kbRangeLabel: '20–50 KB Safe',
        badge: 'Thumb Impression Standard',
        usedFor: [
          'IBPS PO, Clerk, SO & RRB Left Thumb Impression (LTI)',
          'SBI PO & SBI Clerk Thumb Upload',
          'Agniveer Defence Portal Thumb Impression',
          'Square 240×240 px Exam Profile Uploads',
        ],
        tips: [
          'Stamp gently using blue or black ink pad on plain white unruled paper — avoid smudging ridges.',
          'Crop closely around the thumb impression so it fills the square frame clearly.',
          'Ensure file size stays between 20 KB and 50 KB in true JPG format.',
        ],
        relatedExams: [
          { label: 'IBPS & SBI Complete Pack', href: '/exams/ibps-bank-photo-signature-resizer' },
          { label: 'Agniveer Resizer', href: '/exams/agniveer-army-navy-airforce-photo-signature-resizer' },
        ],
        faqs: [
          {
            q: 'Which ink color works best for IBPS 240×240 thumb impression?',
            a: 'IBPS allows either blue or black stamp pad ink on clean white paper. Good daylight avoids dark gray shadows.',
          },
          {
            q: 'What is the file size limit for IBPS Left Thumb Impression?',
            a: 'JPG/JPEG format, strictly between 20 KB and 50 KB at 240 × 240 pixels (200 DPI).',
          },
        ],
      }}
    />
  );
}
