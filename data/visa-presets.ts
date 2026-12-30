export type VisaCategoryId = 'us' | 'uk-europe' | 'americas' | 'global-tests' | 'asia-pacific';

export interface VisaCategoryInfo {
  id: VisaCategoryId | 'all';
  label: string;
}

export const VISA_CATEGORIES: VisaCategoryInfo[] = [
  { id: 'all', label: 'All Global Presets' },
  { id: 'us', label: 'United States' },
  { id: 'uk-europe', label: 'UK & Schengen Europe' },
  { id: 'americas', label: 'Canada' },
  { id: 'global-tests', label: 'IELTS, SAT & Tests' },
  { id: 'asia-pacific', label: 'Australia & Asia-Pacific' },
];

export interface VisaFormatVariant {
  id: string;
  title: string;
  widthPx: number;
  heightPx: number;
  widthMm: number;
  heightMm: number;
  physicalLabel: string;
  dpi: number;
  minKb: number;
  maxKb: number;
  recommendedKb: number;
  backgroundHex: string;
  backgroundLabel: string;
  eyeLineRatio: number; // Fraction from top edge of frame
  chinLineRatio: number; // Fraction from top edge of frame
  headRatioLabel: string;
  supportsPrintSheet: boolean;
}

export interface VisaPreset {
  id: string;
  slug: string;
  countryCode: string;
  countryLabel: string;
  category: VisaCategoryId;
  name: string;
  shortTitle: string;
  authority: string;
  officialPortalUrl: string;
  officialPortalLabel: string;
  lastVerified: string;
  badge: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  popularFor: string[];
  formats: VisaFormatVariant[];
  complianceGuide: {
    heading: string;
    paragraphs: string[];
    checklist: string[];
  };
  specsRows: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
}

export const VISA_PRESETS: VisaPreset[] = [
  {
    id: 'us-visa-ds-160',
    slug: 'us-visa-ds-160-photo-resizer',
    countryCode: 'US',
    countryLabel: 'United States',
    category: 'us',
    name: 'US Visa DS-160 Digital Photo Resizer (2×2 Inches · 600×600 px)',
    shortTitle: 'US Visa (DS-160)',
    authority: 'U.S. Department of State — Consular Electronic Application Center',
    officialPortalUrl: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html',
    officialPortalLabel: 'travel.state.gov',
    lastVerified: 'December 2026',
    badge: '2×2 in · ≤240 KB',
    metaTitle: 'US Visa DS-160 Photo Resizer (2×2 Inches, 600×600 px, Under 240KB) | SizeSnap',
    metaDescription:
      'Free online US Visa DS-160 photo resizer. Crop and convert your digital portrait to exact 2×2 inches (600×600 px at 300 DPI) JPEG under 240 KB with white background and live eye-line guides.',
    summary:
      'Create an embassy-compliant U.S. nonimmigrant (DS-160 / B1-B2 / F-1 / H-1B) digital photograph at exactly 600×600 pixels (2×2 inches, 51×51 mm, 300 DPI) under 240 KB with a pure white background.',
    popularFor: ['B1/B2 Tourist & Business', 'F-1 / J-1 Student Visa', 'H-1B & L-1 Work Visa', 'DS-260 Immigrant Visa'],
    formats: [
      {
        id: 'ds160-digital',
        title: 'Digital Upload (600×600 px)',
        widthPx: 600,
        heightPx: 600,
        widthMm: 51,
        heightMm: 51,
        physicalLabel: '2 × 2 inches (51 × 51 mm)',
        dpi: 300,
        minKb: 15,
        maxKb: 240,
        recommendedKb: 145,
        backgroundHex: '#FFFFFF',
        backgroundLabel: 'Pure White or Off-White',
        eyeLineRatio: 0.39,
        chinLineRatio: 0.72,
        headRatioLabel: '50%–69% head height (1–1 3/8 in)',
        supportsPrintSheet: true,
      },
      {
        id: 'ds160-hd',
        title: 'High-Res Square (1200×1200 px)',
        widthPx: 1200,
        heightPx: 1200,
        widthMm: 51,
        heightMm: 51,
        physicalLabel: '2 × 2 inches (51 × 51 mm)',
        dpi: 600,
        minKb: 30,
        maxKb: 240,
        recommendedKb: 195,
        backgroundHex: '#FFFFFF',
        backgroundLabel: 'Pure White or Off-White',
        eyeLineRatio: 0.39,
        chinLineRatio: 0.72,
        headRatioLabel: '50%–69% head height',
        supportsPrintSheet: true,
      },
    ],
    complianceGuide: {
      heading: 'Official US Visa DS-160 Photo Compliance Guide',
      paragraphs: [
        'The U.S. Department of State CEAC portal runs an automated biometric pre-check whenever you upload a digital photograph for Form DS-160 or DS-260. Even minor deviations in aspect ratio, shadow falloff, eyeglasses, or JPEG compression over 240 KB trigger an immediate upload error or delay consular processing.',
        'Your photograph must be a perfect 1:1 square between 600×600 pixels and 1200×1200 pixels, exported in sRGB JPEG format strictly under 240 KB. In physical print measurements, the frame equals 2 × 2 inches (51 × 51 mm) at 300 DPI. Inside that square, your head height measured from the bottom of the chin to the top of the head (including hair) must fill 50% to 69% of total vertical height, while eye level sits between 56% and 69% from the bottom edge.',
        'Stand in front of a plain white or off-white wall illuminated evenly from the front so no shadows fall across your ears, jawline, or backdrop. Remove all eyeglasses completely—since November 2016, corrective frames and tinted lenses are prohibited unless accompanied by a signed physician statement for post-surgical protection.',
        'Maintain a neutral facial expression with both eyes open, mouth closed, and camera lens directly at eye level. Head coverings are allowed only for daily religious observance, and the full oval of your face from chin to hairline must remain visible without casting dark shadows. Never apply beauty filters or digital skin retouching before uploading.',
      ],
      checklist: [
        'Exact square dimensions: 600×600 px (up to 1200×1200 px) at 300 DPI.',
        'JPEG file size strictly under 240 KB with natural sRGB color.',
        'No eyeglasses, sunglasses, headphones, or hats.',
        'Taken within the last 6 months against a uniform white background.',
      ],
    },
    specsRows: [
      { label: 'Physical Size', value: '2 × 2 inches (51 × 51 mm)' },
      { label: 'Pixel Dimensions', value: '600 × 600 px (min) to 1200 × 1200 px' },
      { label: 'File Size Limit', value: 'Maximum 240 KB (JPEG / .jpg only)' },
      { label: 'Resolution', value: '300 DPI embedded JFIF metadata' },
      { label: 'Head Height Ratio', value: '50% to 69% (chin to crown)' },
      { label: 'Background Color', value: 'Plain white or off-white, shadow-free' },
      { label: 'Eyeglasses Rule', value: 'Strictly prohibited since Nov 2016' },
    ],
    faqs: [
      {
        q: 'Why does CEAC DS-160 reject my 2×2 inch visa photo?',
        a: 'Common rejections happen when the image exceeds 240 KB, lacks a true 1:1 square aspect ratio, shows glare or eyeglasses, or places the head outside the 50%–69% height zone.',
      },
      {
        q: 'Can I remove my room background using this US Visa tool?',
        a: 'Yes. Click the 1-Click White Background button inside the editor to replace colored or uneven indoor walls with a clean #FFFFFF studio backdrop directly in your browser.',
      },
      {
        q: 'Does SizeSnap upload my US visa photo to a server?',
        a: 'No. Every crop, biometric alignment, white-background pass, and 240 KB compression runs locally in your browser memory.',
      },
      {
        q: 'Can I print 2×2 inch copies for my VAC / Embassy appointment?',
        a: 'Yes. After adjusting the eye-line and oval guide, click Download 4×6 Print Sheet (300 DPI) to print up to six exact 2×2 inch photos at any photo lab.',
      },
    ],
  },
  {
    id: 'us-dv-lottery',
    slug: 'us-dv-lottery-photo-checker',
    countryCode: 'US',
    countryLabel: 'United States',
    category: 'us',
    name: 'US DV Lottery (Green Card) Photo Resizer & Checker (600×600 px)',
    shortTitle: 'US DV Lottery Checker',
    authority: 'U.S. Department of State — Electronic Diversity Visa Program',
    officialPortalUrl: 'https://dvprogram.state.gov/',
    officialPortalLabel: 'dvprogram.state.gov',
    lastVerified: 'December 2026',
    badge: 'DV Entry · 600×600',
    metaTitle: 'US DV Lottery Photo Checker & Resizer (600×600 px, ≤240KB) | SizeSnap',
    metaDescription:
      'Verify and resize your Diversity Visa (Green Card) DV Lottery photo to strict 600×600 pixels, 50%–69% head height, eye-level guide, pure white background, and under 240 KB JPEG.',
    summary:
      'Format and inspect your Diversity Visa (Green Card) entry photo against official DV Program rules: exact 600×600 px square JPEG under 240 KB with real-time eye-line and crown-to-chin ratio overlay.',
    popularFor: ['DV-2027 / DV-2028 Entry', 'Principal Applicant Photo', 'Spouse & Child Photos', 'Green Card Lottery'],
    formats: [
      {
        id: 'dv-600',
        title: 'DV Lottery Standard (600×600 px)',
        widthPx: 600,
        heightPx: 600,
        widthMm: 51,
        heightMm: 51,
        physicalLabel: '2 × 2 inches (51 × 51 mm)',
        dpi: 300,
        minKb: 20,
        maxKb: 240,
        recommendedKb: 160,
        backgroundHex: '#FFFFFF',
        backgroundLabel: 'Pure White or Off-White',
        eyeLineRatio: 0.38,
        chinLineRatio: 0.71,
        headRatioLabel: '50%–69% head height · Eyes 56%–69% from bottom',
        supportsPrintSheet: true,
      },
    ],
    complianceGuide: {
      heading: 'Official US DV Lottery Photo Rules & Disqualification Fixes',
      paragraphs: [
        'Every year, thousands of Electronic Diversity Visa (Green Card) entries are automatically disqualified before selection—often without warning on confirmation—because applicants reuse an older photograph, exceed 240 KB, or wear glasses.',
        'The DV Lottery requires a fresh digital portrait taken within the last six months, saved as a color JPEG (24 bits per pixel in sRGB) at exact square dimensions starting at 600×600 pixels and strictly capped at 240 KB (maximum 20:1 compression ratio). Do not upload scanned film prints that show halftone dots, paper textures, or glossy glare.',
        'Use the interactive zoom and drag handles with our live oval biometric overlay enabled so your crown sits neatly inside the upper margin and your chin aligns cleanly near the lower guide. Eye height must fall between 56% and 69% up from the bottom edge of the square frame, while head height covers 50% to 69% of total vertical pixels.',
        'Keep your shoulders square to the lens, mouth closed, and expression completely neutral. Ensure background walls appear clean white or off-white without furniture, door frames, or dark flash shadows behind the ears. Never add digital beauty smoothing, background blur portraits, or studio watermarks.',
      ],
      checklist: [
        'New photo captured within the past 6 months (never reuse last year’s DV photo).',
        'Strictly 600×600 px square JPEG at 240 KB or less.',
        'Head centered with neutral face, mouth closed, and zero spectacles.',
        'Even illumination without shadows on face or white background.',
      ],
    },
    specsRows: [
      { label: 'Physical Equivalent', value: '2 × 2 inches (51 × 51 mm)' },
      { label: 'Digital Dimensions', value: '600 × 600 px exact 1:1 square' },
      { label: 'Maximum File Size', value: '240 KB (Recommended 120–190 KB)' },
      { label: 'Color & Format', value: '24-bit sRGB Color JPEG (.jpg)' },
      { label: 'Eye Vertical Position', value: '56% to 69% from bottom edge' },
      { label: 'Photo Recency', value: 'Taken within the last 6 months' },
    ],
    faqs: [
      {
        q: 'Can I reuse the same photo from a previous DV Lottery entry?',
        a: 'No. Submitting a photograph identical to an earlier Diversity Visa entry is an automatic ground for disqualification even if you win the lottery.',
      },
      {
        q: 'What is the ideal file size for the DV Lottery photo upload?',
        a: 'Keep the JPEG strictly under 240 KB (targeting 120–180 KB preserves sharp detail while guaranteeing an instant upload pass).',
      },
      {
        q: 'How do I check eye position and head height accurately?',
        a: 'Turn on the Biometric Guides toggle inside the preview window and drag/zoom your portrait until your eyes meet the green Eye Line and your head fits inside the oval.',
      },
      {
        q: 'Are portrait-mode smartphone blur photos accepted?',
        a: 'Avoid synthetic portrait-mode blur around hair edges. Shoot in normal photo mode against a bright plain white wall or use our 1-Click White Background tool.',
      },
    ],
  },
  {
    id: 'uk-passport-visa',
    slug: 'uk-passport-visa-photo-maker',
    countryCode: 'GB',
    countryLabel: 'United Kingdom',
    category: 'uk-europe',
    name: 'UK Passport & Visa Digital Photo Maker (35×45 mm · 600×750 px)',
    shortTitle: 'UK Passport & Visa',
    authority: 'HM Passport Office & UK Visas and Immigration (GOV.UK)',
    officialPortalUrl: 'https://www.gov.uk/photos-for-passports',
    officialPortalLabel: 'gov.uk/photos-for-passports',
    lastVerified: 'December 2026',
    badge: 'GOV.UK · 600×750',
    metaTitle: 'UK Passport & Visa Digital Photo Maker (35×45 mm, 600×750 px) | SizeSnap',
    metaDescription:
      'Create an official UK passport or UKVI visa digital photo at 600×750 pixels (35×45 mm, 300 DPI) on a light grey or cream background. Strictly compliant with GOV.UK rules.',
    summary:
      'Prepare a GOV.UK compliant digital photograph for UK Passport renewals and UKVI Skilled Worker, Student, or Standard Visitor visas—minimum 600×750 px portrait (35×45 mm) on a plain light grey or cream background.',
    popularFor: ['UK Passport Online Renewal', 'UK Standard Visitor Visa', 'UK Student & Graduate Route', 'Skilled Worker Visa (UKVI)'],
    formats: [
      {
        id: 'uk-digital',
        title: 'GOV.UK Digital (600×750 px)',
        widthPx: 600,
        heightPx: 750,
        widthMm: 35,
        heightMm: 45,
        physicalLabel: '35 × 45 mm (1.38 × 1.77 inches)',
        dpi: 300,
        minKb: 50,
        maxKb: 500,
        recommendedKb: 180,
        backgroundHex: '#F3F4F6',
        backgroundLabel: 'Plain Light Grey, Cream, or White',
        eyeLineRatio: 0.40,
        chinLineRatio: 0.76,
        headRatioLabel: '29–34 mm crown to chin (approx. 65%–75%)',
        supportsPrintSheet: true,
      },
      {
        id: 'uk-print-300dpi',
        title: '300 DPI Print Size (413×531 px)',
        widthPx: 413,
        heightPx: 531,
        widthMm: 35,
        heightMm: 45,
        physicalLabel: '35 × 45 mm (Standard Booth Print)',
        dpi: 300,
        minKb: 50,
        maxKb: 400,
        recommendedKb: 140,
        backgroundHex: '#F3F4F6',
        backgroundLabel: 'Plain Light Grey or Cream',
        eyeLineRatio: 0.40,
        chinLineRatio: 0.76,
        headRatioLabel: '29–34 mm crown to chin',
        supportsPrintSheet: true,
      },
    ],
    complianceGuide: {
      heading: 'Official UK Passport & UKVI Digital Photo Compliance Guide',
      paragraphs: [
        'HM Passport Office and UK Visas and Immigration enforce specific digital requirements that differ from US square formats. Your online application photo must be vertically oriented at a minimum resolution of 600 pixels wide by 750 pixels tall, saved as a color JPEG strictly between 50 KB and 10 MB.',
        'For physical prints or VFS/TLScontact biometrics, dimensions must measure 45 mm high by 35 mm wide, with your head from crown (top of head/hair) to chin measuring between 29 mm and 34 mm. Crucially, unlike several portals that prefer stark white, GOV.UK recommends a plain light grey or cream background so pale skin tones and fair hair remain sharply separated from the backdrop.',
        'Ensure your photo was taken within the last month and displays your whole head and upper shoulders clearly. Look directly into the lens with a plain neutral expression, mouth closed, and zero smiling. Hair must not fall across either eye or hide eyebrows.',
        'Eyeglasses must be removed unless required for verified medical reasons, in which case frames cannot obscure your eyes and lenses must show zero reflection or tint. No head coverings are permitted except for religious or medical observance, and digital beautification filters or mirror-flipped selfies are automatically rejected.',
      ],
      checklist: [
        'Minimum 600×750 px vertical portrait JPEG between 50 KB and 10 MB.',
        'Physical equivalent: 35 mm wide × 45 mm high (29–34 mm head height).',
        'Plain light grey or cream background free of patterns and shadows.',
        'Captured within the last 1 month with neutral closed-mouth expression.',
      ],
    },
    specsRows: [
      { label: 'Digital Resolution', value: '600 × 750 px minimum (Portrait)' },
      { label: 'Physical Print Size', value: '35 × 45 mm (1.38 × 1.77 inches)' },
      { label: 'File Size Range', value: '50 KB minimum to 10 MB maximum (JPEG)' },
      { label: 'Head Height (Crown–Chin)', value: '29 mm to 34 mm' },
      { label: 'Background Tone', value: 'Plain light grey or cream (preferred by GOV.UK)' },
      { label: 'Recency & Glasses', value: 'Under 1 month old · No glasses unless medical' },
    ],
    faqs: [
      {
        q: 'Why does GOV.UK prefer a light grey or cream background instead of pure white?',
        a: 'A subtle light grey or cream background provides cleaner contrast around fair hair, pale clothing, and face edges during automated HMPO quality checks.',
      },
      {
        q: 'Why was my UK passport upload rejected for being under 50 KB?',
        a: 'Over-compressed smartphone photos often dip below 50 KB. SizeSnap ensures your 600×750 px JPEG comfortably exceeds 50 KB while staying fast to upload.',
      },
      {
        q: 'Can I upload a selfie taken on my phone for UK passport renewal?',
        a: 'Do not take a close-up selfie at arm’s length—it distorts facial proportions. Have someone stand 1.5 meters back using the rear camera, or upload that photo here for clean cropping.',
      },
      {
        q: 'Does this tool also work for UK Visa appointments at VFS / TLScontact?',
        a: 'Yes. Switch to the 300 DPI Print Size tab or download the 4×6 inch sheet to bring identical 35×45 mm prints alongside your digital copy.',
      },
    ],
  },
  {
    id: 'canada-pr-visa',
    slug: 'canada-pr-visa-photo-resizer',
    countryCode: 'CA',
    countryLabel: 'Canada',
    category: 'americas',
    name: 'Canada PR, Express Entry & Visa Photo Resizer (50×70 mm · IRCC)',
    shortTitle: 'Canada PR & Visa',
    authority: 'Immigration, Refugees and Citizenship Canada (IRCC)',
    officialPortalUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/new-immigrants/pr-card/apply-renew-replace/photo.html',
    officialPortalLabel: 'canada.ca/ircc',
    lastVerified: 'December 2026',
    badge: '50×70 mm · IRCC',
    metaTitle: 'Canada PR & Visa Photo Resizer (50×70 mm, 715×1000 px IRCC) | SizeSnap',
    metaDescription:
      'Resize your digital Canada PR Card, Express Entry, Study Permit, or Visitor Visa photo to exact IRCC dimensions (715×1000 px minimum / 50×70 mm at 300 DPI) on plain white background.',
    summary:
      'Meet official IRCC Permanent Residence (PR Portal / Express Entry), Work Permit, and Visitor Visa specifications: 715×1000 px digital JPEG (under 4 MB) and 50×70 mm physical proportion with 31–36 mm face height.',
    popularFor: ['Canada PR Portal & e-APR', 'Express Entry / PNP', 'Study & Work Permits', 'PR Card Renewal & Citizenship'],
    formats: [
      {
        id: 'ircc-digital',
        title: 'IRCC PR Digital (715×1000 px)',
        widthPx: 715,
        heightPx: 1000,
        widthMm: 50,
        heightMm: 70,
        physicalLabel: '50 × 70 mm (2 × 2.75 inches)',
        dpi: 300,
        minKb: 60,
        maxKb: 500,
        recommendedKb: 220,
        backgroundHex: '#FFFFFF',
        backgroundLabel: 'Pure White, Textured-Free',
        eyeLineRatio: 0.39,
        chinLineRatio: 0.72,
        headRatioLabel: '31–36 mm chin to crown (44%–51% of frame)',
        supportsPrintSheet: true,
      },
      {
        id: 'ircc-print',
        title: 'Studio Print Scale (590×827 px)',
        widthPx: 590,
        heightPx: 827,
        widthMm: 50,
        heightMm: 70,
        physicalLabel: '50 × 70 mm @ 300 DPI',
        dpi: 300,
        minKb: 60,
        maxKb: 400,
        recommendedKb: 185,
        backgroundHex: '#FFFFFF',
        backgroundLabel: 'Pure White',
        eyeLineRatio: 0.39,
        chinLineRatio: 0.72,
        headRatioLabel: '31–36 mm chin to crown',
        supportsPrintSheet: true,
      },
    ],
    complianceGuide: {
      heading: 'Official Canada IRCC PR & Visa Photo Compliance Guide',
      paragraphs: [
        'Canada’s Immigration, Refugees and Citizenship Canada (IRCC) uses noticeably taller dimensions than US or European standards. A Canada PR, Citizenship, or Visitor Visa photograph measures 50 mm wide by 70 mm high (2 × 2 ¾ inches), and online PR Portal uploads require between 715×1000 pixels and 2000×2800 pixels in JPEG format up to 4 MB.',
        'Framing tolerances are strict: your head height measured from chin to the natural top of your head (crown) must sit between 31 mm and 36 mm (roughly 44% to 51% of total photo height). Keep both your face and shoulders squared toward the camera so the full crown and upper torso fit comfortably without cropping hair.',
        'The backdrop must be pure white and completely untextured with crisp contrast against your clothing and hair—never wear a white shirt or blouse that blends into the background. Shadows across the ears, neck, or behind your head are a frequent cause of PR Portal photo return.',
        'Keep your expression neutral with mouth closed and eyes clearly open. Clear prescription glasses are only permitted if there is zero glare and your eyes remain 100% unobstructed; removing glasses before shooting eliminates rejection risk completely. Photos must be taken within the last 12 months for PR applications (6 months for temporary visas).',
      ],
      checklist: [
        'IRCC digital upload: minimum 715×1000 px JPEG under 4 MB.',
        'Physical studio size: 50 × 70 mm (2 × 2.75 inches) with 31–36 mm face height.',
        'Pure white background — avoid wearing white tops or shirts.',
        'Neutral closed-mouth look, centered shoulders, and zero glare.',
      ],
    },
    specsRows: [
      { label: 'Digital Upload Size', value: '715 × 1000 px (min) to 2000 × 2800 px' },
      { label: 'Physical Dimensions', value: '50 × 70 mm (2 × 2.75 inches)' },
      { label: 'Crown-to-Chin Height', value: '31 mm to 36 mm' },
      { label: 'Maximum File Size', value: '4 MB (JPEG / .jpg · Min ~60 KB)' },
      { label: 'Background & Attire', value: 'Plain white background · No white shirts' },
      { label: 'Recency', value: 'Within 12 months (PR) / 6 months (Visa)' },
    ],
    faqs: [
      {
        q: 'Why does the Canada IRCC PR Portal need 715×1000 pixels instead of 420×540?',
        a: 'Recent IRCC PR Portal specifications enforce a minimum resolution of 715×1000 pixels (up to 2000×2800 px) while preserving the 5:7 aspect ratio of a 50×70 mm print.',
      },
      {
        q: 'Can I wear a white collar shirt against the white IRCC background?',
        a: 'No. IRCC explicitly instructs applicants to avoid white or very light tops so shoulders stay clearly distinguishable from the pure white background.',
      },
      {
        q: 'Does a printed Canada PR card photo require studio details on the back?',
        a: 'When submitting physical mail-in prints (rather than online PR Portal digital upload), IRCC requires a commercial photographer’s name, address, and date stamped on the back of one print.',
      },
      {
        q: 'Are glasses allowed in Canada immigration photos?',
        a: 'Eyeglasses are permitted only with zero lens tint and zero reflection, though removing glasses entirely is strongly recommended to prevent portal scrutiny.',
      },
    ],
  },
  {
    id: 'schengen-visa',
    slug: 'schengen-visa-photo-maker',
    countryCode: 'EU',
    countryLabel: 'Schengen / Europe',
    category: 'uk-europe',
    name: 'Schengen Visa Photo Maker (35×45 mm · 413×531 px · 300 DPI)',
    shortTitle: 'Schengen Visa (35×45mm)',
    authority: 'Schengen Consulates, VFS Global & TLScontact (29 EU Countries)',
    officialPortalUrl: 'https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en',
    officialPortalLabel: 'home-affairs.ec.europa.eu',
    lastVerified: 'December 2026',
    badge: '35×45 mm · 300 DPI',
    metaTitle: 'Schengen Visa Photo Maker (35×45 mm, 413×531 px, 300 DPI) | SizeSnap',
    metaDescription:
      'Make an ICAO biometric Schengen visa photo (35×45 mm, 413×531 px at 300 DPI) for France, Germany, Italy, Spain, Netherlands & Switzerland VFS/TLS appointments.',
    summary:
      'Generate ICAO-compliant 35×45 mm biometric Schengen visa photos (413×531 px at 300 DPI JPEG, 70%–80% face coverage) plus a ready-to-print 4×6 inch photo lab sheet for all 29 Schengen states.',
    popularFor: ['France & Germany Visa', 'Italy, Spain & Greece Visa', 'Switzerland & Netherlands', 'VFS Global & TLScontact'],
    formats: [
      {
        id: 'schengen-300dpi',
        title: 'Standard Biometric (413×531 px)',
        widthPx: 413,
        heightPx: 531,
        widthMm: 35,
        heightMm: 45,
        physicalLabel: '35 × 45 mm (1.38 × 1.77 inches)',
        dpi: 300,
        minKb: 20,
        maxKb: 250,
        recommendedKb: 110,
        backgroundHex: '#FFFFFF',
        backgroundLabel: 'Plain Light Grey or White',
        eyeLineRatio: 0.38,
        chinLineRatio: 0.78,
        headRatioLabel: '32–36 mm head height (70%–80% of frame)',
        supportsPrintSheet: true,
      },
      {
        id: 'schengen-hd',
        title: 'VFS High-Res (630×810 px)',
        widthPx: 630,
        heightPx: 810,
        widthMm: 35,
        heightMm: 45,
        physicalLabel: '35 × 45 mm (High-Res Digital)',
        dpi: 450,
        minKb: 30,
        maxKb: 300,
        recommendedKb: 165,
        backgroundHex: '#FFFFFF',
        backgroundLabel: 'Plain Light Grey or White',
        eyeLineRatio: 0.38,
        chinLineRatio: 0.78,
        headRatioLabel: '70%–80% face coverage',
        supportsPrintSheet: true,
      },
    ],
    complianceGuide: {
      heading: 'Official Schengen Biometric Photo Compliance Guide (ICAO Standard)',
      paragraphs: [
        'All 29 Schengen member states—including France, Germany, Italy, Spain, the Netherlands, Austria, and Switzerland—share harmonized ICAO biometric photo rules for short-stay Type C and long-stay Type D visa applications submitted through VFS Global, TLScontact, or BLS.',
        'Every print and digital upload must strictly match a 35 mm × 45 mm portrait aspect ratio (413 × 531 pixels at 300 DPI or 630 × 810 pixels for digital embassy forms). Your face must occupy 70% to 80% of the vertical photo frame, which corresponds to 32 mm to 36 mm from the bottom of the chin to the crown of your head.',
        'Shoot under flat, diffused lighting against a plain white or neutral light grey backdrop. Red-eye flash glare, strong shadows behind either ear, tilted shoulders, or patterned walls lead to VFS counter rejection—often forcing travelers to pay premium booth fees on appointment day.',
        'Keep your mouth firmly closed with a relaxed neutral expression, looking straight into the lens with both eyes open. Remove eyeglasses before shooting so frames never cut across your pupils. Religious head coverings may be worn only if every boundary of your face from chin tip to top forehead remains unobstructed. Photos must be under 6 months old and printed on smooth, non-textured photo paper.',
      ],
      checklist: [
        'Exact 35 × 45 mm portrait dimensions (413×531 px at 300 DPI).',
        'Head from chin to crown covers 70%–80% of height (32–36 mm).',
        'Neutral white or light grey backdrop with even lighting.',
        'Download 4×6 inch sheet (up to 8 photos) for affordable lab printing.',
      ],
    },
    specsRows: [
      { label: 'Physical Dimensions', value: '35 × 45 mm (1.38 × 1.77 inches)' },
      { label: 'Pixel Dimensions', value: '413 × 531 px (300 DPI) or 630 × 810 px' },
      { label: 'Digital File Size', value: '20 KB to 300 KB JPEG (.jpg)' },
      { label: 'Head Height (Chin–Crown)', value: '32 mm to 36 mm (70%–80% of frame)' },
      { label: 'Background Color', value: 'Plain white or light grey, matte uniform' },
      { label: 'Photo Age', value: 'Taken within the last 6 months' },
    ],
    faqs: [
      {
        q: 'How many 35×45 mm Schengen photos fit on a 4×6 print sheet?',
        a: 'Our 300 DPI 4×6 inch studio layout packs up to 8 exact 35×45 mm copies with faint trim lines so you can print them for pennies at any local photo lab.',
      },
      {
        q: 'Is white or light grey better for Schengen visas?',
        a: 'Both white and plain light grey are universally accepted across Schengen consulates. If you have pale skin or white hair, light grey offers slightly better edge contrast.',
      },
      {
        q: 'Can I smile slightly in my VFS Schengen photo?',
        a: 'No. Biometric software rejects smiling photos, parted lips, or raised eyebrows. Keep a calm, closed-mouth neutral expression.',
      },
      {
        q: 'Are matte or glossy prints required at VFS appointments?',
        a: 'Print the exported 4×6 sheet on high-quality glossy or semi-matte photographic paper—never plain office bond paper.',
      },
    ],
  },
  {
    id: 'ielts-sat',
    slug: 'ielts-sat-photo-resizer',
    countryCode: 'INTL',
    countryLabel: 'Global Tests',
    category: 'global-tests',
    name: 'IELTS, SAT & GRE Admission Photo Resizer (600×600 & 413×531 px)',
    shortTitle: 'IELTS, SAT & GRE',
    authority: 'College Board (MySAT) · British Council & IDP IELTS · ETS',
    officialPortalUrl: 'https://satsuite.collegeboard.org/sat/what-to-bring-do/photo-requirements',
    officialPortalLabel: 'collegeboard.org / ielts.org',
    lastVerified: 'December 2026',
    badge: 'SAT · IELTS · GRE',
    metaTitle: 'IELTS, SAT & GRE Admission Photo Resizer (600×600 & 35×45 mm) | SizeSnap',
    metaDescription:
      'Resize your admission ticket photo for Digital SAT (College Board 600×600 px), IELTS Online / IDP, TOEFL, and GRE. Crisp JPEG on plain white background under 200 KB.',
    summary:
      'Prepare test-day identity photos for Digital SAT (College Board MySAT), IELTS (British Council / IDP), TOEFL, and GRE portals—switch seamlessly between square 600×600 px and 35×45 mm formats.',
    popularFor: ['Digital SAT (College Board)', 'IELTS Academic & GT', 'GRE & TOEFL iBT', 'GMAT / ACT Identity'],
    formats: [
      {
        id: 'sat-square',
        title: 'SAT / College Board (600×600 px)',
        widthPx: 600,
        heightPx: 600,
        widthMm: 51,
        heightMm: 51,
        physicalLabel: '2 × 2 inches (Square Portrait)',
        dpi: 300,
        minKb: 25,
        maxKb: 400,
        recommendedKb: 160,
        backgroundHex: '#FFFFFF',
        backgroundLabel: 'Plain Light or White Wall',
        eyeLineRatio: 0.40,
        chinLineRatio: 0.72,
        headRatioLabel: 'Head & shoulders centered (~55%–68%)',
        supportsPrintSheet: true,
      },
      {
        id: 'ielts-35x45',
        title: 'IELTS Portal (413×531 px)',
        widthPx: 413,
        heightPx: 531,
        widthMm: 35,
        heightMm: 45,
        physicalLabel: '35 × 45 mm (Portrait JPEG)',
        dpi: 300,
        minKb: 20,
        maxKb: 200,
        recommendedKb: 95,
        backgroundHex: '#FFFFFF',
        backgroundLabel: 'Plain White or Off-White',
        eyeLineRatio: 0.39,
        chinLineRatio: 0.76,
        headRatioLabel: 'Standard passport head-and-shoulders framing',
        supportsPrintSheet: true,
      },
    ],
    complianceGuide: {
      heading: 'Official SAT, IELTS & Standardized Exam Photo Compliance Guide',
      paragraphs: [
        'Major international testing boards use your uploaded digital portrait directly on your Admission Ticket and Test Day proctor check-in screen. If your image appears dark, heavily cropped, filtered, or over-compressed, test-center proctors can deny entry on exam morning.',
        'For the Digital SAT (College Board MySAT), upload a well-lit head-and-shoulders color photo sized cleanly at 600×600 pixels in standard JPEG format (well below the 5 MB ceiling). For IELTS Online, IDP, and British Council portals, a vertical 35×45 mm passport aspect (413×531 pixels under 200 KB) provides ideal clarity across desktop and mobile test portals.',
        'You must be the only person visible in the photograph, facing straight toward the camera with both eyes fully open against a plain white or light-colored wall. Remove sunglasses, tinted glasses, baseball caps, and hoodies; everyday clear prescription glasses are allowed for SAT only if there is zero lens glare, whereas IELTS strictly advises removing all glasses.',
        'Do not upload heavily edited social-media portraits, black-and-white filters, mirror selfies, or photos older than six months. Proctors compare the printed admission ticket face-to-face against your valid passport on exam day.',
      ],
      checklist: [
        'Square 600×600 px for MySAT / College Board; 413×531 px (35×45 mm) for IELTS.',
        'Head and upper shoulders centered against a clean light background.',
        'No Snapchat/Instagram filters, hats, hoodies, or tinted lenses.',
        'Clean JPEG output guaranteed under 200–400 KB for instant upload.',
      ],
    },
    specsRows: [
      { label: 'SAT Recommended Size', value: '600 × 600 px JPEG (Max 5 MB)' },
      { label: 'IELTS Recommended Size', value: '413 × 531 px (35 × 45 mm · 20–200 KB)' },
      { label: 'Background', value: 'Plain light or white wall, shadow-free' },
      { label: 'Framing', value: 'Head & shoulders facing forward, no tilted head' },
      { label: 'Glasses & Hats', value: 'No sunglasses/hats (remove glasses for IELTS)' },
    ],
    faqs: [
      {
        q: 'What happens if my College Board SAT photo is rejected?',
        a: 'If your MySAT photo fails proctor or automated review (blurry face, other people in background, or sunglasses), you can be turned away on test day without score credit.',
      },
      {
        q: 'Should I wear glasses in my IELTS test photo?',
        a: 'IELTS test centers strongly recommend removing eyeglasses completely so no flash reflection obscures your eyes during check-in verification.',
      },
      {
        q: 'Can I switch between SAT and IELTS dimensions on this page?',
        a: 'Yes. Select either the SAT / College Board (600×600 px) or IELTS Portal (413×531 px) tab at the top of the editor before downloading.',
      },
      {
        q: 'Do you add any watermarks to test admission photos?',
        a: 'Never. Your exported JPEG and 4×6 print sheet are completely free of watermarks and processed locally.',
      },
    ],
  },
  {
    id: 'us-passport-renewal',
    slug: 'us-passport-2x2-photo-maker',
    countryCode: 'US',
    countryLabel: 'United States',
    category: 'us',
    name: 'US Passport Renewal Photo Maker (DS-11 / DS-82 · 2×2 Inches)',
    shortTitle: 'US Passport (2×2 in)',
    authority: 'U.S. Department of State — Travel.State.Gov (Online & Mail Renewal)',
    officialPortalUrl: 'https://travel.state.gov/content/travel/en/passports/how-apply/photos.html',
    officialPortalLabel: 'travel.state.gov/passports',
    lastVerified: 'December 2026',
    badge: 'DS-11 / DS-82 · 2×2 in',
    metaTitle: 'US Passport Photo Maker (2×2 Inches, 600×600 px, 4×6 Sheet) | SizeSnap',
    metaDescription:
      'Make a compliant US Passport renewal photo (2×2 inches, 600×600 px at 300 DPI) for Online Renewal, DS-82, or DS-11. Remove background to white & export a 4×6 print sheet free.',
    summary:
      'Generate exact 2×2 inch (51×51 mm · 600×600 px at 300 DPI) US Passport photographs for Online Passport Renewal or print a 6-photo 4×6 inch sheet for mail-in Form DS-11 and DS-82 applications.',
    popularFor: ['Online US Passport Renewal', 'Form DS-82 Mail Renewal', 'Form DS-11 First-Time Passport', 'Child US Passport Photo'],
    formats: [
      {
        id: 'us-pp-600',
        title: 'US Passport 2×2 in (600×600 px)',
        widthPx: 600,
        heightPx: 600,
        widthMm: 51,
        heightMm: 51,
        physicalLabel: '2 × 2 inches (51 × 51 mm @ 300 DPI)',
        dpi: 300,
        minKb: 54,
        maxKb: 500,
        recommendedKb: 190,
        backgroundHex: '#FFFFFF',
        backgroundLabel: 'Pure White or Off-White',
        eyeLineRatio: 0.39,
        chinLineRatio: 0.72,
        headRatioLabel: '1 to 1 3/8 inches (25–35 mm · 50%–69%)',
        supportsPrintSheet: true,
      },
    ],
    complianceGuide: {
      heading: 'Official US Passport Photo Guidelines (Online & Print Renewal)',
      paragraphs: [
        'Whether renewing your U.S. passport online or mailing Form DS-82/DS-11, your photograph must strictly measure 2 × 2 inches (51 × 51 mm) in print or at least 600 × 600 pixels in digital JPEG upload (minimum 54 KB for online passport renewal systems).',
        'Head measurement is the #1 cause of National Passport Information Center photo delays: measured from the bottom of your chin to the top of your head (crown), height must sit precisely between 1 inch and 1 3/8 inches (25 mm to 35 mm)—representing 50% to 69% of the square frame.',
        'Stand about four feet from a solid white backdrop with balanced natural window lighting in front of your face so zero shadows appear behind your ears. Look straight ahead with a neutral closed-mouth expression (no big smiles or squinting).',
        'Eyeglasses are prohibited in all U.S. passport photographs unless accompanied by a signed doctor’s letter. Never use digital slimming or acne-smoothing filters, and if printing at a drugstore photo kiosk (CVS, Walgreens, Walmart), use our Download 4×6 Print Sheet option so kiosk printers do not auto-crop your square dimensions.',
      ],
      checklist: [
        'Exact 2 × 2 inches (600×600 px at 300 DPI · over 54 KB JPEG).',
        'Head size strictly 1 to 1 3/8 inches (50%–69% of image height).',
        'Pure white background with zero eyeglasses or head shadows.',
        '4×6 inch sheet includes 6 properly scaled 2×2 photos for lab printing.',
      ],
    },
    specsRows: [
      { label: 'Print Dimensions', value: '2 × 2 inches (51 × 51 mm)' },
      { label: 'Digital Resolution', value: '600 × 600 px minimum at 300 DPI' },
      { label: 'File Size', value: 'Over 54 KB (Recommended 150–250 KB JPEG)' },
      { label: 'Head Height', value: '1 to 1 3/8 inches (25–35 mm)' },
      { label: 'Eyeglasses', value: 'Not permitted without medical statement' },
    ],
    faqs: [
      {
        q: 'What is the minimum file size for US Online Passport Renewal?',
        a: 'Travel.State.Gov requires digital passport uploads to be JPEG files at least 54 KB (up to 10 MB) and at least 600×600 pixels square.',
      },
      {
        q: 'How can I print 2×2 US passport photos cheaply at CVS or Walgreens?',
        a: 'Export the free 4×6 Print Sheet here (which arranges six exact 2×2 inch photos on a 1800×1200 px 300 DPI sheet), order a single standard 4×6 photo print, and trim along the faint lines.',
      },
      {
        q: 'Are white clothes acceptable on a white passport background?',
        a: 'Wear colored or darker everyday clothing instead of white shirts so your shoulders remain clearly visible against the white background.',
      },
      {
        q: 'Is my passport photo stored on SizeSnap servers?',
        a: 'No. Image cropping, background cleanup, and 4×6 print layout rendering execute 100% locally inside your browser.',
      },
    ],
  },
  {
    id: 'australia-visa-passport',
    slug: 'australia-visa-passport-photo-maker',
    countryCode: 'AU',
    countryLabel: 'Australia',
    category: 'asia-pacific',
    name: 'Australia Visa & Passport Photo Maker (35×45 mm · ImmiAccount)',
    shortTitle: 'Australia Visa & Passport',
    authority: 'Australian Passport Office & Dept. of Home Affairs (ImmiAccount)',
    officialPortalUrl: 'https://www.passports.gov.au/getting-passport-how-it-works/photo-guidelines',
    officialPortalLabel: 'passports.gov.au',
    lastVerified: 'December 2026',
    badge: '35×45 mm · AU',
    metaTitle: 'Australia Visa & Passport Photo Maker (35×45 mm, 413×531 px) | SizeSnap',
    metaDescription:
      'Create compliant Australian Passport & ImmiAccount Visa photos (35×45 mm, 413×531 px at 300 DPI JPEG, light grey or white background, no glasses).',
    summary:
      'Prepare official Australian Passport and Department of Home Affairs (ImmiAccount Subclass 500, 600, 482, 189/190) digital photos at exact 35×45 mm (413×531 px · 300 DPI) dimensions.',
    popularFor: ['Australian Passport Photo', 'Student Visa (Subclass 500)', 'Visitor Visa (Subclass 600)', 'Skilled Migration (189 / 190)'],
    formats: [
      {
        id: 'au-35x45',
        title: 'Australia Standard (413×531 px)',
        widthPx: 413,
        heightPx: 531,
        widthMm: 35,
        heightMm: 45,
        physicalLabel: '35 × 45 mm (1.38 × 1.77 inches)',
        dpi: 300,
        minKb: 25,
        maxKb: 350,
        recommendedKb: 130,
        backgroundHex: '#FFFFFF',
        backgroundLabel: 'Plain Light Grey or White',
        eyeLineRatio: 0.39,
        chinLineRatio: 0.77,
        headRatioLabel: '32–36 mm chin to crown',
        supportsPrintSheet: true,
      },
    ],
    complianceGuide: {
      heading: 'Official Australian Passport & ImmiAccount Photo Rules',
      paragraphs: [
        'Both the Australian Passport Office and the Department of Home Affairs ImmiAccount portal require photographs measuring 35 mm wide by 45 mm high (413×531 pixels minimum at 300 DPI), with head height from chin to crown falling strictly between 32 mm and 36 mm.',
        'Your photograph must be fewer than six months old and taken straight-on with your head centered, eyes open, mouth closed, and neutral facial expression. Hair must stay tucked away from eyebrows and eyes so biometric landmarks remain completely clear.',
        'Since 2018, Australia prohibits eyeglasses in all passport photographs unless supported by a rare medical exemption certificate. Remove glasses entirely, ensure no earrings reflect camera flash, and choose a clean white or subtle light grey background free of texture or shadows.',
        'Never apply smartphone beauty filters, red-eye editors, or digital background blurs. Export as an unaltered JPEG under 350 KB for fast ImmiAccount uploads or download the 4×6 studio sheet for high-gloss printing.',
      ],
      checklist: [
        'Exact 35 × 45 mm dimensions (413×531 px @ 300 DPI JPEG).',
        '32–36 mm crown-to-chin head height using live oval guide.',
        'Plain white or light grey backdrop with neutral expression.',
        'Zero eyeglasses allowed for Australian Passport submissions.',
      ],
    },
    specsRows: [
      { label: 'Physical Dimensions', value: '35 × 45 mm (Width × Height)' },
      { label: 'Pixel Dimensions', value: '413 × 531 px minimum at 300 DPI' },
      { label: 'Crown-to-Chin Height', value: '32 mm to 36 mm' },
      { label: 'Recommended File Size', value: '25 KB to 350 KB JPEG (.jpg)' },
      { label: 'Eyeglasses & Lighting', value: 'No glasses allowed · Balanced lighting, no shadows' },
    ],
    faqs: [
      {
        q: 'Can I wear glasses in an Australian passport photo?',
        a: 'No. The Australian Passport Office strictly prohibits glasses in all new passport photos unless a medical condition prevents removal.',
      },
      {
        q: 'What head size is required for Australia 35×45 mm photos?',
        a: 'Your head from the bottom of your chin to the top of your head must measure between 32 mm and 36 mm—align your face neatly inside the green eye-line and oval guide.',
      },
      {
        q: 'Does this file work for Home Affairs ImmiAccount online uploads?',
        a: 'Yes. The exported 300 DPI JPEG is crisp, properly scaled, and well under ImmiAccount’s file size ceiling.',
      },
      {
        q: 'Can I print multiple copies on a single photo sheet?',
        a: 'Yes. Click Download 4×6 Print Sheet to arrange up to eight exact 35×45 mm copies for lab printing.',
      },
    ],
  },
];

export function getVisaBySlug(slug: string): VisaPreset | undefined {
  return VISA_PRESETS.find((v) => v.slug === slug);
}
