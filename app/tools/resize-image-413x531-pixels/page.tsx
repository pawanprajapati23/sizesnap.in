import React from 'react';
import type { Metadata } from 'next';
import { ExactPixelToolPage } from '@/components/tool-ui/ExactPixelToolPage';

export const metadata: Metadata = {
  title: 'Resize Image to 413x531 Pixels (3.5x4.5 cm at 300 DPI Passport) | SizeSnap',
  description:
    'Convert any photo to exact 413×531 pixels (3.5×4.5 cm at 300 DPI, 50KB JPG) for passport, visa, SSC, Voter ID Form 6, and printing. 100% private.',
  keywords: [
    'resize image to 413x531 pixels',
    '413x531 pixel passport photo converter',
    '3.5x4.5 cm 300 dpi photo maker',
    'passport size photo 413x531 under 50kb',
  ],
  alternates: { canonical: 'https://www.sizesnap.in/tools/resize-image-413x531-pixels' },
  openGraph: {
    title: 'Resize Image to 413×531 Pixels (3.5×4.5 cm, 300 DPI) | SizeSnap',
    description: '1-click 413×531 px HD passport photo converter with 300 DPI & KB lock.',
    url: 'https://www.sizesnap.in/tools/resize-image-413x531-pixels',
    type: 'website',
  },
};

export default function Resize413x531Page() {
  return (
    <ExactPixelToolPage
      config={{
        slug: 'resize-image-413x531-pixels',
        title: 'Resize Image to 413×531 Pixels',
        h1: 'Resize Image to 413 × 531 Pixels (3.5 × 4.5 cm HD Passport)',
        subtitle:
          'Create sharp studio-grade 413 × 531 pixel passport photos (exact 3.5 × 4.5 cm at 300 DPI) locked under 50 KB JPG for Passport, Visa, Voter ID Form 6, and exam uploads.',
        widthPx: 413,
        heightPx: 531,
        dpi: 300,
        targetKb: 48,
        kbRangeLabel: 'Under 50 KB (300 DPI)',
        badge: '3.5 × 4.5 cm HD Standard',
        usedFor: [
          'Indian Passport & Schengen / UK Visa Size (35×45 mm)',
          'Voter ID Form 6 / NVSP (voters.eci.gov.in)',
          'UPSSSC PET, CUET, MPSC & TNPSC HD Passport Photos',
          'Cyber Cafe Printing at Exact 300 DPI (3.5×4.5 cm)',
        ],
        tips: [
          '413 × 531 px equals exactly 3.5 × 4.5 cm when printed at 300 DPI.',
          'Adjust the Target KB slider upward (e.g., 100–200 KB) if you want maximum print sharpness.',
          'Keep face upright with plain white background and both ears clearly visible.',
        ],
        relatedExams: [
          { label: 'Voter ID Form 6 Resizer', href: '/exams/voter-id-form-6-nvsp-photo-resizer' },
          { label: 'Passport & Visa Photo Resizer', href: '/exams/indian-passport-seva-visa-photo-resizer' },
          { label: 'Cyber Cafe 4×6 Sheet Maker', href: '/tools/cyber-cafe-passport-photo-maker' },
        ],
        faqs: [
          {
            q: 'Is 413×531 pixels equal to 3.5×4.5 cm?',
            a: 'Yes! At standard 300 DPI print resolution, 3.5 cm equals 413 pixels and 4.5 cm equals 531 pixels.',
          },
          {
            q: 'Can I increase the file size beyond 50 KB for printing?',
            a: 'Yes — simply uncheck Target KB Lock or raise the KB target inside the controls to download a crisp high-resolution print JPEG.',
          },
        ],
      }}
    />
  );
}
