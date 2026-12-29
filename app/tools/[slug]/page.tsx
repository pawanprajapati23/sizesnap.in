import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EXAM_PRESETS, getExamBySlug } from '@/data/exam-presets';
import { ExamPhotoResizer } from '@/components/tool-ui/ExamPhotoResizer';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exam = getExamBySlug(slug) || EXAM_PRESETS.find((e) => e.slug.includes(slug) || slug.includes(e.id));
  if (!exam) return { title: 'Exam Resizer Not Found | SizeSnap' };

  return {
    title: exam.metaTitle,
    description: exam.metaDescription,
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: `https://www.sizesnap.in/exams/${exam.slug}`,
    },
  };
}

export default async function LegacyToolRedirectOrExamPage({ params }: Props) {
  const { slug } = await params;
  const exam = getExamBySlug(slug) || EXAM_PRESETS.find((e) => e.slug.includes(slug) || slug.includes(e.id));
  if (!exam) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />

      <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="hover:text-[#414FA8] font-medium transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <Link prefetch={false} href="/exams" className="hover:text-[#414FA8] font-medium transition-colors">Govt Exams</Link>
          <ChevronRight className="h-3 w-3 text-gray-400" />
          <span className="text-gray-800 font-semibold">{exam.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#EEF1FB] text-[#414FA8]">
                  {exam.badge}
                </span>
                <span className="text-xs text-gray-500">{exam.authority}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                {exam.name}
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                {exam.summary}
              </p>
            </div>

            <ExamPhotoResizer exam={exam} />
          </div>

          <div className="w-full lg:col-span-4 xl:col-span-3 space-y-5">
            <div className="bg-white p-4 rounded-[4px] border border-gray-200 shadow-xs space-y-3">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2">
                Popular Exams Covered
              </h3>
              <ul className="space-y-1.5 text-xs text-gray-700">
                {exam.popularFor.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
