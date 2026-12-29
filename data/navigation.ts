export type ToolCategoryId =
  | 'student-tools'
  | 'exam-tools'
  | 'image'
  | 'pdf'
  | 'ecommerce'
  | 'exam'
  | 'student'
  | 'calculator'
  | 'text'
  | 'social'
  | 'seo'
  | 'developer'
  | 'writing';

export interface ToolCategory {
  id: ToolCategoryId;
  title: string;
  description: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  { id: 'image', title: 'Image Tools', description: 'Compress, resize, passport photo, and convert images cleanly' },
  { id: 'pdf', title: 'PDF Tools', description: 'Essential PDF manipulation, exact-KB compression, and conversion tools' },
  { id: 'exam-tools', title: 'Exam Tools', description: 'Standard dimensions and utilities for government examinations and documents' },
  { id: 'student-tools', title: 'Student Tools', description: 'Academic calculators, CGPA, attendance, and study tools' },
  { id: 'ecommerce', title: 'E-commerce Tools', description: 'Shipping label print formatters and product image tools for sellers' },
  { id: 'calculator', title: 'Finance & Calculators', description: 'Income Tax, SIP, EMI, GST, FD, PPF, and age calculators' },
  { id: 'developer', title: 'Device & Hardware Tools', description: 'Speed test, UPI QR, speaker cleaner, sensor tests, and browser utilities' },
];

export interface SidebarLink {
  title: string;
  slug: string;
  href?: string;
}

export const SIDEBAR_QUICK_LINKS: SidebarLink[] = [
  { title: 'Resize Image to 15KB', slug: 'compress-image-to-15kb' },
  { title: 'JPG to PDF 150 KB', slug: 'jpg-to-pdf-under-150kb' },
  { title: 'Resize 3.5×4.5 cm', slug: 'resize-image-3-5cm-4-5cm' },
  { title: 'JPG to KB Converter', slug: 'jpg-to-kb' },
  { title: 'Compress to 40KB', slug: 'compress-image-to-40kb' },
  { title: 'Compress to 100KB', slug: 'compress-image-to-100kb' },
  { title: 'Compress to 150KB', slug: 'compress-image-to-150kb' },
  { title: 'JPG to PDF 500 KB', slug: 'jpg-to-pdf-under-500kb' },
  { title: 'Reduce Image in KB', slug: 'reduce-image-size-in-kb' },
  { title: 'Compress PDF to 140KB', slug: 'compress-pdf-140kb' },
  { title: 'Compress Image to 20KB', slug: 'compress-image-to-20kb' },
  { title: 'Compress Image to 50KB', slug: 'compress-image-to-50kb' },
  { title: 'Signature Resizer (10-20KB)', slug: 'signature-resizer-10kb-to-20kb' },
  { title: 'Passport Photo Maker', slug: 'passport-photo-maker' },
  { title: 'Aadhaar Front & Back Merger', slug: 'id-card-front-back-merger' },
  { title: 'SSC Photo & Signature', slug: 'ssc-photo-signature-resizer', href: '/exams/ssc-photo-signature-resizer' },
  { title: 'PAN Card Photo Resizer', slug: 'pan-card-photo-resizer' },
  { title: '200 DPI Converter', slug: '200-dpi-converter' },
  { title: 'Compress PDF to 100KB', slug: 'compress-pdf-100kb' },
  { title: 'Compress PDF (All Sizes)', slug: 'compress-pdf' },
];

export interface NavDropdownItem {
  name: string;
  slug: string;
  href?: string;
}

export interface NavMenu {
  label: string;
  href?: string;
  items?: NavDropdownItem[];
}

export const NAV_MENUS: NavMenu[] = [
  {
    label: 'PDF Tools',
    href: '/pdf-tools',
    items: [
      { name: 'Compress PDF (All Sizes)', slug: 'compress-pdf' },
      { name: 'Compress PDF to 140KB', slug: 'compress-pdf-140kb' },
      { name: 'JPG to PDF Under 150 KB', slug: 'jpg-to-pdf-under-150kb' },
      { name: 'JPG to PDF Under 500 KB', slug: 'jpg-to-pdf-under-500kb' },
      { name: 'Aadhaar Front & Back to PDF', slug: 'id-card-front-back-merger' },
      { name: 'Merge PDF Online', slug: 'merge-pdf' },
      { name: 'Image to PDF', slug: 'image-to-pdf' },
      { name: 'Compress PDF to 200KB', slug: 'compress-pdf-200kb' },
      { name: 'Compress PDF to 100KB', slug: 'compress-pdf-100kb' },
      { name: 'Unlock PDF (Remove Password)', slug: 'unlock-pdf' },
      { name: 'Protect PDF with Password', slug: 'protect-pdf' },
      { name: 'Sign PDF Online Free', slug: 'sign-pdf' },
      { name: 'PDF to Images', slug: 'pdf-to-images' },
      { name: 'Split PDF', slug: 'split-pdf' },
      { name: 'Free GST Invoice PDF', slug: 'gst-invoice-generator' },
      { name: 'HRA Rent Receipt PDF', slug: 'rent-receipt-generator' },
      { name: 'Monthly Salary Slip PDF', slug: 'salary-slip-generator' },
      { name: 'ATS Resume & Biodata PDF', slug: 'resume-biodata-maker' },
    ],
  },
  {
    label: 'Compress Image',
    items: [
      { name: 'Compress Image (Auto)', slug: 'compress-image' },
      { name: 'JPG to KB', slug: 'jpg-to-kb' },
      { name: 'Reduce Image Size in KB', slug: 'reduce-image-size-in-kb' },
      { name: 'Resize Image to 15KB', slug: 'compress-image-to-15kb' },
      { name: 'Signature Resizer (10-20KB)', slug: 'signature-resizer-10kb-to-20kb' },
      { name: 'Between 10KB to 20KB', slug: 'compress-image-between-10kb-to-20kb' },
      { name: 'Between 20KB to 50KB', slug: 'compress-image-between-20kb-to-50kb' },
      { name: 'Compress to 10KB', slug: 'compress-image-to-10kb' },
      { name: 'Compress to 20KB', slug: 'compress-image-to-20kb' },
      { name: 'Compress to 40KB', slug: 'compress-image-to-40kb' },
      { name: 'Compress to 50KB', slug: 'compress-image-to-50kb' },
      { name: 'Compress to 100KB', slug: 'compress-image-to-100kb' },
      { name: 'Compress to 150KB', slug: 'compress-image-to-150kb' },
      { name: 'Compress to 200KB', slug: 'compress-image-to-200kb' },
      { name: 'Increase Image Size in KB', slug: 'increase-image-size-in-kb' },
    ],
  },
  {
    label: 'Image Tools',
    items: [
      { name: 'Passport Photo Maker', slug: 'passport-photo-maker' },
      { name: '4x6 Postcard Photo (NEET)', slug: 'postcard-size-photo-maker' },
      { name: 'Aadhaar Front & Back Merger', slug: 'id-card-front-back-merger' },
      { name: 'Cyber Cafe Photo Sheet (4x6)', slug: 'cyber-cafe-passport-photo-maker' },
      { name: 'White Background Photo', slug: 'white-background-passport-photo' },
      { name: 'Photo & Signature Joiner', slug: 'photo-and-signature-joiner' },
      { name: 'Name & Date on Photo', slug: 'add-name-and-date-on-photo' },
      { name: 'Remove Background', slug: 'remove-background' },
      { name: 'Blur Background', slug: 'blur-background' },
      { name: 'AI Photo Enhancer', slug: 'ai-photo-enhancer' },
      { name: 'Document Scanner', slug: 'document-scanner' },
      { name: 'JPG to PNG', slug: 'jpg-to-png' },
      { name: 'JPEG to JPG', slug: 'jpeg-to-jpg' },
      { name: 'HEIC to JPG', slug: 'heic-to-jpg' },
      { name: 'PNG to JPG', slug: 'png-to-jpg' },
      { name: 'Black to White Image', slug: 'convert-black-image-to-white' },
      { name: 'Image Color Picker', slug: 'image-color-picker' },
      { name: 'Picture to Pixel Art', slug: 'picture-to-pixel-art' },
      { name: 'Photo Collage Maker', slug: 'photo-collage-maker' },
      { name: 'Watermark Images', slug: 'image-watermark' },
    ],
  },
  {
    label: 'Resize Image',
    items: [
      { name: 'Resize in PX, CM, MM & Inches', slug: 'resize-image-pixel' },
      { name: 'Signature Resizer (140x60)', slug: 'signature-resizer-10kb-to-20kb' },
      { name: 'Resize (3.5cm x 4.5cm)', slug: 'resize-image-3-5cm-4-5cm' },
      { name: 'PAN Card Photo & Signature', slug: 'pan-card-photo-resizer' },
      { name: 'Thumb Impression Resizer', slug: 'thumb-impression-resizer' },
      { name: 'Handwritten Declaration', slug: 'handwritten-declaration-resizer' },
      { name: '200 DPI Converter', slug: '200-dpi-converter' },
      { name: 'Bulk Image Resizer', slug: 'bulk-image-resizer' },
      { name: 'Crop Image Online', slug: 'crop-image' },
      { name: 'Social Media Resizer', slug: 'social-media-resizer' },
    ],
  },
  {
    label: 'Govt Exams',
    href: '/exams',
    items: [
      { name: 'All Govt Exam Presets (13+)', slug: 'exams-hub', href: '/exams' },
      { name: 'SSC (CGL, CHSL, GD, MTS)', slug: 'ssc-photo-signature-resizer', href: '/exams/ssc-photo-signature-resizer' },
      { name: 'UPSC (CSE, NDA, OTR)', slug: 'upsc-photo-signature-resizer', href: '/exams/upsc-photo-signature-resizer' },
      { name: 'IBPS / SBI Bank 4-in-1', slug: 'ibps-bank-photo-signature-resizer', href: '/exams/ibps-bank-photo-signature-resizer' },
      { name: 'Railway RRB (30-70KB)', slug: 'rrb-railway-photo-signature-resizer', href: '/exams/rrb-railway-photo-signature-resizer' },
      { name: 'NEET & JEE Main (Postcard)', slug: 'neet-jee-photo-signature-resizer', href: '/exams/neet-jee-photo-signature-resizer' },
      { name: 'Bihar BPSC & Police', slug: 'bihar-bpsc-police-photo-signature-resizer', href: '/exams/bihar-bpsc-police-photo-signature-resizer' },
      { name: 'Rajasthan SSO / REET', slug: 'rajasthan-rsmssb-reet-photo-signature-resizer', href: '/exams/rajasthan-rsmssb-reet-photo-signature-resizer' },
      { name: 'MPESB (Vyapam) & MPPSC', slug: 'mpesb-mp-police-photo-signature-resizer', href: '/exams/mpesb-mp-police-photo-signature-resizer' },
      { name: 'India Post GDS', slug: 'india-post-gds-photo-signature-resizer', href: '/exams/india-post-gds-photo-signature-resizer' },
      { name: 'GATE & IIT JAM (GOAPS)', slug: 'gate-iit-jam-photo-signature-resizer', href: '/exams/gate-iit-jam-photo-signature-resizer' },
      { name: 'UP Police & Delhi Police', slug: 'up-police-photo-resizer', href: '/exams/up-police-photo-resizer' },
      { name: 'PAN Card (NSDL & UTIITSL)', slug: 'pan-card-nsdl-uti-photo-signature-resizer', href: '/exams/pan-card-nsdl-uti-photo-signature-resizer' },
    ],
  },
  {
    label: 'Guides',
    href: '/guides',
  },
  {
    label: 'Blog',
    href: '/blog',
  },
  {
    label: 'Device Tests',
    href: '/device-tools',
    items: [
      { name: 'All 25+ Device & Sensor Tools', slug: 'device-tools-hub', href: '/device-tools' },
      { name: 'Internet Speed & Ping Test', slug: 'internet-speed-test' },
      { name: 'UPI QR Code Generator', slug: 'upi-qr-generator' },
      { name: 'Wi-Fi QR Code Generator', slug: 'wifi-qr-generator' },
      { name: 'Speaker Water & Dust Ejector', slug: 'speaker-water-ejector' },
      { name: 'On-Screen Digital Ruler (cm/in)', slug: 'online-ruler' },
      { name: 'Live QR & Barcode Scanner', slug: 'qr-barcode-scanner' },
      { name: 'Sound Level / Decibel Meter', slug: 'sound-level-meter' },
      { name: 'Screen Ring Light & Flashlight', slug: 'screen-ring-light' },
      { name: 'Bubble / Spirit Level', slug: 'bubble-level' },
      { name: 'Digital Compass & Vastu', slug: 'digital-compass' },
      { name: 'Refresh Rate (Hz) & FPS Test', slug: 'refresh-rate-test' },
      { name: 'Multi-Touch Screen Tester', slug: 'multi-touch-test' },
      { name: 'Battery Health Estimator', slug: 'battery-health-estimator' },
      { name: 'Live GPS Altitude Meter', slug: 'altitude-meter' },
      { name: 'Pedometer / Step Counter', slug: 'pedometer-step-counter' },
      { name: 'Metronome & BPM Tap Counter', slug: 'metronome' },
      { name: 'Guitar & Instrument Tuner', slug: 'instrument-tuner' },
      { name: 'Morse Code Flash & Sound', slug: 'morse-code-transmitter' },
      { name: 'Online Mirror Mode (HD)', slug: 'mirror-mode' },
      { name: 'Magnifying Glass (8x Zoom)', slug: 'magnifying-glass' },
      { name: 'GPS Speedometer Online', slug: 'speedometer' },
      { name: 'URL Shortener & QR Code', slug: 'url-shortener' },
      { name: 'Mouse Test', slug: 'mouse-test' },
      { name: 'Keyboard Test', slug: 'keyboard-test' },
      { name: 'Dead Pixel Test', slug: 'dead-pixel-test' },
      { name: 'Webcam Test', slug: 'webcam-test' },
      { name: 'Microphone Test', slug: 'mic-test' },
      { name: 'Speaker Test', slug: 'speaker-test' },
      { name: 'Document Scanner', slug: 'document-scanner' },
    ],
  },
  {
    label: 'Calculators',
    href: '/finance-calculators',
    items: [
      { name: 'Finance & Tax Hub (15+ Tools)', slug: 'finance-hub', href: '/finance-calculators' },
      { name: 'Business & PDF Makers Hub', slug: 'business-hub', href: '/business-tools' },
      { name: 'Income Tax (FY 2026–27)', slug: 'income-tax-calculator' },
      { name: 'GST Calculator (Add/Remove)', slug: 'gst-calculator' },
      { name: 'SIP & Step-Up SIP Calculator', slug: 'sip-calculator' },
      { name: 'In-Hand Salary (FY 2026–27)', slug: 'salary-in-hand-calculator' },
      { name: 'Home Loan EMI & Prepayment', slug: 'home-loan-emi-calculator' },
      { name: 'Car, Personal & Study Loan EMI', slug: 'loan-emi-calculator' },
      { name: 'Fixed Deposit (FD) Calculator', slug: 'fd-calculator' },
      { name: '15-Year PPF Calculator', slug: 'ppf-calculator' },
      { name: 'Marriage Biodata Maker PDF', slug: 'marriage-biodata-maker' },
      { name: 'US / UK / Schengen Visa Photo', slug: 'visa-photo-maker' },
      { name: 'Student Calculators Hub', slug: 'all-calculators', href: '/student-calculators' },
    ],
  },
  {
    label: 'All Tools',
    href: '/#directory',
  },
];
