export interface GuideSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  hindiTitle: string;
  badge: string;
  category: 'Exam Photo & Sign' | 'Exact KB Compression' | 'PDF Optimization' | 'ID Card & Portal';
  readTime: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  primaryToolHref: string;
  primaryToolLabel: string;
  secondaryTools: { label: string; href: string }[];
  specTable: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  sections: GuideSection[];
  howToSteps: string[];
  faqs: { q: string; a: string }[];
}

export const GUIDES_LIST: GuideArticle[] = [
  {
    slug: 'photo-ka-size-20kb-kaise-kare-mobile-se',
    title: 'How to Reduce Photo Size to 20KB–50KB on Mobile (Hindi & English Guide)',
    hindiTitle: 'Mobile Se Photo Ka Size 20KB Se 50KB Kaise Kare (Bina Quality Kharab Kiye)',
    badge: 'Most Searched Guide',
    category: 'Exact KB Compression',
    readTime: '4 min read',
    metaTitle: 'Photo Ka Size 20KB Kaise Kare Mobile Se (20KB - 50KB Guide) | SizeSnap',
    metaDescription:
      'Step-by-step Hindi and English guide on how to reduce photo size from MB to exact 20KB, 30KB, or 50KB on mobile without losing quality for SSC, UPSC, Police, and Bank forms.',
    summary:
      'Mobile camera se khichi gayi photo 3MB se 6MB ki hoti hai, jabki SSC, UPSC, UP Police aur Bank forms me 20KB se 50KB JPG maanga jata hai. Sikhein kaise 10 second me exact KB photo banayein.',
    primaryToolHref: '/tools/compress-image-to-20kb',
    primaryToolLabel: 'Open 20KB Photo Compressor',
    secondaryTools: [
      { label: 'Compress Between 20KB to 50KB', href: '/tools/compress-image-between-20kb-to-50kb' },
      { label: '30KB Photo Resizer', href: '/tools/compress-image-to-30kb' },
      { label: '50KB Photo Resizer', href: '/tools/compress-image-to-50kb' },
      { label: 'SSC Photo & Sign Resizer', href: '/exams/ssc-photo-signature-resizer' },
    ],
    specTable: {
      caption: 'Popular Indian Portals Supporting 20KB–50KB Photo Size',
      headers: ['Portal / Exam Board', 'Required KB Range', 'Pixel / CM Dimensions', 'Background Color'],
      rows: [
        ['SSC (CGL, CHSL, GD, MTS)', '20 KB – 50 KB', '3.5 × 4.5 cm (350 × 450 px)', 'Plain White'],
        ['UP Police & Delhi Police', '20 KB – 50 KB', '3.5 × 4.5 cm (350 × 450 px)', 'White / Light Grey'],
        ['IBPS & SBI Bank PO/Clerk', '20 KB – 50 KB', '200 × 230 pixels', 'White Background'],
        ['India Post GDS Bharti', '20 KB – 50 KB', '200 × 230 pixels (200 DPI)', 'Plain White'],
        ['Bihar BPSC & BSSC OTR', '20 KB – 50 KB', '3.5 × 4.5 cm (250 × 250+ px)', 'Plain White'],
      ],
    },
    sections: [
      {
        heading: '1. Mobile Photo 20KB–50KB Karte Waqt Blur Kyu Ho Jati Hai?',
        body: 'Jab aap kisi sadharan app me 4MB ki photo ko seedha 20KB par compress karte hain, toh wo app image ke pixels ko tod deta hai. SizeSnap pahle aapki photo ko passport dimension (350×450 px) par set karta hai aur fir binary-search JPEG encoding se exact 20KB–50KB ke beech lock karta hai—jisse chehra ekdum HD aur sharp rehta hai.',
        bullets: [
          'Hamesha din ki roshni (daylight) ya tube light ke samne seedhe khade hokar photo lein.',
          'Selfie camera ki jagah back camera ka use karein taaki chehra distort na ho.',
          'Photo me dono kaan (both ears) saaf dikhne chahiye aur chashma/cap nahi hona chahiye.',
        ],
      },
      {
        heading: '2. Agar Photo 20KB Se Kam (e.g., 12KB) Ho Jaye Toh Kya Karein?',
        body: 'Kai baar WhatsApp par bheji gayi photo pehle se 10KB–14KB ki hoti hai, jise SSC ya Rajasthan SSO portal "File size must be at least 20KB" kehkar reject kar deta hai. SizeSnap ka Smart Byte Padding feature choti photo ko bhi bina quality chede exact 25KB–35KB par badha deta hai.',
      },
    ],
    howToSteps: [
      'Upar diye gaye "Open 20KB Photo Compressor" ya SSC Resizer button par click karein.',
      'Apne mobile gallery se photo select karein (JPG, PNG, ya HEIC).',
      'Target KB slider ko 20KB (ya exam form ke liye 35KB) par rakhein.',
      'Live preview me output KB aur pixel check karein aur "Download" button dabayein.',
    ],
    faqs: [
      {
        q: 'Mobile se photo ka size 20KB kaise kare bina app download kiye?',
        a: 'SizeSnap.in par jaakar Compress Image to 20KB tool open karein, apni photo upload karein aur 1 click me exact 20KB JPG file apne phone me save karein.',
      },
      {
        q: '20KB se 50KB ke beech photo rakhne ke liye best target size kya hai?',
        a: 'Agar form me 20KB–50KB maanga gaya hai, toh 35KB sabse safe sweet-spot hota hai kyunki isme quality bhi full HD rehti hai aur portal kabhi size error nahi deta.',
      },
    ],
  },
  {
    slug: 'ssc-upsc-photo-par-naam-aur-date-kaise-likhe',
    title: 'How to Add Name & Date on Passport Photo (DOP) for UPSC, SSC, NEET & MPESB',
    hindiTitle: 'Photo Par Naam Aur Date (DOP) Kaise Likhe — Official Sarkari Form Format',
    badge: 'DOP Stamp Guide',
    category: 'Exam Photo & Sign',
    readTime: '5 min read',
    metaTitle: 'Photo Par Naam Aur Date Kaise Likhe Online (UPSC, SSC, NEET, MPESB) | SizeSnap',
    metaDescription:
      'Free online guide to add Candidate Name and Date of Photograph (DOP) on passport photos for UPSC OTR, NEET UG, MPESB Vyapam, and SSC exams in 1 click.',
    summary:
      'UPSC Civil Services/NDA, NEET UG aur MPESB (Vyapam) forms me passport photo ke niche safed patti par Candidate ka Naam aur Date of Photo (DOP) likhna anivarya hai. Sikhein sahi font aur ratio me DOP kaise lagayein.',
    primaryToolHref: '/tools/add-name-and-date-on-photo',
    primaryToolLabel: 'Add Name & Date on Photo Now',
    secondaryTools: [
      { label: 'UPSC OTR Photo Resizer', href: '/exams/upsc-photo-signature-resizer' },
      { label: 'NEET & JEE Postcard Photo Maker', href: '/exams/neet-jee-photo-signature-resizer' },
      { label: 'MPESB (Vyapam) Photo Resizer', href: '/exams/mpesb-mp-police-photo-signature-resizer' },
      { label: 'White Background Passport Photo', href: '/tools/white-background-passport-photo' },
    ],
    specTable: {
      caption: 'Exams Requiring Name & Date of Photo (DOP) Stamp in 2026',
      headers: ['Examination Board', 'DOP Requirement', 'Maximum Age of Photo', 'Required File Size'],
      rows: [
        ['UPSC (CSE, NDA, CDS, OTR)', 'Mandatory Name & Date at bottom', 'Within 10 days of form start', '20 KB – 300 KB (350×350+ px)'],
        ['NTA NEET UG & JEE Main', 'Mandatory Name & Date on Photo', 'Within 3 months (80% face)', '10 KB – 200 KB (Passport & 4×6)'],
        ['MPESB (MP Police, TET, Patwari)', 'Mandatory Name & Date on Template', 'Within 3 months', '20 KB – 100 KB'],
        ['SSC (CGL, CHSL, GD, MTS)', 'Optional (Live capture preferred)', 'Within 3 months', '20 KB – 50 KB'],
      ],
    },
    sections: [
      {
        heading: '1. Photo Par Naam Aur Date Likhne Ka Sahi Sarkari Rule Kya Hai?',
        body: 'Aksar students photo editing app se photo ke kapdo ke upar lal ya peele rang se naam likh dete hain, jisse AI face detector photo reject kar deta hai. Official rule ke mutabik:',
        bullets: [
          'Photo ke niche 18%–20% hisse me ek saaf White Strip (सफेद पट्टी) honi chahiye.',
          'Us safed patti par KALE AKSHARO (Bold Black Capital Letters) me Candidate ka Poora Naam aur niche DOP (Date of Photograph) likha hona chahiye.',
          'Naam aur Date wali patti chehre (chin) ko dhakni nahi chahiye.',
        ],
      },
      {
        heading: '2. UPSC 10-Day Photo Date Rule Kya Hai?',
        body: 'UPSC OTR ke niyam ke anusar photo par likhi gayi tarikh online application shuru hone ki tarikh se 10 din se zyada purani nahi honi chahiye. SizeSnap DOP Tool me aaj ki tarikh (DD-MM-YYYY) pehle se bhari hoti hai jise aap 1 click me apply kar sakte hain.',
      },
    ],
    howToSteps: [
      '"Add Name & Date on Photo Now" tool open karein aur apni passport photo select karein.',
      'Candidate Full Name box me apna poora naam (jaise 10th marksheet me hai) type karein.',
      'Date of Photo (DOP) box me photo khichne ki latest date (DD-MM-YYYY) chunein.',
      'Target KB (UPSC ke liye 80KB, SSC/MPESB ke liye 35KB) set karke JPG photo download karein.',
    ],
    faqs: [
      {
        q: 'Kya photo par DD-MM-YYYY format me date likhni chahiye?',
        a: 'Haan, DD-MM-YYYY ya DD.MM.YYYY (jaise 14-05-2026) sabse standard aur valid format hai jo UPSC, NTA aur State PSC portals par turant accept hota hai.',
      },
      {
        q: 'Kya Naam aur Date lagane ke baad file size 50KB ke andar rahega?',
        a: 'Bilkul! SizeSnap Naam aur Date ki patti jodne ke baad photo ko exact aapke chune hue KB target (jaise 35KB) me compress karta hai.',
      },
    ],
  },
  {
    slug: 'signature-size-10kb-to-20kb-kaise-banaye',
    title: 'Signature Resizer 10KB to 20KB (140×60 px) — Mobile Scan & No-Blur Guide',
    hindiTitle: 'Signature Ka Size 10KB Se 20KB Kaise Banaye (140×60 Pixel Without Blur)',
    badge: 'Signature Special',
    category: 'Exam Photo & Sign',
    readTime: '4 min read',
    metaTitle: 'Signature Size 10KB to 20KB Kaise Banaye (140x60 px Resizer Guide) | SizeSnap',
    metaDescription:
      'Learn how to resize signature between 10KB and 20KB (140x60 px or 4x2 cm) from a mobile photo without blur or grey shadows for SSC, IBPS, SBI, and India Post GDS.',
    summary:
      'Sarkari form bharte waqt sabse mushkil kaam Signature ko 10KB se 20KB (140×60 px) ke beech rakhna hota hai—kyunki kabhi size 8KB reh jata hai toh kabhi sign dhundhla (blur) ho jata hai. Yahan dekhein 100% pakka tarika.',
    primaryToolHref: '/tools/compress-image-between-10kb-to-20kb',
    primaryToolLabel: 'Open 10KB–20KB Signature Resizer',
    secondaryTools: [
      { label: '14KB Exact Photo & Signature', href: '/tools/14kb-photo-size' },
      { label: '15KB Signature Compressor', href: '/tools/compress-image-to-15kb' },
      { label: 'Remove Shadow from Signature', href: '/tools/remove-shadow-from-document' },
      { label: 'IBPS / SBI 4-in-1 Resizer', href: '/exams/ibps-bank-photo-signature-resizer' },
    ],
    specTable: {
      caption: 'Official Signature Dimension & Ink Rules Across Major Exams',
      headers: ['Exam Board', 'Signature KB Limit', 'Dimensions (Px / CM)', 'Allowed Pen Ink'],
      rows: [
        ['SSC (CGL, CHSL, GD, MTS)', '10 KB – 20 KB', '4.0 × 2.0 cm (280 × 120 px)', 'Black or Dark Blue Pen'],
        ['IBPS & SBI PO / Clerk', '10 KB – 20 KB', '140 × 60 pixels', 'Strictly BLACK Ink Only'],
        ['India Post GDS', '10 KB – 20 KB', '140 × 60 pixels (200 DPI)', 'Black or Blue Pen'],
        ['Bihar BPSC OTR / TRE', '10 KB – 15 KB', '220 × 100 pixels (Hindi & Eng)', 'Black or Dark Blue Pen'],
        ['Railway RRB (NTPC / ALP)', '30 KB – 70 KB', '5.0 × 2.0 cm (280 × 120 px)', 'Black or Blue Pen'],
      ],
    },
    sections: [
      {
        heading: '1. Mobile Se Signature Ki Photo Lete Waqt Ye 3 Galtiyan Na Karein',
        body: '90% candidates ke signature form me isliye reject hote hain kyunki wo line dar (ruled) copy par sign karke andhere me photo khich lete hain:',
        bullets: [
          'Hamesha bina line wale safed A4 paper (unruled white paper) par sign karein.',
          'Flash बंद rakhein aur khidki ya roshni ke paas upar se photo lein taaki mobile ki parchhai (shadow) paper par na pade.',
          'ALL CAPITAL LETTERS (jaise RAMESH) me kabhi sign na karein—hamesha running handwriting me sign karein.',
        ],
      },
      {
        heading: '2. 10KB–20KB Ke Beech Exact 15KB Signature Kaise Lock Karein?',
        body: 'Jab aap 140×60 pixel par signature resize karte hain, toh aksar file size sirf 4KB ya 6KB banta hai jise portal "Minimum 10KB required" kehkar rok deta hai. SizeSnap ka 10KB–20KB Signature Resizer file ko exact 14KB–16KB ke golden midpoint par lock karta hai.',
      },
    ],
    howToSteps: [
      'Safed paper par Black pen se sign karein aur mobile se saaf photo lekar crop kar lein.',
      'Agar paper grey dikh raha hai, toh pehle "Remove Shadow from Document" tool se paper ko safed karein.',
      '"Open 10KB–20KB Signature Resizer" par click karke apna signature upload karein.',
      '15KB target select karke crisp JPG signature download karein.',
    ],
    faqs: [
      {
        q: 'IBPS aur UP Police me kis color ke pen se signature karna chahiye?',
        a: 'IBPS, SBI aur UP Police ke official notification me saaf likha hai ki signature SIRF BLACK INK (काले पेन) se hona chahiye. Isliye hamesha black ballpoint ya gel pen hi use karein.',
      },
      {
        q: 'Mera signature 140×60 pixel karne par 5KB ka ho raha hai, use 15KB kaise karein?',
        a: 'SizeSnap ke 15KB Compressor ya Exam Signature tab me upload karein—humara tool lossless byte-padding se 140×60 px image ko exact 15KB bana deta hai.',
      },
    ],
  },
  {
    slug: 'pdf-size-100kb-140kb-200kb-kaise-kam-kare',
    title: 'How to Compress PDF Under 100KB, 140KB & 200KB for Marksheet & Aadhaar Upload',
    hindiTitle: 'PDF Ka Size 100KB, 140KB Ya 200KB Se Kam Kaise Kare (Marksheet & Certificate Guide)',
    badge: 'PDF Portal Guide',
    category: 'PDF Optimization',
    readTime: '4 min read',
    metaTitle: 'PDF Size 100KB, 140KB, 200KB Se Kam Kaise Kare Online Free | SizeSnap',
    metaDescription:
      'Step-by-step guide to compress 10th/12th marksheet, caste certificate, and Aadhaar PDF under 100KB, 140KB, 150KB, or 200KB without blurring text.',
    summary:
      'Scholarship (NSP/UP Scholarship), SSC, BPSC, aur PAN Card portals par 10th/12th Marksheet, Caste Certificate aur Aadhaar PDF ko 100KB, 140KB ya 200KB ke andar upload karna padta hai.',
    primaryToolHref: '/tools/compress-pdf-140kb',
    primaryToolLabel: 'Compress PDF to 140KB / 100KB',
    secondaryTools: [
      { label: 'Compress PDF to 100KB', href: '/tools/compress-pdf-100kb' },
      { label: 'Compress PDF to 200KB', href: '/tools/compress-pdf-200kb' },
      { label: 'JPG to PDF Under 150KB', href: '/tools/jpg-to-pdf-under-150kb' },
      { label: 'Merge Multiple PDFs', href: '/tools/merge-pdf' },
    ],
    specTable: {
      caption: 'Document PDF Size Limits for Indian Portals (2026)',
      headers: ['Document / Portal Name', 'Allowed PDF Size', 'Recommended Tool', 'Resolution / DPI'],
      rows: [
        ['National & State Scholarship (Income/Caste)', 'Under 100 KB or 140 KB', 'Compress PDF to 100KB / 140KB', '150 DPI Clear Text'],
        ['BPSC / UPPSC / State PSC Marksheet PDF', 'Under 200 KB or 300 KB', 'Compress PDF to 200KB', '200 DPI Grayscale/Color'],
        ['PAN Card (NSDL / UTIITSL) Aadhaar Proof', 'Under 300 KB', 'Compress PDF to 200KB', '200 DPI PDF'],
        ['JPG Marksheet Photo to PDF Conversion', 'Under 100 KB / 150 KB', 'JPG to PDF Under 150KB', 'A4 Auto-Fit'],
      ],
    },
    sections: [
      {
        heading: '1. Scanned Marksheet PDF Ka Size Itna Bada (2MB–5MB) Kyu Hota Hai?',
        body: 'Jab aap CamScanner ya printer se marksheet scan karte hain, toh wo high-resolution image ko bina optimize kiye PDF container me daal deta hai. SizeSnap PDF Compressor har page ko smart DPI scaling se re-encode karta hai taaki roll number aur marks ekdum padhne layak (readable) rahein aur size 100KB–140KB ke andar aa jaye.',
      },
      {
        heading: '2. Photo (JPG) Se Seedha 100KB–150KB PDF Kaise Banaye?',
        body: 'Agar aapke paas marksheet ya Aadhaar card ki mobile photo (JPG) hai, toh pehle PDF banane aur fir compress karne ki zaroorat nahi hai! Humara "JPG to PDF Under 150KB" ya "JPG to PDF Under 100KB" tool ek hi step me photo ko exact KB ke PDF me badal deta hai.',
      },
    ],
    howToSteps: [
      '"Compress PDF to 140KB / 100KB" tool open karein aur apni PDF file select karein.',
      'Target KB box me apni limit (100KB, 140KB, ya 200KB) check karein.',
      '"Compress PDF" par click karein—browser ke andar hi kuch seconds me file compress ho jayegi.',
      'Output size verify karke apni optimized PDF download karein.',
    ],
    faqs: [
      {
        q: 'Kya meri Aadhaar ya Marksheet PDF kisi server par upload hoti hai?',
        a: 'Bilkul nahi! SizeSnap 100% client-side browser technology use karta hai. Aapke personal documents aapke phone ya laptop ke bahar kahin nahi jate.',
      },
      {
        q: '2-page ke Aadhaar ya Certificate ko ek PDF me jodkar 200KB kaise karein?',
        a: 'Pehle Merge PDF tool se dono pages jodein, ya JPG to PDF Under 200KB tool me dono photos select karke 1 single PDF download kar lein.',
      },
    ],
  },
  {
    slug: 'pan-card-photo-signature-size-nsdl-utiitsl-guide',
    title: 'PAN Card Photo (213×213 px, 300 DPI) & Signature Size Guide for NSDL & UTIITSL',
    hindiTitle: 'PAN Card Photo (213×213 Pixel, 300 DPI) Aur Signature Kaise Resize Kare',
    badge: 'PAN Portal Guide',
    category: 'ID Card & Portal',
    readTime: '4 min read',
    metaTitle: 'PAN Card Photo (213x213 px, 300 DPI) & Signature Size Guide (NSDL & UTI) | SizeSnap',
    metaDescription:
      'Complete specification guide and 1-click resizer for UTIITSL (213x213 px, <30KB, 300 DPI) and NSDL Protean (3.5x2.5 cm, <50KB) PAN card applications.',
    summary:
      'UTIITSL aur NSDL (Protean) PAN card portal par normal passport size photo upload nahi hoti—wahan 213×213 pixel (300 DPI, <30KB) photo aur <60KB signature chahiye hota hai.',
    primaryToolHref: '/exams/pan-card-nsdl-uti-photo-signature-resizer',
    primaryToolLabel: 'Open PAN Card 213×213 Resizer',
    secondaryTools: [
      { label: 'Dedicated PAN Card Resizer Tool', href: '/tools/pan-card-photo-resizer' },
      { label: '200 / 300 DPI Converter', href: '/tools/200-dpi-converter' },
      { label: 'Compress Supporting PDF <200KB', href: '/tools/compress-pdf-200kb' },
    ],
    specTable: {
      caption: 'UTIITSL vs NSDL (Protean) Official PAN Card Upload Specifications',
      headers: ['Document Type', 'UTIITSL Portal Specs', 'NSDL (Protean) Portal Specs', 'SizeSnap Preset Output'],
      rows: [
        ['Applicant Photograph', '213 × 213 px | 300 DPI | < 30 KB', '3.5 × 2.5 cm | 200 DPI | < 50 KB', '213 × 213 px | ~22 KB JPEG'],
        ['Applicant Signature', '600 DPI Black Ink | < 60 KB', '2.0 × 4.5 cm | 200 DPI | < 50 KB', '400 × 200 px | ~28 KB JPEG'],
        ['Supporting Document (Aadhaar)', 'PDF format | 200 DPI | < 300 KB', 'PDF format | < 300 KB', 'PDF strictly < 200 KB'],
      ],
    },
    sections: [
      {
        heading: '1. UTIITSL PAN Portal Par Photo Upload Error Kyu Aata Hai?',
        body: 'UTIITSL ka scanner check karta hai ki photo exact square (213 × 213 pixels) hai ya nahi aur uska size 30KB se kam hai ya nahi. Normal 3.5×4.5 cm photo dalne par turant dimension mismatch error aata hai.',
      },
      {
        heading: '2. NSDL Aur UTI Dono Ke Liye 1-Click Solution',
        body: 'SizeSnap ke PAN Card Resizer me aapko pixel ya DPI calculate karne ki zaroorat nahi hai. Bas photo upload karein aur 213×213 px (<30KB) ya NSDL mode select karke file download karein.',
      },
    ],
    howToSteps: [
      '"Open PAN Card 213×213 Resizer" button par click karein.',
      'Applicant ki photo upload karein—tool apne aap 213×213 px aur ~22KB set kar dega.',
      '"PAN Signature" tab par switch karke safed paper par kiya gaya black-ink signature upload karein.',
      'Dono files download karke NSDL ya UTIITSL portal par upload karein.',
    ],
    faqs: [
      {
        q: 'PAN card ke liye photo kitne KB aur kitne pixel ki honi chahiye?',
        a: 'UTIITSL ke liye photo 213 × 213 pixels (300 DPI) aur 30KB se kam honi chahiye, jabki NSDL ke liye 3.5 × 2.5 cm aur 50KB se kam honi chahiye.',
      },
      {
        q: 'PAN card form ke liye Aadhaar PDF ka size kitna hona chahiye?',
        a: 'Aadhaar ya kisi bhi supporting proof PDF ka size 300KB se kam hona chahiye. Aap SizeSnap ke Compress PDF to 200KB tool se ise 5 second me bana sakte hain.',
      },
    ],
  },
  {
    slug: 'upsc-triple-signature-ssc-live-photo-rules-2026',
    title: 'UPSC Triple Signature (20-100KB) & SSC 2026 Live Photo / 6x2cm Signature Rules',
    hindiTitle: 'UPSC Triple Signature Aur SSC Live Photo + 6×2 cm Signature Kaise Banaye (2026)',
    badge: '2026 New Rules',
    category: 'Exam Photo & Sign',
    readTime: '5 min read',
    metaTitle: 'UPSC Triple Signature & SSC 2026 Signature Size Guide | SizeSnap',
    metaDescription:
      'Step-by-step Hindi & English guide for UPSC 2026 Triple Signature rule (3 vertical signs, 20-100KB) and SSC 2026 Live Photo + 6x2 cm signature (10-20KB).',
    summary:
      'UPSC aur SSC ne 2026 ke naye notifications me photo aur signature ke rules badal diye hain—UPSC me ab white paper par 3 baar vertical signature (Triple Signature) aur SSC me Live Photo ke sath 6×2 cm (10–20 KB) signature mandatory hai.',
    primaryToolHref: '/exams/upsc-photo-signature-resizer',
    primaryToolLabel: 'Open UPSC & SSC Resizer',
    secondaryTools: [
      { label: 'SSC Photo & Signature Resizer', href: '/exams/ssc-photo-signature-resizer' },
      { label: 'Signature Resizer (10KB–20KB)', href: '/tools/signature-resizer-10kb-to-20kb' },
      { label: 'Remove Shadow from Signature', href: '/tools/remove-shadow-from-document' },
      { label: 'Add Name & Date (DOP) on Photo', href: '/tools/add-name-and-date-on-photo' },
    ],
    specTable: {
      caption: 'UPSC 2026 vs SSC 2026 Updated Photo & Signature Specifications',
      headers: ['Exam Board', 'Photo Rule (2026)', 'Signature Rule (2026)', 'Allowed File Size'],
      rows: [
        ['UPSC (CSE / NDA / CDS)', '350×350 to 1000×1000 px + Name/Date', '3 Vertical Signatures on White Sheet', 'Photo: 20–300 KB | Sign: 20–100 KB'],
        ['SSC (CGL / CHSL / GD / MTS)', 'Live Webcam / App Photo Capture', '6.0 × 2.0 cm Running Hand (No Caps)', 'Signature: Strictly 10 KB – 20 KB'],
        ['RRB Railway (NTPC / Group D)', 'Live Photo Capture on Portal', 'Dark Ink Running Hand on White Paper', 'Signature: 30 KB – 49 KB (or <70 KB)'],
      ],
    },
    sections: [
      {
        heading: '1. UPSC Triple Signature Kya Hai Aur Mobile Se Kaise Banaye?',
        body: 'Naye UPSC application process me candidates ko ek safed unruled A4 sheet par black pen se upar se niche 3 baar apna signature karna hota hai, fir teeno signatures ko ek hi rectangular frame me crop karke 20 KB se 100 KB ke beech JPG upload karna hota hai.',
        bullets: [
          'Hamesha pure white unruled paper aur dark black ballpoint pen ka use karein.',
          'Mobile se photo lene ke baad SizeSnap Shadow Remover se background ekdum safed karein.',
          'Crop karke 350×350 px ya 500×500 px aur ~45 KB target set karke download karein.',
        ],
      },
      {
        heading: '2. SSC 2026 Live Photo & 10KB–20KB Signature Rejection Se Kaise Bachein?',
        body: 'SSC portal par ab passport photo live capture hoti hai, lekin 70% forms signature galat hone (blur, shadow, ya 20KB se zyada) ke karan reject hote hain. SizeSnap 10KB–20KB signature resizer automatically shadow hata kar exact 15 KB–18 KB sharp JPEG banata hai.',
      },
    ],
    howToSteps: [
      'Plain white paper par black pen se apna clear signature (UPSC ke liye 3 baar vertical) karein.',
      'Achi roshni me phone camera se sidha photo lein aur upar diye gaye Resizer button ko kholein.',
      'Signature tab select karein—tool automatic pixel ratio aur exact KB lock kar dega.',
      'Preview check karke download karein aur UPSC OTR ya SSC portal par upload karein.',
    ],
    faqs: [
      {
        q: 'UPSC Triple Signature ka file size kitna hona chahiye?',
        a: 'UPSC Triple Signature JPG/JPEG format me 20 KB se 100 KB ke beech (350×350 se 1000×1000 pixels) hona chahiye.',
      },
      {
        q: 'SSC signature CAPITAL letters me kar sakte hain kya?',
        a: 'Nahi! SSC notification ke anusaar CAPITAL / BLOCK letters me kiya gaya signature ya miniature/blurred signature sidha reject kar diya jata hai.',
      },
    ],
  },
  {
    slug: 'cuet-agniveer-driving-licence-photo-signature-size-guide',
    title: 'CUET 2026, Agniveer & Sarathi Parivahan Driving Licence Photo Size Guide',
    hindiTitle: 'CUET, Agniveer Aur Driving Licence (Parivahan) Photo & Signature Size Guide',
    badge: '2026 Trending',
    category: 'ID Card & Portal',
    readTime: '4 min read',
    metaTitle: 'CUET, Agniveer & Driving Licence Photo Size Guide | SizeSnap',
    metaDescription:
      'Complete 2026 Hindi & English guide for NTA CUET UG/PG photo (10-200KB), Agniveer slate DOP photo (10-50KB), and Sarathi Parivahan DL photo/signature (under 20KB).',
    summary:
      'Chahe aap NTA CUET UG/PG admission form bhar rahe hon, Agniveer Army/Navy/Air Force bharti me apply kar rahe hon, ya Sarathi Parivahan par Driving Licence banwa rahe hon—ek hi jagah sabhi official 2026 photo aur signature sizes janein.',
    primaryToolHref: '/exams/cuet-ug-pg-photo-signature-resizer',
    primaryToolLabel: 'Open CUET 2026 Resizer',
    secondaryTools: [
      { label: 'Agniveer Photo & Sign Resizer', href: '/exams/agniveer-army-navy-airforce-photo-signature-resizer' },
      { label: 'Driving Licence (Sarathi) Resizer', href: '/exams/sarathi-parivahan-driving-licence-photo-signature-resizer' },
      { label: 'Compress Image to 20KB', href: '/tools/compress-image-to-20kb' },
      { label: 'Compress Image to 50KB', href: '/tools/compress-image-to-50kb' },
    ],
    specTable: {
      caption: 'CUET 2026, Agniveer & Sarathi Parivahan Official Upload Specs',
      headers: ['Portal / Exam', 'Photo Specs', 'Signature Specs', 'Special Rule'],
      rows: [
        ['NTA CUET UG / PG 2026', '10 KB – 200 KB (80% face, JPG)', '4 KB – 30 KB (JPG)', 'Plain white background, both ears visible'],
        ['Agniveer (Army / IAF / Navy)', '10 KB – 50 KB (Army: 5–20 KB)', '10 KB – 30 KB (JPG)', 'Black chest slate with Name & DOP for IAF'],
        ['Sarathi Parivahan (DL / LL)', '420 × 525 px (10 KB – 20 KB)', '256 × 64 px (10 KB – 20 KB)', 'Strictly under 20 KB hard limit'],
      ],
    },
    sections: [
      {
        heading: '1. Sarathi Parivahan Driving Licence Photo & Signature 20KB Se Kam Kaise Karein?',
        body: 'RTO Parivahan portal par sabse zyada error "File size should not exceed 20KB" ka aata hai. SizeSnap ke Sarathi DL Resizer me photo automatically 420×525 px (~16 KB) aur signature 256×64 px (~15 KB) ban jata hai.',
      },
      {
        heading: '2. CUET & Agniveer Form Ke Liye Safe KB Target Kya Rakhein?',
        body: 'CUET photo ke liye 50–80 KB aur signature ke liye 15–20 KB sabse safe rehta hai. Agniveervayu (Air Force) ke liye photo me black slate par white chalk se CAPITAL letters me Name & Date (DOP) hona zaroori hai.',
      },
    ],
    howToSteps: [
      'Apne portal (CUET, Agniveer, ya Sarathi Driving Licence) ka 1-click resizer open karein.',
      'Apni photo ya signature upload karein—saara processing browser me locally hota hai.',
      'Green Portal Compliant badge aur exact KB verify karein.',
      'Download karke direct NTA, Agnipath, ya Parivahan portal par upload karein.',
    ],
    faqs: [
      {
        q: 'Driving Licence (Sarathi Parivahan) ke liye photo aur sign kitne KB ka chahiye?',
        a: 'Sarathi Parivahan portal par Learner Licence (LL) aur Driving Licence (DL) dono ke liye photo (420×525 px) aur signature (256×64 px) strictly 10 KB se 20 KB ke beech JPG format me hone chahiye.',
      },
      {
        q: 'CUET UG 2026 me signature size limit kya hai?',
        a: 'NTA CUET UG/PG me signature JPG/JPEG format me 4 KB se 30 KB ke beech hona chahiye, plain white paper par running hand me.',
      },
    ],
  },
  {
    slug: 'upsssc-pet-hindi-english-signature-size-guide',
    title: 'UPSSSC PET / VDO Hindi + English Signature & Photo Size Guide (2026)',
    hindiTitle: 'UPSSSC PET Me Hindi Aur English Dono Signature Ek Sath Kaise Banaye?',
    badge: 'UP Govt 2026',
    category: 'Exam Photo & Sign',
    readTime: '4 min read',
    metaTitle: 'UPSSSC PET Hindi + English Signature Size (30–50 KB) Guide | SizeSnap',
    metaDescription:
      'Step-by-step Hindi & English guide for UPSSSC PET, VDO, and Lekhpal photo (50–100 KB) and combined Hindi + English signature (30–50 KB, 3.5×1.5 cm) without rejection.',
    summary:
      'UPSSSC PET, VDO, Junior Assistant, aur Lekhpal forms me sabse zyada galti combined signature box me hoti hai—jahan upar English aur neeche Hindi me naam likhna compulsory hota hai. Is guide me exact pixel, cm, aur KB target samjhein.',
    primaryToolHref: '/exams/upsssc-pet-vdo-photo-signature-resizer',
    primaryToolLabel: 'Open UPSSSC PET Resizer',
    secondaryTools: [
      { label: 'Photo & Signature Joiner', href: '/tools/photo-and-signature-joiner' },
      { label: 'Compress Image to 50KB', href: '/tools/compress-image-to-50kb' },
      { label: 'UP Police Photo & Sign Resizer', href: '/exams/up-police-photo-resizer' },
      { label: 'Signature Resizer 10KB–20KB', href: '/tools/signature-resizer-10kb-to-20kb' },
    ],
    specTable: {
      caption: 'UPSSSC PET / VDO / Lekhpal Official Upload Specifications (2026)',
      headers: ['Document', 'Exact Dimensions', 'File Size Limit', 'Format & Rule'],
      rows: [
        ['Passport Photo', '3.5 cm × 4.5 cm (~413 × 531 px)', '50 KB – 100 KB (Safe: 65 KB)', 'JPEG/JPG, plain white/light background'],
        ['Combined Signature', '3.5 cm × 1.5 cm (~413 × 177 px)', '30 KB – 50 KB (Safe: 40 KB)', 'Top: Running English Sign, Bottom: Full Hindi Name'],
      ],
    },
    sections: [
      {
        heading: '1. UPSSSC PET Combined Signature Box Kaise Banayein?',
        body: 'Ek saaf safed kagaz par lagbhag 3.5 cm choda aur 1.5 cm uncha box draw karein (ya scale se andaza lein). Black ya dark blue pen se upar apna normal English signature karein aur theek neeche apna poora naam Hindi (Devanagari) me likhein. Capital / Block letters me English sign bilkul mat karein.',
      },
      {
        heading: '2. Signature 30 KB Se Kam Hone Par Kya Karein?',
        body: 'Aksar mobile scan se signature sirf 10–18 KB ka banta hai, jise UPSSSC portal reject kar deta hai ("File size should be between 30KB and 50KB"). SizeSnap ka UPSSSC PET Resizer automatically exact pixel ratio (3.5×1.5 cm) set karta hai aur safe 38–42 KB range me JPG export karta hai.',
      },
      {
        heading: '3. Passport Photo Guidelines (50 KB – 100 KB)',
        body: 'Photo 6 mahine se purani na ho, seedha camera ki taraf dekhte hue khinchi ho, aur dono kaan saaf dikhein. Sunglasses, cap, ya dark shadow wall avoid karein. Photo me white background laane ke liye aap tool ke andar 1-Click White Background button use kar sakte hain.',
      },
    ],
    howToSteps: [
      'White paper par upar English signature aur neeche Hindi me poora naam saaf black pen se likhein.',
      'Acchi daylight me shadow bachakar phone se seedhi photo khinchein.',
      'SizeSnap UPSSSC PET Resizer open karein aur Photo ya Combined Signature tab select karein.',
      'Green compliant badge aur safe KB check karke JPEG download aur portal par upload karein.',
    ],
    faqs: [
      {
        q: 'Kya UPSSSC PET signature me Hindi naam likhna zaroori hai?',
        a: 'Haan! UPSSSC notification ke mutabik signature image ke andar upar aapka normal signature (English ya Hindi) aur theek neeche aapka poora naam Hindi (Devanagari) me hona mandatory hai.',
      },
      {
        q: 'UPSSSC photo aur signature ka safe KB target kya rakhein?',
        a: 'Passport photo ke liye 60–75 KB aur combined signature ke liye 38–42 KB sabse safe target hota hai, jisse size validation error bilkul nahi aata.',
      },
    ],
  },
  {
    slug: 'aadhaar-pan-voter-id-card-a4-print-kaise-kare',
    title: 'Aadhaar, PAN & Voter ID Card A4 Page Par Front & Back Print Kaise Kare?',
    hindiTitle: 'Aadhaar Card, PAN Card, Ayushman Aur Voter ID 1 A4 Sheet Par 1–4 Copy Print Guide',
    badge: 'Cyber Cafe Guide',
    category: 'ID Card & Portal',
    readTime: '3 min read',
    metaTitle: 'Aadhaar, PAN, Voter ID A4 Print Kaise Kare (1–4 Copy 300 DPI) | SizeSnap',
    metaDescription:
      'Step-by-step Hinglish guide to align Aadhaar, PAN, Voter ID, Ayushman & e-Shram Front + Back at exact CR80 size (85.6×54mm) on a single 300 DPI A4 sheet or under 100KB PDF.',
    summary:
      'Ab Photoshop ya MS Word me card size naapne ki zaroorat nahi! Sirf mobile se Front aur Back photo upload karein aur 10 second me exact CR80 (85.6 × 54 mm) size me 1 se 4 copy A4 print sheet (300 DPI PDF/PNG) ya 100KB/200KB KYC upload file banayein.',
    primaryToolHref: '/tools/id-card-front-back-merger',
    primaryToolLabel: 'Open ID Card A4 Print Maker',
    secondaryTools: [
      { label: 'Unlock Password-Protected Aadhaar PDF', href: '/tools/unlock-pdf' },
      { label: 'Cyber Cafe Passport Photo 4×6 Sheet', href: '/tools/cyber-cafe-passport-photo-maker' },
      { label: 'Remove Shadow from Document Scan', href: '/tools/remove-shadow-from-document' },
      { label: 'Compress PDF Under 140KB', href: '/tools/compress-pdf-140kb' },
    ],
    specTable: {
      caption: 'Exact ID Card Dimensions & Best Export Settings',
      headers: ['Card / Use Case', 'Recommended Mode', 'Exact Size / Limit', 'Printer / Portal Tip'],
      rows: [
        ['Aadhaar / PAN / Voter ID Print', 'A4 Print Sheet (300 DPI)', '85.6 × 54 mm (CR80)', 'Print PDF at 100% / Actual Size scale'],
        ['Family / Bulk Cafe Print', 'A4 Print Sheet (2–4 Copies)', 'Up to 4 sets on 1 A4', 'Enable Dashed Scissor Cut Lines'],
        ['Bank KYC / Govt Form Upload', 'Top & Bottom Compact', 'JPG/PDF ≤ 100 KB or 200 KB', 'Turn on Clean Brightness + Contrast'],
        ['Black & White Xerox Shop', 'A4 Print Sheet + B&W Mode', 'Grayscale 300 DPI', 'Saves color ink & sharpens small text'],
      ],
    },
    sections: [
      {
        heading: '1. Real PVC / Lamination Size (CR80) Ka Faayda Kya Hai?',
        body: 'Agar aap photo ko Word ya WhatsApp se seedha print karte hain to card bada ya chhota nikalta hai aur lamination pouch me fit nahi hota. SizeSnap har card ko international CR80 standard (85.6 × 54 mm = 1011 × 638 px at 300 DPI) par auto-lock karta hai.',
      },
      {
        heading: '2. Privacy Guarantee: Aadhaar / PAN Server Par Upload Nahi Hota',
        body: 'Aadhaar aur PAN jaise sensitive documents kisi unknown server par upload karna risky hota hai. SizeSnap ka ID Card Print Maker 100% aapke browser (HTML5 Canvas & local jsPDF) me chalta hai — zero server upload, zero storage.',
      },
      {
        heading: '3. Xerox Shop Ke Liye Pro Tip (Actual Size Print)',
        body: 'PDF download karne ke baad print dialogue me "Fit to Page" ki jagah "Actual Size" ya "100% Scale" choose karein. Isse card bilkul millimeter-accurate size me niklega aur dashed cut lines ke saath 5 second me cut ho jayega.',
      },
    ],
    howToSteps: [
      'Agar aapke paas password-locked e-Aadhaar PDF hai, to pehle Unlock PDF tool se password hatayein aur Front/Back screenshot crop karein.',
      'ID Card A4 Print Maker open karke Box 1 me Front Side aur Box 2 me Back Side photo upload karein.',
      'A4 Print Sheet (300 DPI) mode chun kar 1, 2, 3, ya 4 copies select karein aur zaroorat ho to B&W Xerox Mode ON karein.',
      'Dashed cut border ON karke Print-Ready PDF download karein aur 100% Actual Size scale par print nikal lein.',
    ],
    faqs: [
      {
        q: 'Ek A4 page par kitne Aadhaar ya PAN card print ho sakte hain?',
        a: 'Ek single A4 portrait sheet par 1, 2, 3, ya 4 Front + Back sets (exact 85.6 × 54 mm CR80 size me) saaf margin aur dashed cutting lines ke saath fit ho jaate hain.',
      },
      {
        q: 'Kya SizeSnap par Aadhaar ya PAN card upload karna safe hai?',
        a: '100% safe hai. Saari processing seedha aapke phone ya computer browser ke andar offline hoti hai—koi bhi image kisi server par upload ya store nahi ki jaati.',
      },
    ],
  },
  {
    slug: 'exact-pixel-photo-signature-sizes-200x230-140x60-240x240-800x400',
    title: 'Exact Pixel Sizes for Indian Exams 2027: 200×230, 140×60, 240×240, 800×400 & 213×213',
    hindiTitle: 'IBPS, SBI, PAN, SSC, Kerala PSC & HSSC Exact Pixel Size Cheatsheet (2027)',
    badge: '2027 Cheatsheet',
    category: 'Exam Photo & Sign',
    readTime: '4 min read',
    metaTitle: '200×230, 140×60, 240×240, 800×400 & 213×213 px Converter Guide | SizeSnap',
    metaDescription:
      'One-page 2027 cheatsheet with 1-click tools for 200×230 px photo, 140×60 px signature, 240×240 px thumb impression, 800×400 px declaration, 213×213 px PAN & 413×531 px passport.',
    summary:
      'Alag-alag exams me alag pixel size mangte hain — agar aap galat pixel ya DPI upload karte hain to portal error aa jata hai. Is 2027 cheatsheet se apna exact 1-click pixel converter kholein aur bina blur image ready karein.',
    primaryToolHref: '/tools/resize-image-200x230-pixels',
    primaryToolLabel: 'Open 200×230 px Converter',
    secondaryTools: [
      { label: '140×60 px Signature (10–20 KB)', href: '/tools/resize-image-140x60-pixels' },
      { label: '240×240 px Thumb Impression', href: '/tools/resize-image-240x240-pixels' },
      { label: '800×400 px Declaration (50–100 KB)', href: '/tools/resize-image-800x400-pixels' },
      { label: '213×213 px PAN Photo (300 DPI)', href: '/tools/resize-image-213x213-pixels' },
      { label: '413×531 px HD Passport (3.5×4.5 cm)', href: '/tools/resize-image-413x531-pixels' },
    ],
    specTable: {
      caption: 'Most-Searched Exact Pixel Specifications for Indian Portals (2027)',
      headers: ['Exact Pixel Size', 'DPI / Physical', 'Safe KB Limit', 'Used In'],
      rows: [
        ['200 × 230 px', '200 DPI', '20–50 KB (Safe: 40 KB)', 'IBPS PO/Clerk, SBI, RBI, HSSC CET Photo'],
        ['140 × 60 px', '200 DPI', '10–20 KB (Safe: 15 KB)', 'IBPS, SBI, India Post GDS, HSSC Signature'],
        ['240 × 240 px', '200 DPI', '20–50 KB (Safe: 35 KB)', 'IBPS / SBI Left Thumb Impression'],
        ['800 × 400 px', '200 DPI', '50–100 KB (Safe: 75 KB)', 'IBPS / SBI Handwritten Declaration'],
        ['213 × 213 px', '300 DPI', 'Under 30 KB (Safe: 26 KB)', 'UTIITSL / NSDL PAN Card Photo'],
        ['413 × 531 px', '300 DPI (3.5×4.5 cm)', 'Under 50 KB', 'Passport, Visa, Voter ID Form 6, HD Print'],
        ['150 × 200 px', 'Standard JPG', '10–30 KB', 'Kerala PSC Thulasi OTR Photo (+ Name & Date)'],
      ],
    },
    sections: [
      {
        heading: '1. Pehle Pixels Set Karein Ya KB? Sahi Order Kya Hai?',
        body: 'Hamesha pehle photo ko crop karein, fir exact pixel dimensions (jaise 200×230 ya 140×60) aur DPI (200 DPI exams / 300 DPI PAN & print) lagayein, aur last me Target KB lock karein. SizeSnap ke 1-click exact-pixel tools ye teeno step ek sath karte hain.',
      },
      {
        heading: '2. 140×60 px Signature 10 KB Se Kam Kyun Ho Jata Hai?',
        body: 'Chhote pixels ki wajah se standard JPEG sirf 3–6 KB ka banta hai, jise bank/SSC portal reject kar deta hai. SizeSnap safe JPEG padding ke saath file ko exact 14–16 KB par lock kar deta hai bina text kharab kiye.',
      },
    ],
    howToSteps: [
      'Upar diye table me apne exam ka exact pixel dimension dekhein aur uska 1-click converter kholein.',
      'Apna cropped photo, signature, ya thumb impression upload karein.',
      'DPI aur Target KB pehle se pre-set milenge — seedha Resize / Generate par click karein.',
      'Download karke direct apne exam portal par bina error upload karein.',
    ],
    faqs: [
      {
        q: 'IBPS PO/Clerk ke chaaron uploads ka exact pixel size kya hai?',
        a: 'Photo: 200×230 px (20–50 KB), Signature: 140×60 px (10–20 KB), Left Thumb Impression: 240×240 px (20–50 KB), aur Handwritten Declaration: 800×400 px (50–100 KB).',
      },
      {
        q: 'Kya 3.5×4.5 cm aur 413×531 px same cheez hai?',
        a: 'Haan! 300 DPI resolution par 3.5×4.5 cm bilkul 413×531 pixels hota hai (aur 200 DPI par 276×354 pixels).',
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES_LIST.find((g) => g.slug === slug);
}
