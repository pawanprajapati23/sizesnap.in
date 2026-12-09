import { getPublishedArticles } from '@/lib/blog';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const articles = await getPublishedArticles();
  const published = articles
    .filter((a) => !a.noIndex)
    .sort((a, b) => (b.publishedAt ?? b.createdAt ?? 0) - (a.publishedAt ?? a.createdAt ?? 0))
    .slice(0, 50);

  const lastBuildDate = new Date(
    published[0]?.updatedAt ?? published[0]?.publishedAt ?? Date.now()
  ).toUTCString();

  const itemsXml = published
    .map((article) => {
      const link = `${SITE_URL}/blog/${article.slug}`;
      const pubDate = new Date(article.publishedAt ?? article.createdAt ?? Date.now()).toUTCString();
      const categories = [article.category, ...(article.tags ?? []).slice(0, 4)]
        .filter(Boolean)
        .map((c) => `      <category>${escapeXml(c)}</category>`)
        .join('\n');

      return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(article.seoDescription || article.excerpt || article.title)}</description>
${categories}
    </item>`;
    })
    .join('\n');

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>SizeSnap Blog — Indian Exam, Finance, GST &amp; Productivity Guides</title>
    <link>${SITE_URL}/blog</link>
    <description>Practical guides on SSC/UPSC exam photo sizes, Indian income tax slabs, GST invoicing, HRA rent receipts, international visa photo rules, and browser privacy tools.</description>
    <language>en-in</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
