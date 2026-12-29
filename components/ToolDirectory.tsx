'use client';

import React, { useState, useMemo, useRef, useCallback } from 'react';
import Link from 'next/link';
import { Search, X, Sparkles } from 'lucide-react';
import { TOOL_REDIRECT_MAP } from '@/data/tool-redirects';
import { ToolButton, type ToolButtonItem } from '@/components/ToolButton';
import type { CategorizedToolGroup } from '@/lib/tool-directory-data';
import type { ToolItem } from '@/data/tools';

export function ToolDirectory({
  popularTools,
  categorizedTools,
  hideHeroHeading = false,
}: {
  popularTools: ToolButtonItem[];
  categorizedTools: CategorizedToolGroup[];
  hideHeroHeading?: boolean;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [catalogTools, setCatalogTools] = useState<ToolItem[] | null>(null);
  const loadingCatalogRef = useRef(false);

  const ensureCatalogLoaded = useCallback(() => {
    if (catalogTools || loadingCatalogRef.current) return;
    loadingCatalogRef.current = true;
    import('@/data/tools')
      .then(({ ALL_TOOLS }) => {
        const canonical = ALL_TOOLS.filter(
          (t) => !TOOL_REDIRECT_MAP[t.slug] && t.status !== 'draft' && t.status !== 'deprecated'
        );
        setCatalogTools(canonical);
      })
      .catch(() => {
        loadingCatalogRef.current = false;
      });
  }, [catalogTools]);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const q = new URLSearchParams(window.location.search).get('q');
    if (q) {
      queueMicrotask(() => {
        setSearchQuery(q);
        ensureCatalogLoaded();
      });
    }
  }, [ensureCatalogLoaded]);

  const fallbackPool = useMemo(() => {
    const map = new Map<string, ToolButtonItem>();
    for (const t of popularTools) map.set(t.slug, t);
    for (const g of categorizedTools) {
      for (const t of g.tools) map.set(t.slug, t);
    }
    return Array.from(map.values());
  }, [popularTools, categorizedTools]);

  const filteredTools = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    if (catalogTools) {
      return catalogTools.filter((tool) => {
        if (tool.name.toLowerCase().includes(query)) return true;
        if (tool.categoryTitle.toLowerCase().includes(query)) return true;
        if (tool.shortDescription?.toLowerCase().includes(query)) return true;
        if (tool.keywords?.some((kw) => kw.toLowerCase().includes(query))) return true;
        if (tool.aliases?.some((al) => al.toLowerCase().includes(query))) return true;
        return false;
      });
    }
    return fallbackPool.filter((tool) => tool.name.toLowerCase().includes(query) || tool.slug.includes(query));
  }, [searchQuery, catalogTools, fallbackPool]);

  const handleClear = () => {
    setSearchQuery('');
  };

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div id="directory" className="space-y-6">
      {/* Header and Search Box */}
      <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs">
        {!hideHeroHeading ? (
          <>
            <h1 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#333333] tracking-tight mb-1.5">
              Free Online Image Compressor, Exact KB Photo Resizer &amp; PDF Tools
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-normal">
              Compress photos to 10KB, 20KB, 50KB or 140KB PDFs, resize passport &amp; govt exam documents, and convert files 100% locally in your browser.
            </p>
          </>
        ) : (
          <h2 className="text-base sm:text-lg font-bold text-[#333333] tracking-tight mb-3">
            Search &amp; Filter All Tools
          </h2>
        )}

        {/* Search Bar */}
        <div className="relative w-full max-w-2xl">
          <label htmlFor="tool-search" className="sr-only">
            Search tools
          </label>
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
            <Search className="h-4 w-4 text-[#414FA8]" />
          </div>
          <input
            id="tool-search"
            type="text"
            value={searchQuery}
            onFocus={ensureCatalogLoaded}
            onChange={(e) => {
              ensureCatalogLoaded();
              setSearchQuery(e.target.value);
            }}
            placeholder="Search tools..."
            className="w-full pl-10 pr-10 py-2.5 sm:py-3 bg-white text-xs sm:text-sm border border-[#9AA3C8] rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#414FA8] focus:border-[#414FA8] text-gray-800 placeholder-gray-400 transition-all shadow-xs"
            autoComplete="off"
            spellCheck="false"
          />
          {isSearching && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Clear search"
            >
              <X className="h-4 w-4 bg-gray-200 hover:bg-gray-300 rounded-full p-0.5" />
            </button>
          )}
        </div>

        {/* Fast-Track SEO & Navigation Bars */}
        <div className="mt-4 pt-3.5 border-t border-gray-100 space-y-2.5">
          {/* Row 1: Govt Exam Quick Presets */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                Govt Exams 2026
              </span>
              <span className="text-xs text-gray-700 font-semibold hidden sm:inline">
                Live Recruitment Forms:
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <Link
                prefetch={false}
                href="/exams/ssc-photo-signature-resizer"
                className="px-2.5 py-1 rounded bg-[#EEF1FB] hover:bg-[#E2E7F8] text-[#414FA8] font-medium border border-[#9AA3C8]/40 transition-colors"
              >
                SSC (GD / CGL)
              </Link>
              <Link
                prefetch={false}
                href="/exams/rrb-railway-photo-signature-resizer"
                className="px-2.5 py-1 rounded bg-[#EEF1FB] hover:bg-[#E2E7F8] text-[#414FA8] font-medium border border-[#9AA3C8]/40 transition-colors"
              >
                Railway RRB (30-70KB)
              </Link>
              <Link
                prefetch={false}
                href="/exams/upsc-photo-signature-resizer"
                className="px-2.5 py-1 rounded bg-[#EEF1FB] hover:bg-[#E2E7F8] text-[#414FA8] font-medium border border-[#9AA3C8]/40 transition-colors"
              >
                UPSC (OTR / CSE)
              </Link>
              <Link
                prefetch={false}
                href="/exams/up-police-photo-resizer"
                className="px-2.5 py-1 rounded bg-[#EEF1FB] hover:bg-[#E2E7F8] text-[#414FA8] font-medium border border-[#9AA3C8]/40 transition-colors"
              >
                UP Police (20-50KB)
              </Link>
              <Link
                prefetch={false}
                href="/exams/neet-jee-photo-signature-resizer"
                className="px-2.5 py-1 rounded bg-[#EEF1FB] hover:bg-[#E2E7F8] text-[#414FA8] font-medium border border-[#9AA3C8]/40 transition-colors"
              >
                NEET &amp; JEE
              </Link>
              <Link
                prefetch={false}
                href="/exams/cuet-ug-pg-photo-signature-resizer"
                className="px-2.5 py-1 rounded bg-[#EEF1FB] hover:bg-[#E2E7F8] text-[#414FA8] font-medium border border-[#9AA3C8]/40 transition-colors"
              >
                CUET UG/PG
              </Link>
              <Link
                prefetch={false}
                href="/exams/agniveer-army-navy-airforce-photo-signature-resizer"
                className="px-2.5 py-1 rounded bg-[#EEF1FB] hover:bg-[#E2E7F8] text-[#414FA8] font-medium border border-[#9AA3C8]/40 transition-colors"
              >
                Agniveer 2026
              </Link>
              <Link
                prefetch={false}
                href="/exams/sarathi-parivahan-driving-licence-photo-signature-resizer"
                className="px-2.5 py-1 rounded bg-[#EEF1FB] hover:bg-[#E2E7F8] text-[#414FA8] font-medium border border-[#9AA3C8]/40 transition-colors"
              >
                Driving Licence (DL)
              </Link>
              <Link
                prefetch={false}
                href="/exams"
                className="px-2.5 py-1 rounded bg-[#414FA8] hover:bg-[#343f88] text-white font-semibold shadow-2xs transition-colors"
              >
                All Exams →
              </Link>
            </div>
          </div>

          {/* Row 2: Exact KB & Dimensions Quick Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-50">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded">
                ⚡ Exact KB
              </span>
              <span className="text-xs text-gray-700 font-semibold hidden sm:inline">
                Target Size &amp; Crop:
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <Link
                prefetch={false}
                href="/tools/compress-image-to-15kb"
                className="px-2.5 py-1 rounded bg-indigo-50/80 hover:bg-indigo-100 text-[#414FA8] font-bold border border-[#414FA8]/30 transition-colors"
              >
                15 KB Photo / Sign
              </Link>
              <Link
                prefetch={false}
                href="/tools/jpg-to-pdf-under-150kb"
                className="px-2.5 py-1 rounded bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold border border-amber-300 transition-colors"
              >
                JPG to PDF 150 KB
              </Link>
              <Link
                prefetch={false}
                href="/tools/resize-image-3-5cm-4-5cm"
                className="px-2.5 py-1 rounded bg-indigo-50/80 hover:bg-indigo-100 text-[#414FA8] font-bold border border-[#414FA8]/30 transition-colors"
              >
                3.5 × 4.5 cm (4.5×3.5)
              </Link>
              <Link
                prefetch={false}
                href="/tools/jpg-to-kb"
                className="px-2.5 py-1 rounded bg-indigo-50/80 hover:bg-indigo-100 text-[#414FA8] font-bold border border-[#414FA8]/30 transition-colors"
              >
                JPG to KB
              </Link>
              <Link
                prefetch={false}
                href="/tools/compress-pdf-140kb"
                className="px-2.5 py-1 rounded bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold border border-amber-300 transition-colors"
              >
                140 KB PDF
              </Link>
              <Link
                prefetch={false}
                href="/tools/jpg-to-pdf-under-500kb"
                className="px-2.5 py-1 rounded bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold border border-amber-300 transition-colors"
              >
                JPG to PDF 500 KB
              </Link>
              <Link
                prefetch={false}
                href="/tools/compress-image-to-40kb"
                className="px-2.5 py-1 rounded bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 font-medium border border-gray-200 hover:border-emerald-300 transition-colors"
              >
                40 KB Photo
              </Link>
              <Link
                prefetch={false}
                href="/tools/compress-image-to-100kb"
                className="px-2.5 py-1 rounded bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 font-medium border border-gray-200 hover:border-emerald-300 transition-colors"
              >
                100 KB Photo
              </Link>
              <Link
                prefetch={false}
                href="/tools/compress-image-to-150kb"
                className="px-2.5 py-1 rounded bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 font-medium border border-gray-200 hover:border-emerald-300 transition-colors"
              >
                150 KB Photo
              </Link>
              <Link
                prefetch={false}
                href="/tools/compress-image-to-20kb"
                className="px-2.5 py-1 rounded bg-indigo-50/70 hover:bg-indigo-100/80 text-[#414FA8] font-bold border border-[#414FA8]/30 transition-colors"
              >
                20 KB Photo
              </Link>
              <Link
                prefetch={false}
                href="/tools/compress-image-to-50kb"
                className="px-2.5 py-1 rounded bg-indigo-50/70 hover:bg-indigo-100/80 text-[#414FA8] font-bold border border-[#414FA8]/30 transition-colors"
              >
                50 KB Photo
              </Link>
              <Link
                prefetch={false}
                href="/tools/reduce-image-size-in-kb"
                className="px-2.5 py-1 rounded bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 font-medium border border-gray-200 hover:border-emerald-300 transition-colors"
              >
                Reduce in KB
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Search Results View */}
      {isSearching ? (
        <section className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-[#333333]">
                Search Results
              </h2>
              <span className="text-xs bg-[#EEF1FB] text-[#414FA8] font-semibold px-2 py-0.5 rounded-full">
                {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'}
              </span>
            </div>
            <button
              onClick={handleClear}
              className="text-xs text-[#414FA8] hover:underline font-medium"
            >
              Clear filter
            </button>
          </div>

          {filteredTools.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
              {filteredTools.map((tool) => (
                <ToolButton key={tool.id} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-sm font-semibold text-gray-700 mb-1">
                No tools found matching &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-xs text-gray-500 max-w-sm mx-auto mb-4">
                We couldn&apos;t find any tool with that name. Try searching for keywords like &ldquo;resize&rdquo;, &ldquo;compress&rdquo;, &ldquo;crop&rdquo;, or &ldquo;pdf&rdquo;.
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center px-3.5 py-1.5 text-xs font-medium text-white bg-[#414FA8] rounded hover:bg-[#343f88] transition-colors"
              >
                Reset search
              </button>
            </div>
          )}
        </section>
      ) : (
        <div className="space-y-5">
          <section
            className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs"
            aria-labelledby="category-heading-popular"
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3.5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
                <h2
                  id="category-heading-popular"
                  className="text-sm sm:text-base font-bold text-[#333333] tracking-tight"
                >
                  Featured Tools
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
              {popularTools.map((tool) => (
                <ToolButton key={tool.id} tool={tool} />
              ))}
            </div>
          </section>

          {categorizedTools.map(({ categoryId, categoryTitle, tools }) => {
            const categoryHref =
              categoryId === 'developer'
                ? '/device-tools'
                : categoryId === 'calculator'
                ? '/finance-calculators'
                : categoryId.endsWith('-tools')
                ? `/${categoryId}`
                : `/${categoryId}-tools`;
            return (
              <section
                key={categoryId}
                className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs"
                aria-labelledby={`category-heading-${categoryId}`}
                style={{ contentVisibility: 'auto', containIntrinsicSize: '0 320px' }}
              >
                <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3.5">
                  <div className="flex items-center gap-2">
                    {categoryId === 'image' && (
                      <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
                    )}
                    <h2
                      id={`category-heading-${categoryId}`}
                      className="text-sm sm:text-base font-bold text-[#333333] tracking-tight"
                    >
                      {categoryTitle}
                    </h2>
                  </div>
                  <span className="text-[11px] font-medium text-gray-400">
                    {tools.length} Tools
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                  {tools.map((tool) => (
                    <ToolButton key={tool.id} tool={tool} />
                  ))}
                </div>
                <div className="mt-3 text-right">
                  <Link prefetch={false} href={categoryHref} className="text-xs font-semibold text-[#414FA8] hover:underline">
                    View All {categoryTitle} →
                  </Link>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
