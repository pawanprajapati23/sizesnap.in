'use client';

import React, { useState, useRef } from 'react';
import { Download, Upload, Trash2, RotateCcw } from 'lucide-react';

type BiodataTheme = 'maroon' | 'navy' | 'ivory';
type HeaderMotto = 'ganesh' | 'ikonkar' | 'bismillah' | 'none';

const THEME_CONFIG: Record<
  BiodataTheme,
  {
    label: string;
    primary: string;
    accent: string;
    bg: string;
    primaryRgb: [number, number, number];
    accentRgb: [number, number, number];
    bgRgb: [number, number, number];
  }
> = {
  maroon: {
    label: 'Royal Maroon & Gold',
    primary: '#7A1C1C',
    accent: '#B6862C',
    bg: '#FFFDF8',
    primaryRgb: [122, 28, 28],
    accentRgb: [182, 134, 44],
    bgRgb: [255, 253, 248],
  },
  navy: {
    label: 'Peacock Navy & Gold',
    primary: '#1E3A5F',
    accent: '#B88933',
    bg: '#FCFDFE',
    primaryRgb: [30, 58, 95],
    accentRgb: [184, 137, 51],
    bgRgb: [252, 253, 254],
  },
  ivory: {
    label: 'Classic Ivory Minimal',
    primary: '#262626',
    accent: '#737373',
    bg: '#FFFFFF',
    primaryRgb: [38, 38, 38],
    accentRgb: [115, 115, 115],
    bgRgb: [255, 255, 255],
  },
};

const MOTTO_TEXT: Record<HeaderMotto, string> = {
  ganesh: '|| SHRI GANESHAYA NAMAH ||',
  ikonkar: '|| IK ONKAR SATNAM ||',
  bismillah: 'BISMILLAH-IR-RAHMAN-IR-RAHIM',
  none: '',
};

interface BiodataFields {
  fullName: string;
  dob: string;
  tob: string;
  pob: string;
  height: string;
  complexion: string;
  religionCaste: string;
  gotraRashi: string;
  manglik: string;
  education: string;
  occupation: string;
  annualIncome: string;
  fatherName: string;
  fatherOccupation: string;
  motherName: string;
  motherOccupation: string;
  siblings: string;
  nativePlace: string;
  contactPerson: string;
  contactPhone: string;
  address: string;
  partnerPreference: string;
}

const DEFAULT_FIELDS: BiodataFields = {
  fullName: 'Aarav Sharma',
  dob: '14 August 1997',
  tob: '07:45 AM',
  pob: 'Jaipur, Rajasthan',
  height: '5 ft 10 in (178 cm)',
  complexion: 'Fair',
  religionCaste: 'Hindu, Brahmin',
  gotraRashi: 'Bhardwaj / Simha',
  manglik: 'Non-Manglik',
  education: 'B.Tech (Computer Science), NIT Jaipur',
  occupation: 'Senior Software Engineer, Bengaluru',
  annualIncome: '₹24 LPA',
  fatherName: 'Shri Rajesh Sharma',
  fatherOccupation: 'Retd. Bank Manager (SBI)',
  motherName: 'Smt. Sunita Sharma',
  motherOccupation: 'Homemaker',
  siblings: '1 Younger Sister (Unmarried, MBA)',
  nativePlace: 'Jaipur, Rajasthan',
  contactPerson: 'Shri Rajesh Sharma (Father)',
  contactPhone: '+91 98XXX XXXXX',
  address: 'Vaishali Nagar, Jaipur, Rajasthan',
  partnerPreference: 'Well-educated, family-oriented, and understanding partner.',
};

export function MarriageBiodataMakerTool() {
  const [theme, setTheme] = useState<BiodataTheme>('maroon');
  const [motto, setMotto] = useState<HeaderMotto>('ganesh');
  const [fields, setFields] = useState<BiodataFields>(DEFAULT_FIELDS);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const updateField = (key: keyof BiodataFields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        // Resize cleanly onto a portrait canvas for crisp PDF embedding
        const img = new window.Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const targetW = 360;
          const targetH = 450;
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, targetW, targetH);
          const scale = Math.max(targetW / img.width, targetH / img.height);
          const w = img.width * scale;
          const h = img.height * scale;
          ctx.drawImage(img, (targetW - w) / 2, (targetH - h) / 4, w, h);
          setPhotoDataUrl(canvas.toDataURL('image/jpeg', 0.9));
        };
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadPdf = async () => {
    setIsGenerating(true);
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const t = THEME_CONFIG[theme];

      // Page background
      doc.setFillColor(...t.bgRgb);
      doc.rect(0, 0, 210, 297, 'F');

      // Double ornamental frame
      doc.setDrawColor(...t.primaryRgb);
      doc.setLineWidth(1.2);
      doc.rect(10, 10, 190, 277);
      doc.setDrawColor(...t.accentRgb);
      doc.setLineWidth(0.45);
      doc.rect(13, 13, 184, 271);

      let y = 24;

      // Motto
      if (motto !== 'none') {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(...t.accentRgb);
        doc.text(MOTTO_TEXT[motto], 105, y, { align: 'center' });
        y += 8;
      }

      // Title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.setTextColor(...t.primaryRgb);
      doc.text('MARRIAGE BIODATA', 105, y, { align: 'center' });
      y += 4;
      doc.setDrawColor(...t.accentRgb);
      doc.setLineWidth(0.5);
      doc.line(70, y, 140, y);
      y += 10;

      // Optional portrait photo on top-right
      const hasPhoto = Boolean(photoDataUrl);
      if (photoDataUrl) {
        doc.setDrawColor(...t.accentRgb);
        doc.setLineWidth(0.6);
        doc.rect(151, y - 2, 37, 46);
        doc.addImage(photoDataUrl, 'JPEG', 152, y - 1, 35, 44);
      }

      const drawSection = (title: string, rows: [string, string][], maxWidth: number) => {
        const filtered = rows.filter(([, val]) => val.trim().length > 0);
        if (filtered.length === 0) return;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(...t.primaryRgb);
        doc.text(title.toUpperCase(), 20, y);
        y += 2;
        doc.setDrawColor(...t.accentRgb);
        doc.setLineWidth(0.3);
        doc.line(20, y, 20 + maxWidth, y);
        y += 6;

        doc.setFontSize(10);
        for (const [label, val] of filtered) {
          if (y > 272) break;
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(65, 65, 65);
          doc.text(label, 20, y);
          doc.text(':', 64, y);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(25, 25, 25);
          const wrapped = doc.splitTextToSize(val, maxWidth - 48);
          doc.text(wrapped, 68, y);
          y += Math.max(6.2, wrapped.length * 5.2 + 1.2);
        }
        y += 4;
      };

      const personalMaxW = hasPhoto ? 124 : 170;
      drawSection(
        'Personal Details',
        [
          ['Full Name', fields.fullName],
          ['Date of Birth', fields.dob],
          ['Time of Birth', fields.tob],
          ['Place of Birth', fields.pob],
          ['Height', fields.height],
          ['Complexion', fields.complexion],
          ['Religion / Caste', fields.religionCaste],
          ['Gotra / Rashi', fields.gotraRashi],
          ['Manglik Status', fields.manglik],
        ],
        personalMaxW
      );

      if (hasPhoto && y < 86) {
        y = 88;
      }

      drawSection(
        'Education & Career',
        [
          ['Qualification', fields.education],
          ['Occupation', fields.occupation],
          ['Annual Income', fields.annualIncome],
        ],
        170
      );

      drawSection(
        'Family Background',
        [
          ["Father's Name", fields.fatherName],
          ["Father's Occupation", fields.fatherOccupation],
          ["Mother's Name", fields.motherName],
          ["Mother's Occupation", fields.motherOccupation],
          ['Siblings', fields.siblings],
          ['Native Place', fields.nativePlace],
        ],
        170
      );

      drawSection(
        'Contact Details & Expectations',
        [
          ['Contact Person', fields.contactPerson],
          ['Mobile Number', fields.contactPhone],
          ['Residential Address', fields.address],
          ['Partner Preference', fields.partnerPreference],
        ],
        170
      );

      const safeName = (fields.fullName || 'marriage-biodata')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      doc.save(`${safeName || 'marriage'}-biodata.pdf`);
    } finally {
      setIsGenerating(false);
    }
  };

  const t = THEME_CONFIG[theme];

  return (
    <div className="bg-white rounded-[4px] border border-gray-200 p-4 sm:p-6 space-y-6">
      {/* Top Bar Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-[4px] bg-gray-100 p-1">
            {(Object.keys(THEME_CONFIG) as BiodataTheme[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setTheme(k)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap ${
                  theme === k ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {THEME_CONFIG[k].label}
              </button>
            ))}
          </div>

          <select
            aria-label="Religious Header Invocation"
            value={motto}
            onChange={(e) => setMotto(e.target.value as HeaderMotto)}
            className="px-2.5 py-1.5 text-xs border border-gray-200 rounded-[4px] bg-white text-gray-700 focus:outline-none focus:border-[#414FA8]"
          >
            <option value="ganesh">|| Shri Ganeshaya Namah ||</option>
            <option value="ikonkar">|| Ik Onkar Satnam ||</option>
            <option value="bismillah">Bismillah-ir-Rahman-ir-Rahim</option>
            <option value="none">No Religious Header</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setFields(DEFAULT_FIELDS);
              setPhotoDataUrl(null);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-[4px] hover:bg-gray-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Sample
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#414FA8] hover:bg-[#364292] disabled:opacity-60 rounded-[4px] transition-colors whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            {isGenerating ? 'Generating PDF...' : 'Download A4 Biodata PDF'}
          </button>
        </div>
      </div>

      {/* Editor + Live Preview Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Inputs */}
        <div className="lg:col-span-6 space-y-5">
          {/* Optional Photo */}
          <div className="p-3.5 rounded-[4px] border border-gray-200 bg-gray-50/70 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-gray-800">Profile Photo (Optional)</p>
              <p className="text-[11px] text-gray-500">Auto-cropped to 4:5 portrait frame for top-right corner.</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-800 bg-white border border-gray-300 rounded-[4px] hover:bg-gray-50"
              >
                <Upload className="h-3.5 w-3.5" />
                {photoDataUrl ? 'Change Photo' : 'Upload Photo'}
              </button>
              {photoDataUrl && (
                <button
                  type="button"
                  onClick={() => setPhotoDataUrl(null)}
                  className="p-1.5 text-red-600 border border-red-200 bg-white rounded-[4px] hover:bg-red-50"
                  aria-label="Remove photo"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Personal */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Personal Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(
                [
                  ['fullName', 'Full Name'],
                  ['dob', 'Date of Birth'],
                  ['tob', 'Time of Birth'],
                  ['pob', 'Place of Birth'],
                  ['height', 'Height'],
                  ['complexion', 'Complexion'],
                  ['religionCaste', 'Religion / Caste'],
                  ['gotraRashi', 'Gotra / Rashi'],
                  ['manglik', 'Manglik Status'],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label className="block text-[11px] font-medium text-gray-600 mb-0.5">{label}</label>
                  <input
                    type="text"
                    value={fields[key]}
                    onChange={(e) => updateField(key, e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Education & Career */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Education &amp; Career</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(
                [
                  ['education', 'Highest Qualification'],
                  ['occupation', 'Job Title / Business'],
                  ['annualIncome', 'Annual Income'],
                ] as const
              ).map(([key, label]) => (
                <div key={key} className={key === 'education' ? 'sm:col-span-2' : ''}>
                  <label className="block text-[11px] font-medium text-gray-600 mb-0.5">{label}</label>
                  <input
                    type="text"
                    value={fields[key]}
                    onChange={(e) => updateField(key, e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Family */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Family Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(
                [
                  ['fatherName', "Father's Name"],
                  ['fatherOccupation', "Father's Occupation"],
                  ['motherName', "Mother's Name"],
                  ['motherOccupation', "Mother's Occupation"],
                  ['siblings', 'Brothers & Sisters'],
                  ['nativePlace', 'Native Place'],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label className="block text-[11px] font-medium text-gray-600 mb-0.5">{label}</label>
                  <input
                    type="text"
                    value={fields[key]}
                    onChange={(e) => updateField(key, e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Contact &amp; Expectations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(
                [
                  ['contactPerson', 'Contact Person'],
                  ['contactPhone', 'Mobile Number'],
                  ['address', 'Residential Address'],
                  ['partnerPreference', 'Partner Preference (Optional)'],
                ] as const
              ).map(([key, label]) => (
                <div key={key} className={key === 'address' || key === 'partnerPreference' ? 'sm:col-span-2' : ''}>
                  <label className="block text-[11px] font-medium text-gray-600 mb-0.5">{label}</label>
                  <input
                    type="text"
                    value={fields[key]}
                    onChange={(e) => updateField(key, e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live A4 Preview */}
        <div className="lg:col-span-6">
          <div
            className="p-4 sm:p-6 rounded-[4px] border-2 shadow-xs text-[11px] leading-relaxed"
            style={{
              backgroundColor: t.bg,
              borderColor: t.primary,
            }}
          >
            <div className="p-4 sm:p-5 border" style={{ borderColor: t.accent }}>
              <div className="text-center mb-4">
                {motto !== 'none' && (
                  <p className="text-[10px] font-bold tracking-wider mb-1" style={{ color: t.accent }}>
                    {MOTTO_TEXT[motto]}
                  </p>
                )}
                <h2 className="text-base font-bold tracking-wide" style={{ color: t.primary }}>
                  MARRIAGE BIODATA
                </h2>
                <div className="w-24 h-0.5 mx-auto mt-1.5" style={{ backgroundColor: t.accent }} />
              </div>

              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wide pb-1 border-b" style={{ color: t.primary, borderColor: t.accent }}>
                    Personal Details
                  </p>
                  {[
                    ['Name', fields.fullName],
                    ['DOB', fields.dob],
                    ['TOB / POB', [fields.tob, fields.pob].filter(Boolean).join(' · ')],
                    ['Height', fields.height],
                    ['Religion/Caste', fields.religionCaste],
                    ['Gotra / Manglik', [fields.gotraRashi, fields.manglik].filter(Boolean).join(' · ')],
                  ]
                    .filter(([, v]) => v.trim())
                    .map(([k, v]) => (
                      <div key={k} className="grid grid-cols-12 gap-1">
                        <span className="col-span-4 font-semibold text-gray-700">{k}</span>
                        <span className="col-span-8 text-gray-900">: {v}</span>
                      </div>
                    ))}
                </div>

                {photoDataUrl && (
                  <div
                    className="w-20 h-24 shrink-0 border p-0.5 bg-white bg-cover bg-center"
                    style={{
                      borderColor: t.accent,
                      backgroundImage: `url(${photoDataUrl})`,
                    }}
                    role="img"
                    aria-label="Uploaded profile portrait preview"
                  />
                )}
              </div>

              <div className="mt-4 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wide pb-1 border-b" style={{ color: t.primary, borderColor: t.accent }}>
                  Education &amp; Career
                </p>
                {[
                  ['Qualification', fields.education],
                  ['Occupation', fields.occupation],
                  ['Annual Income', fields.annualIncome],
                ]
                  .filter(([, v]) => v.trim())
                  .map(([k, v]) => (
                    <div key={k} className="grid grid-cols-12 gap-1">
                      <span className="col-span-4 font-semibold text-gray-700">{k}</span>
                      <span className="col-span-8 text-gray-900">: {v}</span>
                    </div>
                  ))}
              </div>

              <div className="mt-4 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wide pb-1 border-b" style={{ color: t.primary, borderColor: t.accent }}>
                  Family Details
                </p>
                {[
                  ['Father', [fields.fatherName, fields.fatherOccupation].filter(Boolean).join(' — ')],
                  ['Mother', [fields.motherName, fields.motherOccupation].filter(Boolean).join(' — ')],
                  ['Siblings', fields.siblings],
                  ['Native Place', fields.nativePlace],
                ]
                  .filter(([, v]) => v.trim())
                  .map(([k, v]) => (
                    <div key={k} className="grid grid-cols-12 gap-1">
                      <span className="col-span-4 font-semibold text-gray-700">{k}</span>
                      <span className="col-span-8 text-gray-900">: {v}</span>
                    </div>
                  ))}
              </div>

              <div className="mt-4 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wide pb-1 border-b" style={{ color: t.primary, borderColor: t.accent }}>
                  Contact Details
                </p>
                {[
                  ['Contact', [fields.contactPerson, fields.contactPhone].filter(Boolean).join(' · ')],
                  ['Address', fields.address],
                  ['Expectations', fields.partnerPreference],
                ]
                  .filter(([, v]) => v.trim())
                  .map(([k, v]) => (
                    <div key={k} className="grid grid-cols-12 gap-1">
                      <span className="col-span-4 font-semibold text-gray-700">{k}</span>
                      <span className="col-span-8 text-gray-900">: {v}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
