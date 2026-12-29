import React from 'react';
import type { Metadata } from 'next';
import { ExactPixelToolPage } from '@/components/tool-ui/ExactPixelToolPage';

export const metadata: Metadata = {
  title: 'Resize Handwritten Declaration to 800x400 Pixels (50-100 KB) | SizeSnap',
  description:
    'Resize IBPS & SBI handwritten declaration to exact 800×400 pixels (200 DPI, 50KB–100KB JPG) online free. Instant browser-private converter.',
  keywords: [
    'resize image to 800x400 pixels',
    '800x400 pixel handwritten declaration converter',
    'ibps handwritten declaration resizer 800x400',
    'sbi declaration 50kb to 100kb',
  ],
  alternates: { canonical: 'https://www.sizesnap.in/tools/resize-image-800x400-pixels' },
  openGraph: {
    title: 'Resize Handwritten Declaration to 800×400 Pixels (50–100 KB) | SizeSnap',
    description: '1-click 800×400 px IBPS/SBI handwritten declaration resizer locked between 50KB–100KB.',
    url: 'https://www.sizesnap.in/tools/resize-image-800x400-pixels',
    type: 'website',
  },
};

export default function Resize800x400Page() {
  return (
    <ExactPixelToolPage
      config={{
        slug: 'resize-image-800x400-pixels',
        title: 'Resize Image to 800×400 Pixels',
        h1: 'Resize Handwritten Declaration to 800 × 400 Pixels (50–100 KB)',
        subtitle:
          'Convert your scanned handwritten declaration into exact 800 × 400 pixels at 200 DPI and lock it cleanly at 75 KB (strictly inside 50–100 KB JPG) for IBPS PO/Clerk, RRB, and SBI forms.',
        widthPx: 800,
        heightPx: 400,
        dpi: 200,
        targetKb: 75,
        kbRangeLabel: '50–100 KB Safe',
        badge: 'Bank Declaration Standard',
        usedFor: [
          'IBPS PO, Clerk, SO & RRB Handwritten Declaration',
          'SBI PO & SBI Clerk Declaration Upload',
          'RBI, NABARD & Insurance Exam Declarations',
        ],
        tips: [
          'Write the declaration strictly in your own handwriting with black ink on plain white paper.',
          'Never write in CAPITAL letters or submit a typed/printed declaration.',
          'Keep the text crisp and centered inside the 800×400 px frame (50–100 KB JPG).',
        ],
        relatedExams: [
          { label: 'IBPS & SBI Complete Pack', href: '/exams/ibps-bank-photo-signature-resizer' },
          { label: 'Handwritten Declaration Tool', href: '/tools/handwritten-declaration-resizer' },
        ],
        faqs: [
          {
            q: 'What is the exact file size for IBPS handwritten declaration?',
            a: 'IBPS requires the scanned handwritten declaration in JPG/JPEG format at 800 × 400 pixels (200 DPI), strictly between 50 KB and 100 KB.',
          },
          {
            q: 'Can I write the declaration using blue ink?',
            a: 'Official IBPS/SBI guidelines specify black ink on clean white paper for best legibility and zero rejection risk.',
          },
        ],
      }}
    />
  );
}
