import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { ResumeBiodataMakerTool } from '@/components/tool-ui/ResumeBiodataMakerTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'resume-biodata-maker',
  breadcrumbName: 'Resume & Marriage Biodata Maker',
  badgeText: 'Career & Family PDF',
  trustBadge: '2-in-1 ATS Resume + Marriage Biodata',
  applicationCategory: 'BusinessApplication',
  relatedHeading: 'Related Document & Photo Tools',
  title: 'Free ATS Resume Maker & Indian Marriage Biodata PDF',
  metaTitle: 'Free ATS Resume Builder & Marriage Biodata Maker PDF India',
  metaDescription:
    'Create ATS-friendly single-column job resumes or decorative framed Indian Marriage Biodata PDFs in minutes. 100% free, no login, zero watermarks.',
  keywords: [
    'ats resume maker free',
    'marriage biodata maker online free pdf',
    'shadi biodata maker india',
    'fresher resume builder pdf without watermark',
    'bio data format for marriage pdf',
  ],
  intro:
    'Build a recruiter-approved, ATS-friendly job resume OR switch tabs to create a traditional double-bordered Indian Marriage Biodata PDF in minutes. Zero paywalls, zero sign-up, and zero watermarks.',
  schemaName: 'SizeSnap ATS Resume & Marriage Biodata Maker',
  schemaDescription:
    'Free 2-in-1 browser PDF builder for ATS-friendly job resumes and decorative framed Indian marriage biodata sheets.',
  features: [
    {
      title: 'ATS-Friendly Resume Layout',
      desc: 'Clean single-column typography with selectable text so Naukri, LinkedIn, and Workday parsers read 100% of your CV.',
    },
    {
      title: 'Traditional Marriage Biodata Frame',
      desc: 'Classic maroon double-border A4 layout with Personal, Family, Horoscope/Birth, and Contact sections.',
    },
    {
      title: 'Instant Watermark-Free PDF',
      desc: 'Download print-ready and WhatsApp-ready A4 PDFs directly from your browser with complete privacy.',
    },
  ],
  guideHeading: 'Tips for High-Scoring Resumes & Clear Marriage Biodata',
  guideLeft: {
    title: 'How to Pass ATS Screening (Job Resumes)',
    points: [
      'Avoid multi-column graphics, rating stars, and complex tables—single-column text PDFs score highest on ATS software.',
      'Start work experience bullet points with action verbs and numbers (e.g., "Reduced page load time by 35%").',
      'Match your Skills section closely with keywords from the job description.',
    ],
  },
  guideRight: {
    title: 'What to Include in an Indian Marriage Biodata',
    points: [
      'Personal section: Full Name, Date/Time/Place of Birth, Height, Education, and Occupation/Work City.',
      'Family section: Parents’ names & occupations, siblings (married/unmarried), and hometown.',
      'Keep it crisp and fits neatly on a single A4 page for effortless WhatsApp sharing.',
    ],
  },
  howToName: 'How to Create a Resume or Marriage Biodata PDF Online',
  howToSteps: [
    { name: 'Select Resume or Marriage Biodata Tab', text: 'Choose ATS Resume Builder for jobs or Indian Marriage Biodata for family profiles.' },
    { name: 'Fill in Your Details', text: 'Edit the pre-filled template fields with your own personal, career, or family details.' },
    { name: 'Download Clean A4 PDF', text: 'Click the Download PDF button to save your watermark-free A4 file instantly.' },
  ],
  faqs: [
    {
      q: 'Why do most resume websites ask for payment at download, while SizeSnap is free?',
      a: 'SizeSnap generates your PDF 100% inside your own browser without expensive server rendering, allowing us to keep both the ATS Resume Maker and Marriage Biodata Maker completely free forever.',
    },
    {
      q: 'Will Naukri and LinkedIn ATS read this Resume PDF accurately?',
      a: 'Yes! Because the PDF uses clean vector Helvetica text in a standard top-to-bottom layout, Applicant Tracking Systems parse every word cleanly.',
    },
    {
      q: 'Is my personal and family contact information saved anywhere?',
      a: 'Never. All details remain strictly in your browser memory and vanish as soon as you close the tab.',
    },
  ],
  relatedSlugs: [
    'passport-photo-maker',
    'compress-pdf-100kb',
    'salary-slip-generator',
    'salary-in-hand-calculator',
    'sign-pdf',
    'merge-pdf',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function ResumeBiodataMakerPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <ResumeBiodataMakerTool />
    </HardwareUtilityPage>
  );
}
