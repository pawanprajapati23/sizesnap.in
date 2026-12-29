import React from 'react';
import type { Metadata } from 'next';
import { ExactPixelToolPage } from '@/components/tool-ui/ExactPixelToolPage';

export const metadata: Metadata = {
  title: 'Resize Signature to 140x60 Pixels Online Free (10-20 KB JPG) | SizeSnap',
  description:
    'Convert your signature photo to exact 140×60 pixels (200 DPI, 10KB–20KB JPG) for IBPS, SBI, SSC, India Post GDS, and HSSC CET applications. 100% private.',
  keywords: [
    'resize image to 140x60 pixels',
    '140x60 pixel signature converter',
    'ibps signature 140x60 10kb to 20kb',
    '140 x 60 pixels signature online',
    'ssc gds signature resizer 140x60',
  ],
  alternates: { canonical: 'https://www.sizesnap.in/tools/resize-image-140x60-pixels' },
  openGraph: {
    title: 'Resize Signature to 140×60 Pixels (10–20 KB JPG) | SizeSnap',
    description: '1-click 140×60 px signature converter locked safely inside 10KB–20KB JPG.',
    url: 'https://www.sizesnap.in/tools/resize-image-140x60-pixels',
    type: 'website',
  },
};

export default function Resize140x60Page() {
  return (
    <ExactPixelToolPage
      config={{
        slug: 'resize-image-140x60-pixels',
        title: 'Resize Signature to 140×60 Pixels',
        h1: 'Resize Signature to 140 × 60 Pixels Online (10–20 KB JPG)',
        subtitle:
          'Convert any mobile-clicked signature to exact 140 × 60 pixels at 200 DPI and lock it cleanly at 15 KB (strictly inside 10–20 KB JPG) for IBPS, SBI, SSC, GDS, and HSSC portals.',
        widthPx: 140,
        heightPx: 60,
        dpi: 200,
        targetKb: 15,
        kbRangeLabel: '10–20 KB Safe',
        badge: 'Signature Standard',
        usedFor: [
          'IBPS PO / Clerk / RRB Signature Upload',
          'SBI PO & SBI Clerk Application Signature',
          'India Post GDS (140×60 px) Signature',
          'HSSC CET Haryana & State Bank Exams',
        ],
        tips: [
          'Sign on plain unruled white paper using a black ink pen (avoid CAPITAL block letters).',
          'Crop tightly around your signature before resizing so it stays sharp at 140×60 px.',
          'Keep final file size between 12 KB and 18 KB to satisfy strict 10–20 KB validation.',
        ],
        relatedExams: [
          { label: 'IBPS & SBI Complete Pack', href: '/exams/ibps-bank-photo-signature-resizer' },
          { label: 'India Post GDS Resizer', href: '/exams/india-post-gds-photo-signature-resizer' },
          { label: 'SSC Signature Resizer', href: '/exams/ssc-photo-signature-resizer' },
        ],
        faqs: [
          {
            q: 'Why does my 140×60 pixel signature drop below 10 KB?',
            a: 'Tiny pixel dimensions naturally produce small 3–6 KB JPEGs. SizeSnap automatically targets 15 KB safely so your signature clears the 10 KB minimum check.',
          },
          {
            q: 'Can I sign in CAPITAL letters for IBPS or SSC?',
            a: 'No! Signatures in block/capital letters are strictly rejected by IBPS, SBI, and SSC notifications.',
          },
        ],
      }}
    />
  );
}
