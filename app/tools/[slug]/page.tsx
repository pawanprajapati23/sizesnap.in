import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { EXAM_PRESETS, getExamBySlug } from '@/data/exam-presets';
import { TOOL_REDIRECT_MAP } from '@/data/tool-redirects';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (TOOL_REDIRECT_MAP[slug]) {
    return {
      title: 'Redirecting | SizeSnap',
      robots: { index: false, follow: true },
    };
  }
  const exam = getExamBySlug(slug);
  if (!exam) {
    return {
      title: 'Tool Not Found | SizeSnap',
      robots: { index: false, follow: false },
    };
  }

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
  const redirectTarget = TOOL_REDIRECT_MAP[slug];
  if (redirectTarget) {
    permanentRedirect(redirectTarget);
  }

  const exam = getExamBySlug(slug) || EXAM_PRESETS.find((e) => e.id === slug);
  if (!exam) notFound();

  permanentRedirect(`/exams/${exam.slug}`);
}
