'use client';

import React, { useState } from 'react';
import { Download, Briefcase, Heart, Info } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

export function ResumeBiodataMakerTool() {
  const [mode, setMode] = useState<'resume' | 'biodata'>('resume');

  // ATS Resume state
  const [fullName, setFullName] = useState('Aarav Verma');
  const [headline, setHeadline] = useState('Full-Stack Software Developer');
  const [email, setEmail] = useState('aarav.verma@email.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [location, setLocation] = useState('Bengaluru, Karnataka');
  const [linkedin, setLinkedin] = useState('linkedin.com/in/aaravverma');
  const [summary, setSummary] = useState(
    'Results-driven software engineer with 2+ years of experience building responsive web applications using React, Next.js, Node.js, and SQL databases.'
  );
  const [skills, setSkills] = useState('JavaScript, TypeScript, React, Next.js, Node.js, Tailwind CSS, Git, SQL');
  const [experience, setExperience] = useState(
    'Software Engineer | TechNova Solutions (2024 – Present)\n• Built customer-facing dashboards reducing page load times by 35%.\n• Collaborated with product and QA teams to launch 12+ features on schedule.'
  );
  const [education, setEducation] = useState(
    'B.Tech in Computer Science & Engineering — AKTU Lucknow (2020 – 2024) | CGPA: 8.4/10'
  );
  const [projects, setProjects] = useState(
    'E-Commerce Analytics Portal — Built full-stack inventory & GST invoice dashboard with React & Express.'
  );

  // Indian Marriage Biodata state
  const [bioName, setBioName] = useState('Rohan Sharma');
  const [bioDob, setBioDob] = useState('15 August 1998');
  const [bioTob, setBioTob] = useState('09:30 AM');
  const [bioPob, setBioPob] = useState('Jaipur, Rajasthan');
  const [bioHeight, setBioHeight] = useState("5' 10\"");
  const [bioReligion, setBioReligion] = useState('Hindu / Brahmin (Bhardwaj Gotra)');
  const [bioEducation, setBioEducation] = useState('B.Tech (IIT Roorkee), MBA');
  const [bioOccupation, setBioOccupation] = useState('Senior Product Manager at Leading MNC, Bengaluru');
  const [bioFather, setBioFather] = useState('Shri Rajesh Sharma (Senior Manager, SBI)');
  const [bioMother, setBioMother] = useState('Smt. Sunita Sharma (Homemaker)');
  const [bioSiblings, setBioSiblings] = useState('1 Younger Sister (Married, Software Engineer)');
  const [bioContact, setBioContact] = useState('+91 98765 43210 | Civil Lines, Jaipur, Rajasthan');

  const downloadResumePdf = () => {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const m = 16;
    const w = pageW - m * 2;
    let y = 18;

    // Name & Contact Header (ATS-friendly single-column)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(25, 32, 56);
    doc.text(fullName || 'Your Name', m, y);
    y += 6.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(65, 79, 168);
    doc.text(headline || '', m, y);
    y += 5.5;

    doc.setFontSize(9);
    doc.setTextColor(80, 85, 95);
    const contactLine = [phone, email, location, linkedin].filter(Boolean).join('  |  ');
    doc.text(doc.splitTextToSize(contactLine, w), m, y);
    y += 7;

    const addSection = (title: string, body: string) => {
      if (!body.trim()) return;
      doc.setDrawColor(65, 79, 168);
      doc.setLineWidth(0.4);
      doc.line(m, y, pageW - m, y);
      y += 5.5;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(65, 79, 168);
      doc.text(title.toUpperCase(), m, y);
      y += 5.5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(35, 35, 45);
      const lines = doc.splitTextToSize(body, w);
      doc.text(lines, m, y);
      y += lines.length * 4.8 + 5;
    };

    addSection('Professional Summary', summary);
    addSection('Technical & Core Skills', skills);
    addSection('Work Experience', experience);
    addSection('Key Projects', projects);
    addSection('Education', education);

    doc.save(`${(fullName || 'ATS_Resume').replace(/\s+/g, '_')}_Resume.pdf`);
  };

  const downloadBiodataPdf = () => {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();

    // Decorative Double Border
    doc.setDrawColor(148, 36, 56);
    doc.setLineWidth(1.2);
    doc.rect(10, 10, pageW - 20, pageH - 20);
    doc.setLineWidth(0.35);
    doc.rect(13, 13, pageW - 26, pageH - 26);

    let y = 26;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(148, 36, 56);
    doc.text('|| SHREE GANESHAYA NAMAH ||', pageW / 2, y, { align: 'center' });

    y += 10;
    doc.setFontSize(20);
    doc.setTextColor(35, 25, 30);
    doc.text('MARRIAGE BIODATA', pageW / 2, y, { align: 'center' });

    y += 4;
    doc.setDrawColor(148, 36, 56);
    doc.line(60, y, pageW - 60, y);

    const drawGroup = (heading: string, rows: Array<[string, string]>) => {
      y += 11;
      doc.setFillColor(253, 242, 244);
      doc.rect(20, y - 5.5, pageW - 40, 8, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(148, 36, 56);
      doc.text(heading.toUpperCase(), 24, y);
      y += 7;

      doc.setFontSize(10);
      rows.forEach(([label, val]) => {
        if (!val.trim()) return;
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(55, 55, 65);
        doc.text(label, 24, y);
        doc.text(':', 72, y);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(25, 25, 30);
        const wrapped = doc.splitTextToSize(val, pageW - 98);
        doc.text(wrapped, 77, y);
        y += Math.max(7, wrapped.length * 5.2 + 2);
      });
    };

    drawGroup('Personal Details', [
      ['Full Name', bioName],
      ['Date of Birth', bioDob],
      ['Time of Birth', bioTob],
      ['Place of Birth', bioPob],
      ['Height', bioHeight],
      ['Religion / Gotra', bioReligion],
      ['Education', bioEducation],
      ['Occupation', bioOccupation],
    ]);

    drawGroup('Family Details', [
      ["Father's Name", bioFather],
      ["Mother's Name", bioMother],
      ['Siblings', bioSiblings],
    ]);

    drawGroup('Contact Details', [['Contact & Address', bioContact]]);

    doc.save(`${(bioName || 'Marriage_Biodata').replace(/\s+/g, '_')}_Biodata.pdf`);
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="inline-flex rounded-[4px] border border-gray-200 bg-gray-50 p-1">
          <button
            type="button"
            onClick={() => setMode('resume')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-[3px] inline-flex items-center gap-1.5 cursor-pointer ${
              mode === 'resume' ? 'bg-[#414FA8] text-white' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            ATS Resume / CV Maker
          </button>
          <button
            type="button"
            onClick={() => setMode('biodata')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-[3px] inline-flex items-center gap-1.5 cursor-pointer ${
              mode === 'biodata' ? 'bg-rose-700 text-white' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Heart className="h-3.5 w-3.5" />
            Indian Marriage Biodata
          </button>
        </div>
      </div>

      {mode === 'resume' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">Job Title / Headline</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">City / Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">LinkedIn / Portfolio</label>
              <input
                type="text"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">Professional Summary</label>
              <textarea
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">Skills (Comma-separated)</label>
              <textarea
                rows={3}
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">Work Experience / Internships</label>
              <textarea
                rows={4}
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">Education &amp; Projects</label>
              <textarea
                rows={2}
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs mb-2"
              />
              <textarea
                rows={2}
                value={projects}
                onChange={(e) => setProjects(e.target.value)}
                placeholder="Key Projects"
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={downloadResumePdf}
            className="w-full sm:w-auto px-6 py-2.5 rounded-[4px] bg-[#414FA8] hover:bg-[#333F8C] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download ATS-Friendly Resume PDF
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { label: 'Full Name', val: bioName, set: setBioName },
              { label: 'Date of Birth', val: bioDob, set: setBioDob },
              { label: 'Time of Birth', val: bioTob, set: setBioTob },
              { label: 'Place of Birth', val: bioPob, set: setBioPob },
              { label: 'Height', val: bioHeight, set: setBioHeight },
              { label: 'Religion / Caste / Gotra', val: bioReligion, set: setBioReligion },
              { label: 'Highest Education', val: bioEducation, set: setBioEducation },
              { label: 'Occupation & Work City', val: bioOccupation, set: setBioOccupation },
              { label: "Father's Name & Occupation", val: bioFather, set: setBioFather },
              { label: "Mother's Name & Occupation", val: bioMother, set: setBioMother },
              { label: 'Siblings', val: bioSiblings, set: setBioSiblings },
              { label: 'Contact Number & Address', val: bioContact, set: setBioContact },
            ].map((field) => (
              <div key={field.label}>
                <label className="text-[11px] font-bold text-gray-700 block mb-1">{field.label}</label>
                <input
                  type="text"
                  value={field.val}
                  onChange={(e) => field.set(e.target.value)}
                  className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={downloadBiodataPdf}
            className="w-full sm:w-auto px-6 py-2.5 rounded-[4px] bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download Marriage Biodata PDF
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
        <WhatsAppShareButton
          title="Free ATS Resume & Indian Marriage Biodata PDF Maker - SizeSnap"
          message="Create clean ATS-friendly Resumes or framed Indian Marriage Biodata PDFs free without watermark:"
          showCopyLink
        />
        <span className="text-[11px] text-gray-500 flex items-center gap-1">
          <Info className="h-3.5 w-3.5 text-gray-400" />
          Zero watermarks, zero sign-up. Generated locally in your browser.
        </span>
      </div>
    </div>
  );
}
