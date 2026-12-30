import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ExactKbPage } from '@/components/templates/ExactKbPage';

export const metadata: Metadata = {
  title: 'Compress Image to 50KB Online Free (50KB Photo Size) | SizeSnap',
  description:
    'Reduce passport photo size to exact 50KB online free (jpg50kb) for SSC, UPSC, Police, Agniveer & college admission forms. 100% private in-browser tool.',
  keywords: [
    'compress image to 50kb',
    '50kb photo size',
    'jpg50kb',
    'resize image to 50kb',
    'photo size 50kb',
    'reduce photo size to 50kb',
    'passport photo 50kb',
    'photo ko 50kb kaise kare',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/compress-image-to-50kb',
    languages: {
      'en-IN': 'https://www.sizesnap.in/tools/compress-image-to-50kb',
      'hi-IN': 'https://www.sizesnap.in/hi/tools/compress-image-to-50kb',
      'x-default': 'https://www.sizesnap.in/tools/compress-image-to-50kb',
    },
  },
  openGraph: {
    title: 'Compress Image to 50KB Online Free (50KB Photo Size) | SizeSnap',
    description:
      'Reduce passport photo size to exact 50KB online free for SSC, UPSC, Police & admission portals. 100% browser privacy.',
    url: 'https://www.sizesnap.in/tools/compress-image-to-50kb',
    siteName: 'SizeSnap',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compress Image to 50KB Online Free | SizeSnap',
    description:
      'Instant 50KB passport photo compressor for Indian govt exams and university forms.',
  },
};

const RELATED_SLUGS = [
  'reduce-image-size-in-kb',
  'compress-image-to-20kb',
  'compress-image-to-100kb',
  'resize-image-pixel',
  'compress-image',
];

const FAQS = [
  {
    q: 'How do I compress a passport photo to under 50KB without losing clarity?',
    a: 'Select your portrait photo in the SizeSnap uploader above. With target size set to 50KB, our browser engine strips camera metadata and tunes JPEG quantization tables so your face, eyes, and shoulders stay sharp under 50KB.',
  },
  {
    q: 'Photo ka size 50KB se kam kaise karein (50KB से कम फोटो साइज कैसे बनाएं)?',
    a: 'Apni passport photo upload karein—target pehle se 50KB par set hai. SizeSnap kuch hi seconds me bina face blur kiye photo ko 45KB–50KB ke beech resize kar dega, jise aap seedha SSC, Police, ya Passport form me upload kar sakte hain.',
  },
  {
    q: 'Which exams and ID portals mandate a 50KB maximum limit for photographs?',
    a: 'SSC CGL/CHSL/MTS/GD (20KB–50KB), IBPS & SBI Bank exams (20KB–50KB), UP Police & State Police Bharti (20KB–50KB), NSDL/UTIITSL PAN Card (under 50KB), and Agniveer recruitment portals all rely on a 50KB ceiling.',
  },
  {
    q: 'What pixel dimensions work best at 50KB for passport photos?',
    a: 'Standard Indian passport proportions of 3.5 cm × 4.5 cm (roughly 275 × 355 px at 200 DPI, or 413 × 531 px at 300 DPI) compress cleanly to 35KB–48KB with studio-grade clarity.',
  },
  {
    q: 'Does SizeSnap store my personal passport photo on any server?',
    a: 'No. Compression runs 100% locally on your device RAM via HTML5 Canvas. No photos ever leave your phone or computer.',
  },
];

export default function CompressTo50kbPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'Compress to 50KB', url: '/tools/compress-image-to-50kb' },
  ];

  const articleHtml = (
    <div className="space-y-6 text-gray-700 leading-relaxed text-sm">
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">
          50KB Passport Photo Compression for Govt Forms &amp; University Admissions
        </h2>
        <p className="mb-3">
          Across India, <strong>20 KB to 50 KB</strong> is the universal standard for candidate passport photographs on recruitment and scholarship portals. Studio JPEGs and smartphone selfies usually range from 1.5 MB to 6 MB, triggering immediate upload errors when applying on SSC, IBPS, State PSC, or university admission websites.
        </p>
        <p>
          At <strong>50 KB</strong>, you have plenty of headroom to preserve crisp facial features, clear ear visibility, and readable Name &amp; Date of Photo (DOP) strips—provided the compressor avoids aggressive downscaling. SizeSnap targets ~45KB–49KB automatically so your file stays safely inside the 20KB–50KB acceptance window.
        </p>
      </section>

      <section>
        <h3 className="text-base font-bold text-gray-900 mb-2.5">
          Major Portals Requiring Under 50KB Photos
        </h3>
        <div className="overflow-x-auto rounded border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 text-xs sm:text-sm text-left">
            <thead className="bg-gray-50 text-gray-800 font-semibold">
              <tr>
                <th className="py-2 px-3">Exam / Authority</th>
                <th className="py-2 px-3">File Size Rule</th>
                <th className="py-2 px-3">Dimensions / Format</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">SSC (CGL, CHSL, GD, MTS)</td>
                <td className="py-2 px-3 font-semibold text-emerald-700">20 KB – 50 KB</td>
                <td className="py-2 px-3">3.5 cm × 4.5 cm (JPG/JPEG)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">IBPS / SBI PO, Clerk &amp; SO</td>
                <td className="py-2 px-3 font-semibold text-emerald-700">20 KB – 50 KB</td>
                <td className="py-2 px-3">200 × 230 px (JPG)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">UP Police &amp; State Constable</td>
                <td className="py-2 px-3 font-semibold text-emerald-700">20 KB – 50 KB</td>
                <td className="py-2 px-3">3.5 cm × 4.5 cm (White/Light BG)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">PAN Card (NSDL / Protean)</td>
                <td className="py-2 px-3 font-semibold text-emerald-700">Under 50 KB</td>
                <td className="py-2 px-3">213 × 213 px @ 300 DPI</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">Indian Army / Airforce Agniveer</td>
                <td className="py-2 px-3 font-semibold text-emerald-700">10 KB – 50 KB</td>
                <td className="py-2 px-3">Passport size (JPG)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="p-4 rounded bg-gray-50 border border-gray-200 space-y-2 text-xs">
        <h3 className="font-bold text-gray-900 text-sm">3 Checks Before Uploading Your 50KB Photo</h3>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>Ensure both ears and full face are visible against a plain white or light-colored background.</li>
          <li>Never submit a PNG renamed to <code>.jpg</code>—use SizeSnap to export true JPEG encoding.</li>
          <li>Need a 3.5×4.5 cm crop or Name &amp; Date (DOP) strip too? Open our{' '}
            <Link prefetch={false} href="/tools/resize-image-3-5cm-4-5cm" className="text-[#414FA8] font-semibold underline">3.5×4.5 cm Resizer</Link> or{' '}
            <Link prefetch={false} href="/tools/add-name-and-date-on-photo" className="text-[#414FA8] font-semibold underline">Name &amp; Date Photo Maker</Link>.
          </li>
        </ul>
      </section>
    </div>
  );

  return (
    <ExactKbPage
      targetKb={50}
      title="Compress Image to 50KB Online"
      description="Reduce passport photo size to exactly 50KB for government job applications, admission forms, and university portals. Fast, secure, and 100% offline."
      breadcrumbs={breadcrumbs}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={articleHtml}
    />
  );
}
