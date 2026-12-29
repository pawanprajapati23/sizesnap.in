import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { JpgToPdfUnderKbPage } from '@/components/templates/JpgToPdfUnderKbPage';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'JPG to PDF 150 KB Converter Online Free — Image to PDF Under 150KB',
  description:
    'Convert JPG or PNG image to PDF under 150 KB free in 1 click (photo to pdf 150 kb). Sharp text for marksheets, caste/income certificates & govt forms. No upload.',
  keywords: [
    'jpg to pdf 150 kb',
    'image to pdf 150 kb',
    'jpg to pdf 150 kb converter',
    'photo to pdf 150 kb',
    'jpg to pdf under 150kb',
    'convert jpg to pdf 150 kb online',
    'jpg to pdf under 150 kb',
    'jpeg to pdf under 150 kb',
    'convert image to pdf under 150kb',
  ],
  alternates: {
    canonical: 'https://www.sizesnap.in/tools/jpg-to-pdf-under-150kb',
  },
  openGraph: {
    title: 'JPG to PDF 150 KB Converter Online Free — Image to PDF Under 150KB | SizeSnap',
    description:
      'Convert JPG/JPEG photos and scanned certificates to clear PDF strictly under 150 KB online free with 100% browser privacy.',
    url: 'https://www.sizesnap.in/tools/jpg-to-pdf-under-150kb',
    type: 'website',
  },
};

const RELATED_SLUGS = [
  'jpg-to-pdf-under-200kb',
  'compress-pdf-140kb',
  'compress-pdf-100kb',
  'compress-pdf-200kb',
  'document-scanner',
  'id-card-front-back-merger',
];

const FAQS = [
  {
    q: 'How to convert JPG to PDF under 150 KB online for free?',
    a: 'Upload your JPG, JPEG, or PNG certificate photo into SizeSnap. Target size is preset to under 150 KB. Click "Convert to PDF" and download your lightweight PDF in seconds.',
  },
  {
    q: 'JPG photo ko PDF me 150 KB se kam kaise banayein (150KB से कम PDF कैसे बनाएं)?',
    a: 'SizeSnap par apni photo ya document select karein. Tool automatically file size ko 150 KB ke andar optimize karega bina text quality kharab kiye. "Convert to PDF" par click karke turant download karein.',
  },
  {
    q: 'Will my marksheet details remain legible under 150 KB?',
    a: 'Yes! SizeSnap protects sharp typographic details including marks, roll numbers, board seals, and signatures, while eliminating unneeded metadata.',
  },
  {
    q: 'Can I combine two sides of Aadhaar or multiple certificates into one 150KB PDF?',
    a: 'Yes. Select multiple JPG/PNG images in the converter above, reorder them if needed, and export a single multi-page PDF kept strictly under 150 KB.',
  },
  {
    q: 'Is my data secure?',
    a: '100% secure. Everything runs locally in your browser. No files are uploaded to any server or third-party storage.',
  },
];

export default function JpgToPdfUnder150KbPage() {
  return (
    <JpgToPdfUnderKbPage
      targetKb={150}
      title="JPG to PDF 150 KB Converter — Convert Image to PDF Under 150KB Free"
      description="Convert JPG, JPEG, and PNG photos into an official PDF strictly under 150 KB online free. Ideal image to PDF 150 KB converter for marksheets, certificates, and govt application portals."
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'PDF Tools', url: '/pdf-tools' },
        { name: 'JPG to PDF 150 KB', url: '/tools/jpg-to-pdf-under-150kb' },
      ]}
      relatedSlugs={RELATED_SLUGS}
      faqs={FAQS}
      articleHtml={
        <div className="space-y-6">
          <section>
            <h2 className="text-base sm:text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-2.5">
              Online JPG to PDF 150 KB Converter for Marksheets &amp; Certificates
            </h2>
            <p className="mb-2.5">
              State counseling boards, apprenticeship portals (NAPS/NATS), university verification forms, and scholarship applications routinely mandate PDF documents strictly under <strong>150 KB</strong>. Taking a photo of your 10th/12th marksheet or caste/income certificate with a mobile phone produces a 3MB–5MB JPEG, which converts to a massive PDF by default.
            </p>
            <p>
              SizeSnap&apos;s <strong>Photo to PDF 150 KB Converter</strong> automatically downsamples oversized camera dimensions to clean A4 scan proportions while optimizing embedded JPEG compression tables—keeping your final PDF safely between <strong>115 KB and 148 KB</strong> with crisp text and readable stamps.
            </p>
          </section>

          <section className="bg-[#F8FAFC] border border-slate-200 rounded p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#414FA8]" />
              How to Convert JPG to PDF 150 KB Online (4 Quick Steps)
            </h3>
            <ol className="list-decimal pl-5 space-y-1.5 text-gray-700">
              <li><strong>Upload Photo(s):</strong> Select one or multiple JPG, JPEG, or PNG images above.</li>
              <li><strong>150 KB Cap Pre-Set:</strong> Output limit is locked strictly under <strong>150 KB</strong> automatically.</li>
              <li><strong>Choose Layout:</strong> Keep A4 fit so marksheets and certificates look clean when printed.</li>
              <li><strong>Convert &amp; Download:</strong> Click Convert to PDF and save your ready-to-upload 150KB PDF instantly.</li>
            </ol>
          </section>

          <section className="text-xs sm:text-sm bg-indigo-50/50 border border-indigo-100 rounded p-3.5 text-gray-700">
            <strong>Hindi Quick Guide (JPG से 150 KB से कम PDF कैसे बनाएं):</strong> ऊपर अपना डॉक्यूमेंट या मार्कशीट फोटो चुनें — टार्गेट साइज पहले से <strong>150 KB</strong> पर सेट है। Convert पर क्लिक करते ही साफ़ और पढ़ने योग्य PDF बिना सर्वर अपलोड के तुरंत डाउनलोड हो जाएगी। अगर आपको 140 KB या 100 KB चाहिए तो{' '}
            <Link prefetch={false} href="/tools/compress-pdf-140kb" className="text-[#414FA8] font-semibold underline">
              140KB PDF Tool
            </Link>{' '}
            या{' '}
            <Link prefetch={false} href="/tools/jpg-to-pdf-under-100kb" className="text-[#414FA8] font-semibold underline">
              JPG to PDF 100KB
            </Link>{' '}
            का उपयोग करें।
          </section>

          <section className="bg-[#F8FAFC] border border-slate-200 rounded p-4 space-y-2 text-xs">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#414FA8]" />
              Pro Tips for Crisp Under-150KB Certificate PDFs
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li>Take photos in bright daylight without phone shadows over the document text.</li>
              <li>Crop out wooden tables or bedsheets around your certificate first using our{' '}
                <Link prefetch={false} href="/tools/document-scanner" className="text-[#414FA8] font-semibold underline">Document Scanner</Link>.
              </li>
              <li>Need a slightly tighter 140KB cap or larger 500KB limit? Switch to{' '}
                <Link prefetch={false} href="/tools/compress-pdf-140kb" className="text-[#414FA8] font-semibold underline inline-flex items-center gap-0.5">
                  Compress PDF to 140KB <ArrowRight className="h-3 w-3" />
                </Link>{' '}or{' '}
                <Link prefetch={false} href="/tools/jpg-to-pdf-under-500kb" className="text-[#414FA8] font-semibold underline">
                  JPG to PDF 500KB
                </Link>.
              </li>
            </ul>
          </section>

          <section className="bg-emerald-50/60 border border-emerald-200 rounded p-3.5 flex items-start gap-2.5 text-xs text-emerald-950">
            <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
            <span>
              <strong>100% Browser Privacy:</strong> Your Aadhaar, PAN, income certificates, and academic marksheets never leave your device.
            </span>
          </section>
        </div>
      }
    />
  );
}
