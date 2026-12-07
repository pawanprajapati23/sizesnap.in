import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ALL_TOOLS, getToolBySlug } from '@/data/tools';
import { ToolButton } from '@/components/ToolButton';
import { ToolSeoContent } from '@/components/ToolSeoContent';
const TextFormatterTool = dynamic(() => import('@/components/tool-ui/writing/TextFormatterTool').then(mod => mod.TextFormatterTool));
const ParagraphFormatterTool = dynamic(() => import('@/components/tool-ui/writing/ParagraphFormatterTool').then(mod => mod.ParagraphFormatterTool));
const RemoveLineBreaksTool = dynamic(() => import('@/components/tool-ui/writing/RemoveLineBreaksTool').then(mod => mod.RemoveLineBreaksTool));
const RemoveExtraSpacesTool = dynamic(() => import('@/components/tool-ui/writing/RemoveExtraSpacesTool').then(mod => mod.RemoveExtraSpacesTool));
const ListFormatterTool = dynamic(() => import('@/components/tool-ui/writing/ListFormatterTool').then(mod => mod.ListFormatterTool));
const BulletPointGeneratorTool = dynamic(() => import('@/components/tool-ui/writing/BulletPointGeneratorTool').then(mod => mod.BulletPointGeneratorTool));
const NumberedListGeneratorTool = dynamic(() => import('@/components/tool-ui/writing/NumberedListGeneratorTool').then(mod => mod.NumberedListGeneratorTool));
const LoremIpsumGeneratorTool = dynamic(() => import('@/components/tool-ui/writing/LoremIpsumGeneratorTool').then(mod => mod.LoremIpsumGeneratorTool));
const RandomParagraphGeneratorTool = dynamic(() => import('@/components/tool-ui/writing/RandomParagraphGeneratorTool').then(mod => mod.RandomParagraphGeneratorTool));
const EmailTextFormatterTool = dynamic(() => import('@/components/tool-ui/writing/EmailTextFormatterTool').then(mod => mod.EmailTextFormatterTool));
const JsonFormatterTool = dynamic(() => import('@/components/tool-ui/developer/JsonFormatterTool').then(mod => mod.JsonFormatterTool));
const JsonValidatorTool = dynamic(() => import('@/components/tool-ui/developer/JsonValidatorTool').then(mod => mod.JsonValidatorTool));
const JsonMinifierTool = dynamic(() => import('@/components/tool-ui/developer/JsonMinifierTool').then(mod => mod.JsonMinifierTool));
const JsonViewerTool = dynamic(() => import('@/components/tool-ui/developer/JsonViewerTool').then(mod => mod.JsonViewerTool));
const JsonToCsvTool = dynamic(() => import('@/components/tool-ui/developer/JsonToCsvTool').then(mod => mod.JsonToCsvTool));
const CsvToJsonTool = dynamic(() => import('@/components/tool-ui/developer/CsvToJsonTool').then(mod => mod.CsvToJsonTool));
const Base64EncoderTool = dynamic(() => import('@/components/tool-ui/developer/Base64EncoderTool').then(mod => mod.Base64EncoderTool));
const Base64DecoderTool = dynamic(() => import('@/components/tool-ui/developer/Base64DecoderTool').then(mod => mod.Base64DecoderTool));
const UrlEncoderTool = dynamic(() => import('@/components/tool-ui/developer/UrlEncoderTool').then(mod => mod.UrlEncoderTool));
const UrlDecoderTool = dynamic(() => import('@/components/tool-ui/developer/UrlDecoderTool').then(mod => mod.UrlDecoderTool));
const UuidGeneratorTool = dynamic(() => import('@/components/tool-ui/developer/UuidGeneratorTool').then(mod => mod.UuidGeneratorTool));
const UnixTimestampConverterTool = dynamic(() => import('@/components/tool-ui/developer/UnixTimestampConverterTool').then(mod => mod.UnixTimestampConverterTool));
const JwtDecoderTool = dynamic(() => import('@/components/tool-ui/developer/JwtDecoderTool').then(mod => mod.JwtDecoderTool));
const RegexTesterTool = dynamic(() => import('@/components/tool-ui/developer/RegexTesterTool').then(mod => mod.RegexTesterTool));
const HashGeneratorTool = dynamic(() => import('@/components/tool-ui/developer/HashGeneratorTool').then(mod => mod.HashGeneratorTool));
const HtmlFormatterTool = dynamic(() => import('@/components/tool-ui/developer/HtmlFormatterTool').then(mod => mod.HtmlFormatterTool));
const CssFormatterTool = dynamic(() => import('@/components/tool-ui/developer/CssFormatterTool').then(mod => mod.CssFormatterTool));
const JavascriptFormatterTool = dynamic(() => import('@/components/tool-ui/developer/JavascriptFormatterTool').then(mod => mod.JavascriptFormatterTool));
const SqlFormatterTool = dynamic(() => import('@/components/tool-ui/developer/SqlFormatterTool').then(mod => mod.SqlFormatterTool));
const XmlFormatterTool = dynamic(() => import('@/components/tool-ui/developer/XmlFormatterTool').then(mod => mod.XmlFormatterTool));

const PercentageCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/PercentageCalculatorTool').then(mod => mod.PercentageCalculatorTool));
const PercentageIncreaseCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/PercentageIncreaseCalculatorTool').then(mod => mod.PercentageIncreaseCalculatorTool));
const PercentageDifferenceCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/PercentageDifferenceCalculatorTool').then(mod => mod.PercentageDifferenceCalculatorTool));
const AgeCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/AgeCalculatorTool').then(mod => mod.AgeCalculatorTool));
const DateDifferenceCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/DateDifferenceCalculatorTool').then(mod => mod.DateDifferenceCalculatorTool));
const TimeDurationCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/TimeDurationCalculatorTool').then(mod => mod.TimeDurationCalculatorTool));
const UnitConverterTool = dynamic(() => import('@/components/tool-ui/calculator/UnitConverterTool').then(mod => mod.UnitConverterTool));
const DiscountCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/DiscountCalculatorTool').then(mod => mod.DiscountCalculatorTool));
const ProfitMarginCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/ProfitMarginCalculatorTool').then(mod => mod.ProfitMarginCalculatorTool));
const MarkupCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/MarkupCalculatorTool').then(mod => mod.MarkupCalculatorTool));
const GstCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/GstCalculatorTool').then(mod => mod.GstCalculatorTool));
const EmiCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/EmiCalculatorTool').then(mod => mod.EmiCalculatorTool));
const SimpleInterestCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/SimpleInterestCalculatorTool').then(mod => mod.SimpleInterestCalculatorTool));
const CompoundInterestCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/CompoundInterestCalculatorTool').then(mod => mod.CompoundInterestCalculatorTool));
const AverageCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/AverageCalculatorTool').then(mod => mod.AverageCalculatorTool));
const RatioCalculatorTool = dynamic(() => import('@/components/tool-ui/calculator/RatioCalculatorTool').then(mod => mod.RatioCalculatorTool));
const NumberToWordsTool = dynamic(() => import('@/components/tool-ui/calculator/NumberToWordsTool').then(mod => mod.NumberToWordsTool));
const RandomNumberGeneratorTool = dynamic(() => import('@/components/tool-ui/calculator/RandomNumberGeneratorTool').then(mod => mod.RandomNumberGeneratorTool));
const TimeZoneConverterTool = dynamic(() => import('@/components/tool-ui/calculator/TimeZoneConverterTool').then(mod => mod.TimeZoneConverterTool));

const MetaTagGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/MetaTagGeneratorTool').then(mod => mod.MetaTagGeneratorTool));
const MetaDescriptionGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/MetaDescriptionGeneratorTool').then(mod => mod.MetaDescriptionGeneratorTool));
const OpenGraphGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/OpenGraphGeneratorTool').then(mod => mod.OpenGraphGeneratorTool));
const TwitterCardGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/TwitterCardGeneratorTool').then(mod => mod.TwitterCardGeneratorTool));
const RobotsTxtGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/RobotsTxtGeneratorTool').then(mod => mod.RobotsTxtGeneratorTool));
const SitemapGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/SitemapGeneratorTool').then(mod => mod.SitemapGeneratorTool));
const SitemapValidatorTool = dynamic(() => import('@/components/tool-ui/seo/SitemapValidatorTool').then(mod => mod.SitemapValidatorTool));
const CanonicalUrlGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/CanonicalUrlGeneratorTool').then(mod => mod.CanonicalUrlGeneratorTool));
const SlugGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/SlugGeneratorTool').then(mod => mod.SlugGeneratorTool));
const SerpSnippetPreviewTool = dynamic(() => import('@/components/tool-ui/seo/SerpSnippetPreviewTool').then(mod => mod.SerpSnippetPreviewTool));
const SchemaMarkupGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/SchemaMarkupGeneratorTool').then(mod => mod.SchemaMarkupGeneratorTool));
const FaqSchemaGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/FaqSchemaGeneratorTool').then(mod => mod.FaqSchemaGeneratorTool));
const BreadcrumbSchemaGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/BreadcrumbSchemaGeneratorTool').then(mod => mod.BreadcrumbSchemaGeneratorTool));
const KeywordDensityCheckerTool = dynamic(() => import('@/components/tool-ui/seo/KeywordDensityCheckerTool').then(mod => mod.KeywordDensityCheckerTool));
const HeadingCheckerTool = dynamic(() => import('@/components/tool-ui/seo/HeadingCheckerTool').then(mod => mod.HeadingCheckerTool));
const SeoContentAnalyzerTool = dynamic(() => import('@/components/tool-ui/seo/SeoContentAnalyzerTool').then(mod => mod.SeoContentAnalyzerTool));
const HreflangGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/HreflangGeneratorTool').then(mod => mod.HreflangGeneratorTool));
const HtaccessRedirectGeneratorTool = dynamic(() => import('@/components/tool-ui/seo/HtaccessRedirectGeneratorTool').then(mod => mod.HtaccessRedirectGeneratorTool));

const WordCounterTool = dynamic(() => import('@/components/tool-ui/text/WordCounterTool').then(mod => mod.WordCounterTool));
const CharacterCounterTool = dynamic(() => import('@/components/tool-ui/text/CharacterCounterTool').then(mod => mod.CharacterCounterTool));
const SentenceCounterTool = dynamic(() => import('@/components/tool-ui/text/SentenceCounterTool').then(mod => mod.SentenceCounterTool));
const ReadingTimeCalculatorTool = dynamic(() => import('@/components/tool-ui/text/ReadingTimeCalculatorTool').then(mod => mod.ReadingTimeCalculatorTool));
const CaseConverterTool = dynamic(() => import('@/components/tool-ui/text/CaseConverterTool').then(mod => mod.CaseConverterTool));
const TextRepeaterTool = dynamic(() => import('@/components/tool-ui/text/TextRepeaterTool').then(mod => mod.TextRepeaterTool));
const RemoveDuplicateLinesTool = dynamic(() => import('@/components/tool-ui/text/RemoveDuplicateLinesTool').then(mod => mod.RemoveDuplicateLinesTool));
const SortLinesTool = dynamic(() => import('@/components/tool-ui/text/SortLinesTool').then(mod => mod.SortLinesTool));
const RemoveEmptyLinesTool = dynamic(() => import('@/components/tool-ui/text/RemoveEmptyLinesTool').then(mod => mod.RemoveEmptyLinesTool));
const TextCleanerTool = dynamic(() => import('@/components/tool-ui/text/TextCleanerTool').then(mod => mod.TextCleanerTool));
const FindAndReplaceTool = dynamic(() => import('@/components/tool-ui/text/FindAndReplaceTool').then(mod => mod.FindAndReplaceTool));
const TextReverseTool = dynamic(() => import('@/components/tool-ui/text/TextReverseTool').then(mod => mod.TextReverseTool));
const CharacterFrequencyCounterTool = dynamic(() => import('@/components/tool-ui/text/CharacterFrequencyCounterTool').then(mod => mod.CharacterFrequencyCounterTool));
const LineCounterTool = dynamic(() => import('@/components/tool-ui/text/LineCounterTool').then(mod => mod.LineCounterTool));

import { ArrowLeft, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface ToolPageProps {
  params: Promise<{
    slug: string;
  }>;
}

import { TOOL_REDIRECT_MAP } from '@/data/tool-redirects';

const DEDICATED_TOOL_SLUGS = [
  'compress-image',
  'reduce-image-size-in-kb',
  'reduce-image-size-kb',
  'resize-image-pixel',
  'passport-photo-maker',
  'image-to-pdf',
  'pdf-to-images',
  'compress-pdf',
  'jpg-to-png',
  'png-to-jpg',
  'bulk-image-resizer',
  'merge-pdf',
  'split-pdf',
  'rotate-pdf',
  'delete-pdf-pages',
  'extract-pdf-pages',
  'add-page-numbers-pdf',
  'add-watermark-pdf',
  'crop-image',
  'flip-image',
  'rotate-image',
  'image-to-webp',
  'image-to-avif',
  'image-to-base64',
  'base64-to-image',
  'image-color-picker',
  'image-metadata-viewer',
  'favicon-generator',
  'image-filters',
  'image-framer',
  'image-upscaler',
  'image-watermark',
  'text-to-handwriting',
  'image-to-text-ocr',
  'increase-image-size-in-kb',
  'generate-signature',
  '14kb-photo-size',
  'compress-pdf-12kb',
  'compress-pdf-140kb',
  'convert-black-image-to-white',
  'picture-to-pixel-art',
  'jpeg-to-jpg',
  'jpg-to-kb',
  'pan-card-photo-resizer',
  'heic-to-jpg',
  'signature-resizer-10kb-to-20kb',
  'postcard-size-photo-maker',
  'id-card-front-back-merger',
  'speedometer',
  'url-shortener',
];

export async function generateStaticParams() {
  return ALL_TOOLS
    .filter((tool) => !DEDICATED_TOOL_SLUGS.includes(tool.slug) && !TOOL_REDIRECT_MAP[tool.slug])
    .map((tool) => ({
      slug: tool.slug,
    }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: 'Tool Not Found - SizeSnap',
    };
  }

  const baseTitle = `${tool.name} Online Free`;
  const seoTitle = baseTitle.length <= 49 ? `${baseTitle} | SizeSnap` : baseTitle;
  const rawDesc = tool.shortDescription
    ? `${tool.shortDescription} Use ${tool.name} online free — fast, accurate, 100% private in your browser with zero sign-up.`
    : `Use SizeSnap ${tool.name} online for free. Fast, accurate, 100% browser-side ${tool.categoryTitle.toLowerCase()} with zero uploads or watermarks.`;
  const seoDesc = rawDesc.length > 158 ? rawDesc.slice(0, 155).trimEnd() + '...' : rawDesc;

  return {
    title: seoTitle,
    description: seoDesc,
    keywords: Array.from(new Set([
      ...(tool.keywords || []),
      ...(tool.aliases || []),
      `${tool.name.toLowerCase()} online`,
      `free ${tool.name.toLowerCase()}`,
    ])),
    alternates: {
      canonical: `https://www.sizesnap.in/tools/${tool.slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: seoDesc,
      url: `https://www.sizesnap.in/tools/${tool.slug}`,
      siteName: 'SizeSnap',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDesc,
    },
  };
}


const CgpaCalculatorTool = dynamic(() => import('@/components/tool-ui/student/CgpaCalculatorTool').then(mod => mod.CgpaCalculatorTool));
const GpaCalculatorTool = dynamic(() => import('@/components/tool-ui/student/GpaCalculatorTool').then(mod => mod.GpaCalculatorTool));
const SgpaCalculatorTool = dynamic(() => import('@/components/tool-ui/student/SgpaCalculatorTool').then(mod => mod.SgpaCalculatorTool));
const MarksPercentageCalculatorTool = dynamic(() => import('@/components/tool-ui/student/MarksPercentageCalculatorTool').then(mod => mod.MarksPercentageCalculatorTool));
const AttendanceCalculatorTool = dynamic(() => import('@/components/tool-ui/student/AttendanceCalculatorTool').then(mod => mod.AttendanceCalculatorTool));
const RequiredAttendanceCalculatorTool = dynamic(() => import('@/components/tool-ui/student/RequiredAttendanceCalculatorTool').then(mod => mod.RequiredAttendanceCalculatorTool));
const StudyHoursCalculatorTool = dynamic(() => import('@/components/tool-ui/student/StudyHoursCalculatorTool').then(mod => mod.StudyHoursCalculatorTool));
const PomodoroTimerTool = dynamic(() => import('@/components/tool-ui/student/PomodoroTimerTool').then(mod => mod.PomodoroTimerTool));
const ExamCountdownTool = dynamic(() => import('@/components/tool-ui/student/ExamCountdownTool').then(mod => mod.ExamCountdownTool));
const StudySessionTimerTool = dynamic(() => import('@/components/tool-ui/student/StudySessionTimerTool').then(mod => mod.StudySessionTimerTool));
const GradeCalculatorTool = dynamic(() => import('@/components/tool-ui/student/GradeCalculatorTool').then(mod => mod.GradeCalculatorTool));
const MarksRequiredCalculatorTool = dynamic(() => import('@/components/tool-ui/student/MarksRequiredCalculatorTool').then(mod => mod.MarksRequiredCalculatorTool));
const WeightedGradeCalculatorTool = dynamic(() => import('@/components/tool-ui/student/WeightedGradeCalculatorTool').then(mod => mod.WeightedGradeCalculatorTool));
const PdfPageCounterTool = dynamic(() => import('@/components/tool-ui/exam/PdfPageCounterTool').then(mod => mod.PdfPageCounterTool));

export default async function ToolDetailPage({ params }: ToolPageProps) {
  const { slug } = await params;

  // Check smart redirect map first (301/308 permanent redirect for SEO PageRank preservation)
  if (TOOL_REDIRECT_MAP[slug]) {
    permanentRedirect(TOOL_REDIRECT_MAP[slug]);
  }

  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  // Related tools from the same category
  const relatedTools = ALL_TOOLS.filter(
    (t) => t.categoryId === tool.categoryId && t.slug !== tool.slug
  ).slice(0, 6);

  const categoryHref = tool.categoryId.endsWith('-tools')
    ? `/${tool.categoryId}`
    : `/${tool.categoryId}-tools`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.sizesnap.in/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: tool.categoryTitle,
        item: `https://www.sizesnap.in${categoryHref}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.name,
        item: `https://www.sizesnap.in/tools/${tool.slug}`,
      },
    ],
  };

  // Category-tailored How-to Steps
  const howToSteps = (() => {
    if (tool.categoryId === 'calculator' || tool.categoryId === 'student') {
      return [
        `Enter your numeric values or parameters into the ${tool.name} inputs above.`,
        `SizeSnap automatically computes instant, mathematically verified results in real time.`,
        `Inspect the calculated percentage, grades, or duration breakdown with formula explanation.`,
        `Copy the result or use it directly for your academic schedules, exams, or financial records.`
      ];
    }
    if (tool.categoryId === 'developer' || tool.categoryId === 'seo') {
      return [
        `Paste or input your code, JSON, URL, or metadata into the workspace editor.`,
        `Select your desired transformation (Format, Minify, Validate, Encode, or Preview).`,
        `Review the syntax-highlighted, error-checked output processed directly by your browser.`,
        `Click "Copy to Clipboard" to paste the clean, deterministic result into your code or website.`
      ];
    }
    if (tool.categoryId === 'writing' || tool.categoryId === 'text') {
      return [
        `Paste or type your text content into the input box above.`,
        `Select your preferred formatting rules (Case conversion, line sorting, space cleaning, or counting).`,
        `SizeSnap processes your text instantly with live character and word counters.`,
        `Click Copy to save your polished, publication-ready text directly to your clipboard.`
      ];
    }
    return [
      `Enter or upload your data into the ${tool.name} workspace above.`,
      `Adjust any custom parameters or options according to your requirements.`,
      `Preview the real-time processed output generated locally in your browser.`,
      `Download or copy the completed result with 100% privacy and zero watermarks.`
    ];
  })();

  const toolFeatures = [
    {
      title: '100% Client-Side Processing',
      desc: 'All calculations and conversions run entirely inside your browser memory. No data is sent to external servers.'
    },
    {
      title: 'Real-Time Instant Execution',
      desc: 'Experience zero-delay, live output updates without page reloads or server queuing delays.'
    },
    {
      title: 'Free & Without Watermarks',
      desc: 'Enjoy full access with zero daily limits, no hidden subscription paywalls, and no branding watermarks.'
    },
    {
      title: 'Touch & Mobile Friendly',
      desc: 'Optimized responsive UI for Android smartphones, iPhones, iPads, laptops, and wide desktop screens.'
    }
  ];

  const toolFaqs = [
    {
      question: `How do I use the ${tool.name} tool on SizeSnap?`,
      answer: `Open the tool, enter or paste your information into the fields above, and view instant results. SizeSnap executes everything locally in real time without needing complex software.`
    },
    {
      question: `Are my data and inputs safe when using ${tool.name}?`,
      answer: `Yes, completely. SizeSnap prioritizes strict user privacy. All processing for ${tool.name} happens 100% on your device using client-side JavaScript APIs. Your data, code, and text are never uploaded, logged, or shared.`
    },
    {
      question: `Can I use ${tool.name} on my smartphone?`,
      answer: `Yes! ${tool.name} is fully mobile-responsive. You can access it on any smartphone browser (Google Chrome, Safari, Firefox, Edge) with smooth touch controls and zero app installations.`
    },
    {
      question: `Is ${tool.name} free with unlimited usage?`,
      answer: `Yes, 100% free with unlimited daily usage. There are no paywalls, hidden credits, or watermarks added to your results.`
    }
  ];

  const categoryTable = (() => {
    if (tool.categoryId === 'calculator' || tool.categoryId === 'student' || tool.categoryId === 'student-tools') {
      return {
        caption: `${tool.name} — Quick Reference Formulas & Academic Standards`,
        headers: ['Metric / Scale', 'Standard Formula / Rule', 'Common Indian Board / University Usage'],
        rows: [
          ['CBSE / Engineering CGPA to %', 'Percentage = CGPA × 9.5', 'CBSE Class 10/12, NITs, Central Universities'],
          ['10-Point SGPA / GPA Scale', 'Percentage = (SGPA - 0.75) × 10', 'AICTE, SPPU, Mumbai University, MAKAUT'],
          ['Direct Marks Percentage', '(Obtained Marks ÷ Total Marks) × 100', 'SSC, Banking, State Board Marksheets'],
          ['Minimum Attendance Rule', '(Attended Classes ÷ Total Held) × 100 ≥ 75%', 'UGC, IITs, Medical & Degree Colleges'],
        ],
      };
    }
    if (tool.categoryId === 'developer') {
      return {
        caption: `${tool.name} — Technical Encoding & Validation Specifications`,
        headers: ['Operation Mode', 'Execution Engine', 'Standard / RFC Compliance'],
        rows: [
          ['Syntax & Schema Parsing', '100% In-Browser V8 / Web Crypto API', 'RFC 8259 (JSON) / RFC 4648 (Base64)'],
          ['Character Encoding', 'UTF-8 Safe Byte Serialization', 'Zero server round-trips or logging'],
          ['Max Payload Capacity', 'Up to 10 MB local text/code buffer', 'Instant sub-10ms execution'],
        ],
      };
    }
    if (tool.categoryId === 'seo') {
      return {
        caption: `${tool.name} — 2026 Google Search & Social Snippet Guidelines`,
        headers: ['SEO Element', 'Recommended Length / Spec', 'Impact on Search Visibility'],
        rows: [
          ['Title Tag', '50 – 60 characters (~580px)', 'Primary clickable headline in Google SERP'],
          ['Meta Description', '140 – 160 characters (~920px)', 'Boosts organic click-through rate (CTR)'],
          ['Open Graph Image', '1200 × 630 pixels (1.91:1)', 'Rich preview cards on WhatsApp, X & LinkedIn'],
          ['JSON-LD Structured Data', 'Schema.org @graph format', 'Enables FAQ, HowTo & Software rich results'],
        ],
      };
    }
    return {
      caption: `${tool.name} — Quick Specification & Processing Overview`,
      headers: ['Feature', 'Specification', 'Benefit'],
      rows: [
        ['Processing Architecture', '100% Client-Side Browser Engine', 'Files and text never leave your device'],
        ['Output Quality', 'Deterministic Lossless / Target-Locked', 'Zero watermarks or formatting corruption'],
        ['Device Compatibility', 'Android, iOS, Windows, macOS', 'Works instantly without installing apps'],
      ],
    };
  })();

  const targetKeywords = Array.from(new Set([
    ...(tool.keywords || []),
    ...(tool.aliases || []),
    `${tool.name.toLowerCase()} online`,
    `free ${tool.name.toLowerCase()}`,
    `${tool.name.toLowerCase()} tool`
  ])).slice(0, 10);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:text-[#414FA8] flex items-center gap-1 font-medium">
            <ArrowLeft className="h-3.5 w-3.5" /> All Tools
          </Link>
          <span>/</span>
          <Link href={categoryHref} className="hover:text-[#414FA8] font-medium transition-colors">
            {tool.categoryTitle}
          </Link>
          <span>/</span>
          <span className="text-gray-800 font-semibold">{tool.name}</span>
        </div>

        {/* Tool Header Box */}
        <div className="bg-white p-6 rounded-[4px] border border-gray-200 shadow-xs mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-4">
            <div>
              <span className="text-[11px] font-semibold text-[#414FA8] uppercase tracking-wider bg-[#EEF1FB] px-2 py-0.5 rounded">
                {tool.categoryTitle}
              </span>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-2">
                {tool.name}
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                {tool.shortDescription || `Fast, secure and free online tool for ${tool.name.toLowerCase()}.`}
              </p>
            </div>
            <Link
              href="/#directory"
              className="inline-flex items-center justify-center self-start sm:self-auto px-3.5 py-2 text-xs font-medium text-[#414FA8] bg-[#EEF1FB] border border-[#9AA3C8] rounded hover:bg-[#E2E7F8] transition-colors"
            >
              Browse other tools
            </Link>
          </div>

                    {/* Interactive Workspace Shell Placeholder */}
          <div className="mt-4">
            {tool.slug === 'word-counter' && <WordCounterTool />}
            {tool.slug === 'character-counter' && <CharacterCounterTool />}
            {tool.slug === 'sentence-counter' && <SentenceCounterTool />}
            {tool.slug === 'reading-time-calculator' && <ReadingTimeCalculatorTool />}
            {tool.slug === 'case-converter' && <CaseConverterTool />}
            {tool.slug === 'text-repeater' && <TextRepeaterTool />}
            {tool.slug === 'remove-duplicate-lines' && <RemoveDuplicateLinesTool />}
            {tool.slug === 'sort-lines' && <SortLinesTool />}
            {tool.slug === 'remove-empty-lines' && <RemoveEmptyLinesTool />}
            {tool.slug === 'text-cleaner' && <TextCleanerTool />}
            {tool.slug === 'find-and-replace' && <FindAndReplaceTool />}
            {tool.slug === 'text-reverse' && <TextReverseTool />}
            {tool.slug === 'character-frequency-counter' && <CharacterFrequencyCounterTool />}
            {tool.slug === 'line-counter' && <LineCounterTool />}
            {tool.slug === 'text-formatter' && <TextFormatterTool />}
            {tool.slug === 'paragraph-formatter' && <ParagraphFormatterTool />}
            {tool.slug === 'remove-line-breaks' && <RemoveLineBreaksTool />}
            {tool.slug === 'remove-extra-spaces' && <RemoveExtraSpacesTool />}
            {tool.slug === 'list-formatter' && <ListFormatterTool />}
            {tool.slug === 'bullet-point-generator' && <BulletPointGeneratorTool />}
            {tool.slug === 'numbered-list-generator' && <NumberedListGeneratorTool />}
            {tool.slug === 'lorem-ipsum-generator' && <LoremIpsumGeneratorTool />}
            {tool.slug === 'random-paragraph-generator' && <RandomParagraphGeneratorTool />}
            {tool.slug === 'email-text-formatter' && <EmailTextFormatterTool />}
            {tool.slug === 'json-formatter' && <JsonFormatterTool />}
            {tool.slug === 'json-validator' && <JsonValidatorTool />}
            {tool.slug === 'json-minifier' && <JsonMinifierTool />}
            {tool.slug === 'json-viewer' && <JsonViewerTool />}
            {tool.slug === 'json-to-csv' && <JsonToCsvTool />}
            {tool.slug === 'csv-to-json' && <CsvToJsonTool />}
            {tool.slug === 'base64-encoder' && <Base64EncoderTool />}
            {tool.slug === 'base64-decoder' && <Base64DecoderTool />}
            {tool.slug === 'url-encoder' && <UrlEncoderTool />}
            {tool.slug === 'url-decoder' && <UrlDecoderTool />}
            {tool.slug === 'uuid-generator' && <UuidGeneratorTool />}
            {tool.slug === 'unix-timestamp-converter' && <UnixTimestampConverterTool />}
            {tool.slug === 'jwt-decoder' && <JwtDecoderTool />}
            {tool.slug === 'regex-tester' && <RegexTesterTool />}
            {tool.slug === 'hash-generator' && <HashGeneratorTool />}
            {tool.slug === 'html-formatter' && <HtmlFormatterTool />}
            {tool.slug === 'css-formatter' && <CssFormatterTool />}
            {tool.slug === 'javascript-formatter' && <JavascriptFormatterTool />}
            {tool.slug === 'sql-formatter' && <SqlFormatterTool />}
            {tool.slug === 'xml-formatter' && <XmlFormatterTool />}
            {tool.slug === 'percentage-calculator' && <PercentageCalculatorTool />}
            {tool.slug === 'percentage-increase-calculator' && <PercentageIncreaseCalculatorTool />}
            {tool.slug === 'percentage-difference-calculator' && <PercentageDifferenceCalculatorTool />}
            {tool.slug === 'age-calculator' && <AgeCalculatorTool />}
            {tool.slug === 'date-difference-calculator' && <DateDifferenceCalculatorTool />}
            {tool.slug === 'time-duration-calculator' && <TimeDurationCalculatorTool />}
            {tool.slug === 'unit-converter' && <UnitConverterTool />}
            {tool.slug === 'discount-calculator' && <DiscountCalculatorTool />}
            {tool.slug === 'profit-margin-calculator' && <ProfitMarginCalculatorTool />}
            {tool.slug === 'markup-calculator' && <MarkupCalculatorTool />}
            {tool.slug === 'gst-calculator' && <GstCalculatorTool />}
            {tool.slug === 'emi-calculator' && <EmiCalculatorTool />}
            {tool.slug === 'simple-interest-calculator' && <SimpleInterestCalculatorTool />}
            {tool.slug === 'compound-interest-calculator' && <CompoundInterestCalculatorTool />}
            {tool.slug === 'average-calculator' && <AverageCalculatorTool />}
            {tool.slug === 'ratio-calculator' && <RatioCalculatorTool />}
            {tool.slug === 'number-to-words' && <NumberToWordsTool />}
            {tool.slug === 'random-number-generator' && <RandomNumberGeneratorTool />}
            {tool.slug === 'time-zone-converter' && <TimeZoneConverterTool />}
            {tool.slug === 'meta-tag-generator' && <MetaTagGeneratorTool />}
            {tool.slug === 'meta-description-generator' && <MetaDescriptionGeneratorTool />}
            {tool.slug === 'open-graph-generator' && <OpenGraphGeneratorTool />}
            {tool.slug === 'twitter-card-generator' && <TwitterCardGeneratorTool />}
            {tool.slug === 'robots-txt-generator' && <RobotsTxtGeneratorTool />}
            {tool.slug === 'sitemap-generator' && <SitemapGeneratorTool />}
            {tool.slug === 'sitemap-validator' && <SitemapValidatorTool />}
            {tool.slug === 'canonical-url-generator' && <CanonicalUrlGeneratorTool />}
            {tool.slug === 'slug-generator' && <SlugGeneratorTool />}
            {tool.slug === 'serp-snippet-preview' && <SerpSnippetPreviewTool />}
            {tool.slug === 'schema-markup-generator' && <SchemaMarkupGeneratorTool />}
            {tool.slug === 'faq-schema-generator' && <FaqSchemaGeneratorTool />}
            {tool.slug === 'breadcrumb-schema-generator' && <BreadcrumbSchemaGeneratorTool />}
            {tool.slug === 'keyword-density-checker' && <KeywordDensityCheckerTool />}
            {tool.slug === 'heading-checker' && <HeadingCheckerTool />}
            {tool.slug === 'seo-content-analyzer' && <SeoContentAnalyzerTool />}
            {tool.slug === 'hreflang-generator' && <HreflangGeneratorTool />}
            {tool.slug === 'htaccess-redirect-generator' && <HtaccessRedirectGeneratorTool />}
            {tool.slug === 'cgpa-calculator' && <CgpaCalculatorTool />}
            {tool.slug === 'gpa-calculator' && <GpaCalculatorTool />}
            {tool.slug === 'sgpa-calculator' && <SgpaCalculatorTool />}
            {tool.slug === 'marks-percentage-calculator' && <MarksPercentageCalculatorTool />}
            {tool.slug === 'attendance-calculator' && <AttendanceCalculatorTool />}
            {tool.slug === 'required-attendance-calculator' && <RequiredAttendanceCalculatorTool />}
            {tool.slug === 'study-hours-calculator' && <StudyHoursCalculatorTool />}
            {tool.slug === 'pomodoro-timer' && <PomodoroTimerTool />}
            {tool.slug === 'exam-countdown' && <ExamCountdownTool />}
            {tool.slug === 'study-session-timer' && <StudySessionTimerTool />}
            {tool.slug === 'grade-calculator' && <GradeCalculatorTool />}
            {tool.slug === 'marks-required-calculator' && <MarksRequiredCalculatorTool />}
            {tool.slug === 'weighted-grade-calculator' && <WeightedGradeCalculatorTool />}
            {tool.slug === 'pdf-page-counter' && <PdfPageCounterTool />}
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-5 border-t border-gray-100 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Instant browser processing</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>100% private, files stay safe</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Zero watermark &amp; unlimited use</span>
            </div>
          </div>
        </div>

        {/* Related Category Tools */}
        {relatedTools.length > 0 && (
          <div className="bg-white p-5 rounded-[4px] border border-gray-200 shadow-xs">
            <h2 className="text-sm font-bold text-gray-800 mb-3 border-b border-gray-100 pb-2">
              More {tool.categoryTitle} Tools
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {relatedTools.map((relTool) => (
                <ToolButton key={relTool.id} tool={relTool} />
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Rich SEO Content & FAQs */}
        <ToolSeoContent
          title={tool.name}
          subtitle={`Category: ${tool.categoryTitle} | Processing Mode: ${tool.processingType === 'server' ? 'Secure Server' : '100% Client-Side Private'}`}
          description={`${tool.shortDescription || `SizeSnap ${tool.name} is a fast, free online ${tool.categoryTitle.toLowerCase()} utility built for Indian students, developers, and professionals.`} Ideal when searching for ${targetKeywords.slice(0, 4).join(', ')}. Every action runs instantaneously inside your browser with deterministic output, zero registration, and zero file uploads.`}
          howToSteps={howToSteps}
          features={toolFeatures}
          faqs={toolFaqs}
          keywords={targetKeywords}
          table={categoryTable}
        />
      </main>

      <Footer />
      </div>
    </>
  );
}
