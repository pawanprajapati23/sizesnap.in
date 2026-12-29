'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { use } from 'react';
import { Article, BLOG_CATEGORIES } from '@/data/blog';
import { getArticles, createArticle, updateArticle } from '@/lib/blog';
import Link from 'next/link';
import { ArrowLeft, Save, AlertCircle, X } from 'lucide-react';
import RichTextEditor from '@/components/admin/RichTextEditor';
import ImageUpload from '@/components/admin/ImageUpload';

export default function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const isNew = resolvedParams.id === 'new';

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<Article>>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: BLOG_CATEGORIES[0].slug,
    tags: [],
    status: 'PUBLISHED',
    featured: false,
    priority: 0,
    author: {
      name: 'SizeSnap Team',
      role: 'Content Team',
    },
    readingTime: 5,
    officialSources: [],
    relatedTools: [],
    relatedArticles: [],
  });

  // Load existing article if editing
  useEffect(() => {
    const init = async () => {
      try {
        const all = await getArticles();

        if (!isNew) {
          const article = all.find((a) => a.id === resolvedParams.id);
          if (article) {
            setFormData(article);
          } else {
            router.push('/admin/blog');
          }
        }
      } catch (err) {
        console.error('Failed to load article:', err);
        setErrorMsg('Failed to load article data. Please try refreshing.');
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [resolvedParams.id, isNew, router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const validate = (): string[] => {
    const errors: string[] = [];
    if (!formData.title?.trim()) errors.push('Title is required');
    if (!formData.slug?.trim()) errors.push('Slug is required');
    if (!formData.excerpt?.trim()) errors.push('Excerpt is required');
    if (!formData.content?.trim()) errors.push('Content is required');
    if (!formData.category) errors.push('Category is required');
    return errors;
  };

  const handleSave = async () => {
    setErrorMsg(null);
    const errors = validate();
    if (errors.length > 0) {
      setErrorMsg(errors.join(' · '));
      return;
    }

    setSaving(true);
    const finalData = { ...formData };

    try {
      if (isNew) {
        await createArticle(finalData as Omit<Article, 'id' | 'createdAt'>);
      } else {
        await updateArticle(resolvedParams.id, finalData);
      }
      const { revalidateBlogCache } = await import('@/lib/actions');
      await revalidateBlogCache();
      router.push('/admin/blog');
    } catch (error: unknown) {
      console.error('Save failed:', error);
      const message = error instanceof Error ? error.message : 'Check console for details.';
      setErrorMsg(`Failed to save article: ${message}`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-xs text-slate-500">
        Loading editor...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto pb-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <Link
            prefetch={false}
            href="/admin/blog"
            className="p-2 text-slate-400 hover:text-white hover:bg-white/[0.08] rounded-lg border border-white/[0.08] transition-colors"
            title="Back to Blog CMS"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {isNew ? 'Create New Article' : 'Edit Article'}
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              {isNew ? 'Draft and publish a new guide to sizesnap.in/blog' : `Editing /blog/${formData.slug || ''}`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#0B0F19] px-5 py-2.5 rounded-lg text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          {saving ? (
            <div className="w-3.5 h-3.5 border-2 border-[#0B0F19]/30 border-t-[#0B0F19] rounded-full animate-spin" />
          ) : (
            <Save className="w-3.5 h-3.5" />
          )}
          <span>{saving ? 'Saving...' : 'Save Article'}</span>
        </button>
      </div>

      {errorMsg && (
        <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs">
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </span>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-rose-300 hover:text-white cursor-pointer"
            aria-label="Dismiss error"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#111622] rounded-xl border border-white/[0.08] p-6 space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-[#0B0F19] border border-white/[0.12] rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10 transition-colors text-base font-medium"
                placeholder="Article title..."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">URL Slug</label>
              <div className="flex items-center">
                <span className="px-3 py-2 bg-[#070A11] border border-r-0 border-white/[0.12] rounded-l-lg text-slate-400 text-xs font-mono">
                  /blog/
                </span>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  placeholder="my-article-slug"
                  className="flex-1 px-3.5 py-2 bg-[#0B0F19] border border-white/[0.12] rounded-r-lg text-sm font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Short Excerpt
              </label>
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2.5 bg-[#0B0F19] border border-white/[0.12] rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10 transition-colors resize-none"
                placeholder="A brief summary for cards and SEO..."
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Content (Rich Text)
                </label>
              </div>
              <RichTextEditor
                content={formData.content || ''}
                onChange={(val) => setFormData((prev) => ({ ...prev, content: val }))}
              />
              <p className="text-[11px] text-slate-500 mt-2">
                Wrap headings in Heading 2 or Heading 3 for automatic Table of Contents.
              </p>
            </div>
          </div>

          <div className="bg-[#111622] rounded-xl border border-white/[0.08] p-6 space-y-5">
            <h3 className="font-bold text-white text-sm">SEO &amp; Meta</h3>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                SEO Title (Optional)
              </label>
              <input
                type="text"
                name="seoTitle"
                value={formData.seoTitle || ''}
                onChange={handleChange}
                placeholder="Overrides article title in search results"
                className="w-full px-4 py-2 bg-[#0B0F19] border border-white/[0.12] rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                SEO Description (Optional)
              </label>
              <textarea
                name="seoDescription"
                value={formData.seoDescription || ''}
                onChange={handleChange}
                rows={2}
                placeholder="Overrides excerpt in meta description"
                className="w-full px-4 py-2 bg-[#0B0F19] border border-white/[0.12] rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10 transition-colors resize-none"
              />
            </div>
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          <div className="bg-[#111622] rounded-xl border border-white/[0.08] p-6 space-y-4">
            <h3 className="font-bold text-white text-sm">Publishing</h3>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Status</label>
              <select
                name="status"
                value={formData.status || 'PUBLISHED'}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#0B0F19] border border-white/[0.12] rounded-lg text-xs font-medium text-white focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10 transition-colors cursor-pointer"
              >
                <option value="DRAFT">Draft</option>
                <option value="REVIEW">Review</option>
                <option value="SCHEDULED">Scheduled</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                Category (Custom)
              </label>
              <input
                type="text"
                name="category"
                value={formData.category || ''}
                onChange={handleChange}
                placeholder="e.g. tech-updates or seo-tips"
                className="w-full px-3 py-2 bg-[#0B0F19] border border-white/[0.12] rounded-lg text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10 transition-colors"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Type any category slug you want. No spaces.
              </p>
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer pt-1">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleCheckbox}
                className="w-4 h-4 accent-white rounded border-white/20 bg-[#0B0F19]"
              />
              <span className="text-xs font-medium text-slate-200">Set as Featured Article</span>
            </label>

            {formData.status === 'PUBLISHED' && (
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  name="noIndex"
                  checked={formData.noIndex || false}
                  onChange={handleCheckbox}
                  className="w-4 h-4 accent-white rounded border-white/20 bg-[#0B0F19]"
                />
                <span className="text-xs font-medium text-slate-200">
                  No Index (Hide from Google)
                </span>
              </label>
            )}

            {(formData.status === 'PUBLISHED' || formData.status === 'SCHEDULED') && (
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">
                  Publish Date
                </label>
                <input
                  type="datetime-local"
                  value={
                    formData.publishedAt
                      ? new Date(formData.publishedAt - new Date().getTimezoneOffset() * 60000)
                          .toISOString()
                          .slice(0, 16)
                      : ''
                  }
                  onChange={(e) => {
                    const d = new Date(e.target.value);
                    if (!isNaN(d.getTime()))
                      setFormData((prev) => ({ ...prev, publishedAt: d.getTime() }));
                  }}
                  className="w-full px-3 py-2 bg-[#0B0F19] border border-white/[0.12] rounded-lg text-xs text-white font-mono focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10"
                />
              </div>
            )}
          </div>

          <div className="bg-[#111622] rounded-xl border border-white/[0.08] p-6 space-y-4">
            <h3 className="font-bold text-white text-sm">Media</h3>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                Cover Image
              </label>
              <ImageUpload
                value={formData.coverImage || ''}
                onChange={(url) => setFormData((prev) => ({ ...prev, coverImage: url }))}
                folder="blog-covers"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
