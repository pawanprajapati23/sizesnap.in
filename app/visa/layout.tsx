import type { Metadata } from 'next';

export const metadata: Metadata = {
  keywords: [
    'visa photo resizer',
    'passport photo maker',
    'us visa ds-160 photo tool',
    '2x2 inch passport photo',
    '35x45mm passport photo maker',
    'dv lottery photo checker',
    '300 dpi photo converter',
    'schengen visa photo size',
    'ielts sat photo resizer',
  ],
  openGraph: {
    locale: 'en_US',
    siteName: 'SizeSnap Global Visa & Passport Photo Tools',
  },
};

export default function VisaSectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
