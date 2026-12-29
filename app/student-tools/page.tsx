import React from 'react';
import Link from 'next/link';
import { CategoryHubPage } from '@/components/templates/CategoryHubPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Student Tools & Calculators | SizeSnap',
  description:
    'A suite of free online tools for students, including CGPA calculators, attendance trackers, percentage converters, and study planners.',
  alternates: {
    canonical: 'https://www.sizesnap.in/student-tools',
  },
};

export default function StudentToolsPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: 'Student Tools', url: '/student-tools' },
  ];

  const editorialContent = (
    <>
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
          Common Academic Formulas Used Across Indian Colleges
        </h2>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          Scholarship forms, placement drives, and government job applications frequently ask for your percentage even when your university marksheet prints only CGPA or SGPA. Keep in mind that universities set their own official multiplier—always confirm yours on the back of your transcript.
        </p>
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2 px-3 font-semibold text-gray-800">Metric</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Common Formula</th>
                <th className="py-2 px-3 font-semibold text-gray-800">Quick Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">CBSE 10-Point CGPA</td>
                <td className="py-2 px-3">CGPA × 9.5</td>
                <td className="py-2 px-3">8.2 × 9.5 = 77.9%</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">10-Point Direct Scale</td>
                <td className="py-2 px-3">CGPA × 10 (where specified)</td>
                <td className="py-2 px-3">7.8 × 10 = 78.0%</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-medium text-gray-900">Attendance Percentage</td>
                <td className="py-2 px-3">(Attended ÷ Total Classes) × 100</td>
                <td className="py-2 px-3">36 ÷ 48 = 75.0%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <Link prefetch={false} href="/blog/aktu-cgpa-to-percentage-formula-conversion-guide" className="p-3.5 rounded bg-gray-50 border border-gray-200 hover:border-[#414FA8] transition-colors">
          <strong className="block text-gray-900 mb-1">CGPA to Percentage Guide (AKTU / CBSE) →</strong>
          <span className="text-gray-600">Understand official university conversion rules before entering scores on job portals.</span>
        </Link>
        <Link prefetch={false} href="/blog/college-attendance-calculator-75-percent-rule-guide" className="p-3.5 rounded bg-gray-50 border border-gray-200 hover:border-[#414FA8] transition-colors">
          <strong className="block text-gray-900 mb-1">75% College Attendance Rule Guide →</strong>
          <span className="text-gray-600">Plan how many lectures you need to attend to stay eligible for semester exams.</span>
        </Link>
      </section>
    </>
  );

  return (
    <CategoryHubPage
      title="Student Tools"
      description="Manage your academics with our free collection of online tools designed for students. Calculate CGPA, track attendance, and plan your study sessions."
      breadcrumbs={breadcrumbs}
      category="student-tools"
      editorialContent={editorialContent}
    />
  );
}
