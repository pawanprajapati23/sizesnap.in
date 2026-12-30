'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  VISA_CATEGORIES,
  VISA_PRESETS,
  type VisaCategoryId,
} from '@/data/visa-presets';
import { ArrowRight, RotateCcw, Search, X } from 'lucide-react';

export function VisaHubDirectory() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<VisaCategoryId | 'all'>('all');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: VISA_PRESETS.length };
    for (const item of VISA_PRESETS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredPresets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VISA_PRESETS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.name,
        item.shortTitle,
        item.countryLabel,
        item.authority,
        item.summary,
        ...item.popularFor,
        ...item.formats.map((f) => `${f.title} ${f.physicalLabel} ${f.widthPx}x${f.heightPx}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedCategory]);

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('all');
  };

  return (
    <section aria-labelledby="visa-directory-heading" className="space-y-4">
      <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 id="visa-directory-heading" className="text-lg font-bold text-gray-900">
              Select Visa, Passport, or Global Test Standard
            </h2>
            <p className="text-xs text-gray-600 mt-0.5 tabular-nums">
              Showing {filteredPresets.length} of {VISA_PRESETS.length} verified international photo templates
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or size (e.g. US, UK, IRCC, 2x2)..."
              aria-label="Search international visa and passport photo presets"
              className="w-full min-h-[42px] pl-9 pr-9 py-2 text-xs sm:text-sm bg-[#F9FAFB] border border-gray-300 rounded-[4px] text-gray-900 placeholder:text-gray-500 focus:bg-white focus:border-[#414FA8] focus:outline-none focus:ring-1 focus:ring-[#414FA8] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-gray-100"
          role="tablist"
          aria-label="Filter visa tools by region"
        >
          {VISA_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-[4px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  isActive
                    ? 'bg-[#414FA8] border-[#414FA8] text-white'
                    : 'bg-[#F9FAFB] border-gray-200 text-gray-700 hover:border-gray-300 hover:text-gray-900'
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty State or Cards Grid */}
      {filteredPresets.length === 0 ? (
        <div className="bg-white p-8 rounded-[4px] border border-gray-200 text-center space-y-3">
          <p className="text-sm font-bold text-gray-900">
            No visa templates matched &ldquo;{query}&rdquo;
          </p>
          <p className="text-xs text-gray-600 max-w-md mx-auto">
            Try searching by country (US, UK, Canada, Schengen, Australia, IELTS) or reset filters. You can also crop custom millimeter or inch dimensions using our Pixel &amp; DPI Resizer.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#414FA8] hover:bg-[#343f88] text-white text-xs font-semibold rounded-[4px] cursor-pointer transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Filters</span>
            </button>
            <Link
              prefetch={false}
              href="/tools/resize-image-pixel"
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-300 hover:border-[#414FA8] text-gray-800 hover:text-[#414FA8] text-xs font-semibold rounded-[4px] transition-colors"
            >
              <span>Open Custom 300 DPI / Pixel Tool</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPresets.map((item) => {
            const primary = item.formats[0];
            return (
              <article
                key={item.id}
                className="bg-white rounded-[4px] border border-gray-200 hover:border-[#414FA8] hover:shadow-md transition-all flex flex-col justify-between group p-5"
              >
                <div className="space-y-3">
                  {/* Unboxed Metadata Line */}
                  <div className="flex items-center justify-between gap-2 text-[11px] text-gray-500">
                    <span className="font-semibold text-[#414FA8]">{item.countryLabel}</span>
                    <span className="font-mono tabular-nums text-gray-500">{item.badge}</span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-[#414FA8] transition-colors leading-snug">
                      <Link prefetch={false} href={`/visa/${item.slug}`} className="hover:underline">
                        {item.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 font-medium">{item.authority}</p>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">{item.summary}</p>

                  <div className="pt-2 border-t border-gray-100 divide-y divide-gray-100 text-[11px] tabular-nums">
                    <div className="py-1.5 flex items-center justify-between gap-2">
                      <span className="text-gray-600">Dimensions</span>
                      <span className="font-mono font-semibold text-gray-900">
                        {primary.physicalLabel} ({primary.widthPx}×{primary.heightPx} px)
                      </span>
                    </div>
                    <div className="py-1.5 flex items-center justify-between gap-2">
                      <span className="text-gray-600">File Limit</span>
                      <span className="font-mono font-semibold text-[#414FA8]">
                        {primary.minKb}–{primary.maxKb} KB · {primary.dpi} DPI
                      </span>
                    </div>
                  </div>

                  <div className="text-[11px] text-gray-500 pt-2 border-t border-gray-100">
                    <span className="font-semibold text-gray-700">Applications:</span>{' '}
                    {item.popularFor.join(', ')}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100">
                  <Link
                    prefetch={false}
                    href={`/visa/${item.slug}`}
                    className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 py-2 px-4 bg-[#414FA8] group-hover:bg-[#343f88] text-white text-xs font-semibold rounded-[4px] shadow-xs transition-colors"
                  >
                    <span>Open {item.shortTitle} Tool</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
