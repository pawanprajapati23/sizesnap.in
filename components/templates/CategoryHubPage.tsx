import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { ALL_TOOLS } from '@/data/tools';
import { TOOL_REDIRECT_MAP } from '@/data/tool-redirects';
import { ToolButton } from '@/components/ToolButton';
import { ChevronRight } from 'lucide-react';

interface CategoryHubPageProps {
  title: string;
  description: string;
  breadcrumbs: { name: string; url: string }[];
  category: string; // E.g., 'image', 'pdf', 'Compress', 'Resize', 'exam-tools', 'student-tools'
  customSlugs?: string[];
}

export function CategoryHubPage({
  title,
  description,
  breadcrumbs,
  category,
  customSlugs
}: CategoryHubPageProps) {

  const canonicalTools = ALL_TOOLS.filter(
    (t) => !TOOL_REDIRECT_MAP[t.slug] && t.status !== 'draft' && t.status !== 'deprecated'
  );
  let tools = canonicalTools;

  if (customSlugs && customSlugs.length > 0) {
    tools = canonicalTools.filter((t) => customSlugs.includes(t.slug));
  } else if (category === 'Compress') {
    tools = canonicalTools.filter(
      (t) => t.slug.includes('compress') || t.slug.includes('reduce') || t.slug.includes('kb-photo-size')
    );
  } else if (category === 'Resize') {
    tools = canonicalTools.filter(
      (t) =>
        t.slug.includes('resize') ||
        t.slug.includes('crop') ||
        t.slug.includes('passport') ||
        t.slug.includes('postcard')
    );
  } else if (category === 'exam-tools') {
    tools = canonicalTools.filter((t) => t.categoryId === 'exam-tools' || t.categoryId === 'exam');
  } else if (category === 'student-tools') {
    tools = canonicalTools.filter((t) => t.categoryId === 'student-tools' || t.categoryId === 'student');
  } else {
    tools = canonicalTools.filter((t) => t.categoryId === category);
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: crumb.url.startsWith('http') ? crumb.url : `https://www.sizesnap.in${crumb.url}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
        <Navbar />

        <main className="flex-1 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <ChevronRight className="h-3 w-3 text-gray-400" />}
                {idx < breadcrumbs.length - 1 ? (
                  <Link href={crumb.url} className="hover:text-[#414FA8] font-medium transition-colors">
                    {crumb.name}
                  </Link>
                ) : (
                  <span className="text-gray-800 font-semibold">{crumb.name}</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            <div className="w-full lg:col-span-8 xl:col-span-9 space-y-6">
              <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
                <h1 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight mb-1.5">
                  {title}
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 leading-normal">
                  {description}
                </p>
              </div>

              <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
                 <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                  {tools.map((tool) => (
                    <ToolButton key={tool.id} tool={tool} />
                  ))}
                </div>
              </div>

              {/* Editorial Value & Privacy Information */}
              <div className="bg-white p-5 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
                <h2 className="text-base sm:text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
                  About SizeSnap {title}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Every utility listed in our {title.toLowerCase()} collection is engineered to run directly inside your web browser using modern WebAssembly and HTML5 Canvas APIs. Unlike traditional cloud converters that upload your personal photos, signatures, or PDFs to external servers, SizeSnap processes your files locally on your phone or computer—ensuring fast results, zero queue wait times, and complete privacy with no watermarks.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
                  <div className="p-3 rounded bg-gray-50 border border-gray-200/70 space-y-1">
                    <h3 className="font-bold text-gray-800">Are these tools free for students and cyber cafes?</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Yes. All tools work without registration, daily caps, or paid plans—making them practical for Indian competitive exam portals, college admissions, and everyday office workflows.
                    </p>
                  </div>
                  <div className="p-3 rounded bg-gray-50 border border-gray-200/70 space-y-1">
                    <h3 className="font-bold text-gray-800">Need step-by-step instructions?</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Explore our{' '}
                      <Link href="/guides" className="text-[#414FA8] font-semibold hover:underline">
                        Hindi &amp; English Exam Guides
                      </Link>{' '}
                      or{' '}
                      <Link href="/exams" className="text-[#414FA8] font-semibold hover:underline">
                        Official Exam Presets Hub
                      </Link>{' '}
                      for exact KB, pixel, and DPI requirements.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:col-span-4 xl:col-span-3">
              <Sidebar />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
