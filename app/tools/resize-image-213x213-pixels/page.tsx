import React from 'react';
import type { Metadata } from 'next';
import { ExactPixelToolPage } from '@/components/tool-ui/ExactPixelToolPage';

export const metadata: Metadata = {
  title: 'Resize Image to 213x213 Pixels (300 DPI PAN Card Photo <30KB) | SizeSnap',
  description:
    'Convert your photo to exact 213×213 pixels at 300 DPI under 30 KB JPG for UTIITSL & NSDL/Protean PAN Card applications. 100% free & private browser tool.',
  keywords: [
    'resize image to 213x213 pixels',
    '213x213 pixel pan card photo converter',
    'utiitsl pan photo 213x213 300 dpi',
    'pan card photo under 30kb 213x213',
  ],
  alternates: { canonical: 'https://www.sizesnap.in/tools/resize-image-213x213-pixels' },
  openGraph: {
    title: 'Resize Image to 213×213 Pixels (300 DPI PAN Photo) | SizeSnap',
    description: '1-click 213×213 px, 300 DPI, under 30KB PAN card photo converter.',
    url: 'https://www.sizesnap.in/tools/resize-image-213x213-pixels',
    type: 'website',
  },
};

export default function Resize213x213Page() {
  return (
    <ExactPixelToolPage
      config={{
        slug: 'resize-image-213x213-pixels',
        title: 'Resize Image to 213×213 Pixels',
        h1: 'Resize Image to 213 × 213 Pixels (300 DPI PAN Card Photo)',
        subtitle:
          'Generate exact 213 × 213 pixel square photos with embedded 300 DPI JFIF header and locked under 30 KB JPG for UTIITSL and NSDL/Protean PAN Card portals.',
        widthPx: 213,
        heightPx: 213,
        dpi: 300,
        targetKb: 26,
        kbRangeLabel: 'Under 30 KB (300 DPI)',
        badge: 'PAN Card Standard',
        usedFor: [
          'UTIITSL New PAN & Correction Photo (213×213 px, 300 DPI)',
          'NSDL / Protean Online PAN Application',
          'Square 213×213 px Profile / Form Uploads',
        ],
        tips: [
          'UTIITSL strictly validates embedded 300 DPI metadata — SizeSnap automatically writes it into the JPEG header.',
          'Keep your face centered with a plain white or light solid background.',
          'Stay strictly under 30 KB JPG for UTIITSL PAN upload.',
        ],
        relatedExams: [
          { label: 'PAN Card Photo & Sign Resizer', href: '/exams/pan-card-nsdl-uti-photo-signature-resizer' },
          { label: 'PAN Card Tool Page', href: '/tools/pan-card-photo-resizer' },
        ],
        faqs: [
          {
            q: 'Does this tool actually set 300 DPI metadata inside the JPG?',
            a: 'Yes! SizeSnap injects the exact 300 DPI density bytes directly into the JFIF APP0 JPEG header so UTIITSL accepts it instantly.',
          },
          {
            q: 'What file size is safe for UTIITSL 213×213 PAN photos?',
            a: 'Keep it strictly under 30 KB (around 22–28 KB JPG). SizeSnap locks it safely at 26 KB by default.',
          },
        ],
      }}
    />
  );
}
