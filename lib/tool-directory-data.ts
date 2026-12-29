import { ALL_TOOLS, TOOL_CATEGORIES } from '@/data/tools';
import { TOOL_REDIRECT_MAP } from '@/data/tool-redirects';
import type { ToolButtonItem } from '@/components/ToolButton';

export interface CategorizedToolGroup {
  categoryId: string;
  categoryTitle: string;
  tools: ToolButtonItem[];
}

const PINNED_POPULAR_SLUGS = [
  'compress-image-to-15kb',
  'jpg-to-pdf-under-150kb',
  'resize-image-3-5cm-4-5cm',
  'jpg-to-kb',
  'compress-image-to-150kb',
  'compress-image-to-40kb',
  'compress-image-to-100kb',
  'jpg-to-pdf-under-500kb',
  'reduce-image-size-in-kb',
  'compress-image-to-20kb',
  'compress-image-to-50kb',
  'compress-pdf-140kb',
  'signature-resizer-10kb-to-20kb',
  'passport-photo-maker',
  'unlock-pdf',
];

const CURATED_CATEGORY_IDS = [
  'image',
  'pdf',
  'exam-tools',
  'student-tools',
  'ecommerce',
  'calculator',
  'developer',
];

function toSlimItem(tool: (typeof ALL_TOOLS)[number]): ToolButtonItem {
  return tool.route
    ? { id: tool.id, name: tool.name, slug: tool.slug, route: tool.route }
    : { id: tool.id, name: tool.name, slug: tool.slug };
}

export function getServerToolDirectoryData(): {
  popularTools: ToolButtonItem[];
  categorizedTools: CategorizedToolGroup[];
} {
  const canonicalProductionTools = ALL_TOOLS.filter(
    (t) => !TOOL_REDIRECT_MAP[t.slug] && t.status !== 'draft' && t.status !== 'deprecated'
  );

  const popularTools: ToolButtonItem[] = [];
  const seen = new Set<string>();
  for (const slug of PINNED_POPULAR_SLUGS) {
    const found = canonicalProductionTools.find((t) => t.slug === slug);
    if (found && !seen.has(found.slug)) {
      seen.add(found.slug);
      popularTools.push(toSlimItem(found));
    }
  }

  const categorizedTools: CategorizedToolGroup[] = TOOL_CATEGORIES.filter((c) =>
    CURATED_CATEGORY_IDS.includes(c.id)
  )
    .map((category) => {
      const matchingTools = canonicalProductionTools
        .filter((t) => {
          if (category.id === 'exam-tools') return t.categoryId === 'exam-tools' || t.categoryId === 'exam';
          if (category.id === 'student-tools') return t.categoryId === 'student-tools' || t.categoryId === 'student';
          return t.categoryId === category.id;
        })
        .sort((a, b) => {
          const scoreA = (a.popular ? 2 : 0) + (a.seoPriority === 'High' ? 1 : 0);
          const scoreB = (b.popular ? 2 : 0) + (b.seoPriority === 'High' ? 1 : 0);
          return scoreB - scoreA;
        });

      return {
        categoryId: category.id,
        categoryTitle: category.title,
        tools: matchingTools.slice(0, 6).map(toSlimItem),
      };
    })
    .filter((group) => group.tools.length > 0);

  return { popularTools, categorizedTools };
}
