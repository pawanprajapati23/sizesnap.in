export const revalidate = 3600;
import { MetadataRoute } from 'next';
import { ALL_TOOLS } from '@/data/tools';
import { TOOL_REDIRECT_MAP } from '@/data/tool-redirects';
import { SITE_URL } from '@/lib/site';
import { getPublishedArticles } from '@/lib/blog';
import { EXAM_PRESETS } from '@/data/exam-presets';
import { VISA_PRESETS } from '@/data/visa-presets';
import { GUIDES_LIST } from '@/data/guides';
import { HINDI_TOOLS } from '@/data/hindi-tools';

// Stable real content update timestamp so Googlebot trusts lastmod signals
// instead of seeing every URL reset to "now" on each hourly revalidation.
const BUILD_LASTMOD = new Date('2026-12-28T00:00:00.000Z');

// Static tool slugs that are 301/308 redirect sources in next.config.ts
const REDIRECTED_TOOL_SLUGS = new Set<string>([
  '11kb-photo-size',
  '12kb-photo-size',
  '13kb-photo-size',
  '150kb-photo-size',
  '15kb-photo-size',
  '20kb-photo-size',
  '28kb-photo-size',
  '30kb-photo-size',
  '50kb-photo-size',
  '5kb-photo-size',
  '100kb-photo-size',
  'compress-image-10kb-to-20kb',
  'compress-jpeg-between-20kb-to-50kb',
  'jpeg-to-pdf-under-100kb',
  'jpeg-to-pdf-under-150kb',
  'jpeg-to-pdf-under-200kb',
  'jpeg-to-pdf-under-500kb',
  'name-and-date-on-photo',
  'passport-size-photo-3.5x4.5cm',
  'reduce-image-size-kb',
  'resize-image-to-3-5cmx4-5cm',
  'ssc-photo-and-signature-resizer',
  'age-calculator',
  'attendance-calculator',
  'cgpa-calculator',
  'marks-percentage-calculator',
  'percentage-calculator',
  'study-hours-calculator',
]);

// Keep only genuinely zero-traffic duplicate micro-pages excluded from sitemap.xml.
// High-traffic KB pages (12KB, 13KB, 14KB, 15KB, 40KB, 150KB, PDF 12KB, JPG-to-PDF 100KB/500KB, etc.)
// are proven GSC winners (49.7% of site impressions) and MUST remain indexed in sitemap.xml.
const MICRO_KB_NOINDEX_SLUGS = new Set<string>([
  'compress-image-to-300kb',
  'compress-image-to-500kb',
  'compress-image-between-30kb-to-70kb',
  'compress-pdf-50kb',
]);

// Core high-authority SizeSnap clusters for focused crawl budget & Google topical authority
const CORE_SITEMAP_CATEGORIES = new Set([
  'image',
  'pdf',
  'exam-tools',
  'exam',
  'student-tools',
  'student',
  'ecommerce',
]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;
  const seenUrls = new Set<string>();
  const sitemapData: MetadataRoute.Sitemap = [];

  const pushEntry = (
    url: string,
    priority: number,
    lastModified: Date = BUILD_LASTMOD,
    changeFrequency: 'daily' | 'weekly' | 'monthly' = 'weekly'
  ) => {
    if (seenUrls.has(url)) return;
    seenUrls.add(url);
    sitemapData.push({ url, lastModified, changeFrequency, priority });
  };

  // Base routes & Hubs
  const routes = [
    '',
    '/tools',
    '/image-tools',
    '/pdf-tools',
    '/exam-tools',
    '/student-tools',
    '/ecommerce-tools',
    '/finance-calculators',
    '/device-tools',
    '/business-tools',
    '/compress-image',
    '/resize-image',
    '/student-calculators',
    '/age-calculator',
    '/attendance-calculator',
    '/cgpa-calculator',
    '/cgpa-to-percentage',
    '/sgpa-to-percentage',
    '/marks-percentage-calculator',
    '/percentage-calculator',
    '/exam-percentage-calculator',
    '/required-marks-calculator',
    '/study-hours-calculator',
    '/exams',
    '/exams/exam-application-kit',
    '/visa',
    '/guides',
    '/guides/how-to-compress-image',
    '/about',
    '/disclaimer',
    '/privacy-policy',
    '/terms',
    '/contact',
    '/blog',
  ];

  routes.forEach((route) => {
    const priority =
      route === ''
        ? 1.0
        : route === '/blog' || route === '/exams' || route === '/guides' || route.includes('-tools') || route.includes('-calculator')
        ? 0.9
        : 0.8;
    pushEntry(`${baseUrl}${route}`, priority, BUILD_LASTMOD, route === '' || route === '/blog' || route === '/exams' ? 'daily' : 'weekly');
  });

  // Tools routes (dynamic & static tools) - ONLY canonical 200 OK core cluster tools, NO redirects or thin clones
  ALL_TOOLS.forEach((tool) => {
    if (tool.status !== 'production') return;
    if (TOOL_REDIRECT_MAP[tool.slug] || REDIRECTED_TOOL_SLUGS.has(tool.slug) || MICRO_KB_NOINDEX_SLUGS.has(tool.slug)) return;
    if (!CORE_SITEMAP_CATEGORIES.has(tool.categoryId) && tool.seoPriority !== 'High') return;

    const path = tool.route || `/tools/${tool.slug}`;
    let priority = 0.65;
    if (tool.seoPriority === 'High') priority = 0.85;
    else if (tool.seoPriority === 'Medium') priority = 0.7;
    else if (tool.seoPriority === 'Low') priority = 0.5;

    pushEntry(`${baseUrl}${path}`, priority, BUILD_LASTMOD, 'weekly');
  });

  // Exam Preset routes (High intent queries: SSC, UPSC, CUET, Agniveer, Police, Bank, BPSC, GDS, PAN, Driving Licence)
  EXAM_PRESETS.forEach((exam) => {
    pushEntry(`${baseUrl}/exams/${exam.slug}`, 0.92, BUILD_LASTMOD, 'weekly');
  });

  // Global High-CPM Visa, Passport & Standardized Test routes
  VISA_PRESETS.forEach((visa) => {
    pushEntry(`${baseUrl}/visa/${visa.slug}`, 0.90, BUILD_LASTMOD, 'weekly');
  });

  // Bilingual Guides Hub routes
  GUIDES_LIST.forEach((guide) => {
    pushEntry(`${baseUrl}/guides/${guide.slug}`, 0.88, BUILD_LASTMOD, 'weekly');
  });

  // Dedicated Hindi Hub & Tool routes (/hi)
  pushEntry(`${baseUrl}/hi`, 0.92, BUILD_LASTMOD, 'weekly');
  HINDI_TOOLS.forEach((tool) => {
    pushEntry(`${baseUrl}/hi/tools/${tool.slug}`, 0.85, BUILD_LASTMOD, 'weekly');
  });

  try {
    // Blog Articles and Active Categories
    const articles = await getPublishedArticles();
    const activeCategories = new Set<string>();

    articles.forEach((article) => {
      if (article.category) {
        activeCategories.add(article.category);
      }
      if (!article.noIndex) {
        const modDate = article.updatedAt
          ? new Date(article.updatedAt)
          : article.publishedAt
          ? new Date(article.publishedAt)
          : BUILD_LASTMOD;
        pushEntry(`${baseUrl}/blog/${article.slug}`, 0.85, modDate, 'weekly');
      }
    });

    // Only add categories that have at least one published article
    activeCategories.forEach((categorySlug) => {
      pushEntry(`${baseUrl}/blog/category/${categorySlug}`, 0.72, BUILD_LASTMOD, 'weekly');
    });
  } catch (error) {
    console.error('Error generating sitemap for blog articles:', error);
  }

  return sitemapData;
}
