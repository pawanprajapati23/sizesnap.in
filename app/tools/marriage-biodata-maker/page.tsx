import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { MarriageBiodataMakerTool } from '@/components/tool-ui/MarriageBiodataMakerTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'marriage-biodata-maker',
  breadcrumbName: 'Indian Marriage Biodata Maker (PDF)',
  badgeText: 'Traditional A4 PDF · Free',
  trustBadge: 'Zero Watermark · 100% Private',
  applicationCategory: 'UtilitiesApplication',
  relatedHeading: 'Related Document & Photo Tools',
  title: 'Indian Marriage Biodata Maker — Free A4 PDF Download',
  metaTitle: 'Marriage Biodata Maker Online Free — Traditional PDF Download India',
  metaDescription:
    'Create a clean, traditional Indian Marriage Biodata PDF for boy or girl online free. Add photo, personal, family & contact details with Royal Maroon or Navy borders.',
  keywords: [
    'marriage biodata maker online free',
    'indian marriage biodata format pdf',
    'biodata maker for marriage free download',
    'shaadi biodata pdf generator',
    'marriage biodata with photo without watermark',
    'boy girl marriage biodata format',
  ],
  intro:
    'Design an elegant, WhatsApp-ready Indian Marriage Biodata PDF in 2 minutes—completely free with zero watermarks or registration. Choose from Royal Maroon, Peacock Navy, or Classic Ivory frames, upload an optional portrait photo, and download a crisp A4 PDF instantly.',
  schemaName: 'SizeSnap Indian Marriage Biodata Maker PDF',
  schemaDescription:
    'Free browser-based Indian marriage biodata PDF generator with traditional border themes, optional portrait photo, and zero watermark.',
  features: [
    {
      title: '3 Elegant Traditional Themes',
      desc: 'Pick Royal Maroon & Gold, Peacock Navy & Gold, or Classic Ivory Minimal with clean double borders.',
    },
    {
      title: 'Optional Photo & Invocation Header',
      desc: 'Add a neatly cropped portrait photo plus optional Shri Ganeshaya Namah, Ik Onkar, or Bismillah header.',
    },
    {
      title: '100% Private Family Data',
      desc: 'Your family names, phone numbers, and photos stay on your device—nothing is uploaded to any server.',
    },
  ],
  guideHeading: 'What to Include in a Modern Indian Marriage Biodata',
  guideLeft: {
    title: 'Essential Sections Families Look For',
    points: [
      'Personal Basics: Full name, Date/Time/Place of birth (optional for horoscope matching), height, and hometown.',
      'Education & Career: Highest degree, university/college, current designation, company/city, and income range.',
      'Family Background: Parents’ names & occupations, siblings (married/unmarried), and native place.',
      'Clear Contact Details: Primary family contact person, phone number, and city/locality address.',
    ],
  },
  guideRight: {
    title: 'Tips for a Clean, Shareable Biodata PDF',
    points: [
      'Keep everything neatly on 1 single A4 page—concise one-page biodatas read far better on WhatsApp mobile.',
      'Use a recent, well-lit portrait photo with a clean background (avoid group photos or heavy filters).',
      'Leave any sensitive field blank (like exact salary or Gotra) and our generator automatically hides empty rows.',
      'Need to reduce your portrait size before uploading? Use our Passport Photo Maker or Image Compressor.',
    ],
  },
  howToName: 'How to Create a Marriage Biodata PDF Online Free',
  howToSteps: [
    {
      name: 'Choose Border Theme & Optional Header',
      text: 'Select Royal Maroon, Peacock Navy, or Classic Ivory and pick an optional traditional invocation.',
    },
    {
      name: 'Upload Portrait Photo (Optional)',
      text: 'Upload a clear portrait image—it is automatically cropped to a clean 4:5 frame in the top-right corner.',
    },
    {
      name: 'Fill Personal, Career & Family Details',
      text: 'Edit the sample fields with your own details; any blank row is automatically omitted from the final PDF.',
    },
    {
      name: 'Download Print-Ready A4 PDF',
      text: 'Click "Download A4 Biodata PDF" to save a crisp, watermark-free PDF ready to share on WhatsApp or print.',
    },
  ],
  faqs: [
    {
      q: 'Is SizeSnap Marriage Biodata Maker really free without watermarks?',
      a: 'Yes! You can edit and download unlimited A4 PDF marriage biodatas with zero watermarks, zero login, and zero hidden charges.',
    },
    {
      q: 'Will my personal photo or family phone number be stored online?',
      a: 'Never. The entire PDF is built inside your own browser using client-side JavaScript (jsPDF). Once you close the tab, nothing is stored anywhere.',
    },
    {
      q: 'Can I hide optional fields like Gotra, Manglik, or Annual Income?',
      a: 'Yes. Simply clear the text inside any field you do not want to show, and that row will automatically disappear from both the live preview and the downloaded PDF.',
    },
  ],
  relatedSlugs: [
    'resume-biodata-maker',
    'passport-photo-maker',
    'visa-photo-maker',
    'compress-pdf',
    'whatsapp-direct-chat',
    'rent-receipt-generator',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function MarriageBiodataMakerPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <MarriageBiodataMakerTool />
    </HardwareUtilityPage>
  );
}
