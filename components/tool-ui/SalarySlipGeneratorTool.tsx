'use client';

import React, { useMemo, useState } from 'react';
import { Download, FileSpreadsheet, Info } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

function formatINR(n: number): string {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

function numberToIndianWords(num: number): string {
  const n = Math.round(Math.max(0, num));
  if (n === 0) return 'Zero Rupees Only';
  const ones = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen',
  ];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const twoDigits = (x: number): string => {
    if (x < 20) return ones[x];
    return `${tens[Math.floor(x / 10)]}${x % 10 ? ' ' + ones[x % 10] : ''}`;
  };

  const parts: string[] = [];
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const hundred = Math.floor((n % 1000) / 100);
  const rest = n % 100;

  if (crore) parts.push(`${twoDigits(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (hundred) parts.push(`${ones[hundred]} Hundred`);
  if (rest) parts.push(twoDigits(rest));

  return `${parts.join(' ')} Rupees Only`;
}

export function SalarySlipGeneratorTool() {
  const [companyName, setCompanyName] = useState('Apex Tech Solutions Pvt. Ltd.');
  const [companyAddress, setCompanyAddress] = useState('Cyber City, Phase 2, Gurugram, Haryana - 122002');
  const [payPeriod, setPayPeriod] = useState('March 2026');

  const [empName, setEmpName] = useState('Priya Sharma');
  const [empId, setEmpId] = useState('EMP-1042');
  const [designation, setDesignation] = useState('Senior Software Engineer');
  const [department, setDepartment] = useState('Engineering');
  const [pan, setPan] = useState('ABCDE5678K');
  const [uan, setUan] = useState('101234567890');
  const [paidDays, setPaidDays] = useState<number>(30);
  const [lopDays, setLopDays] = useState<number>(0);

  // Earnings
  const [basic, setBasic] = useState<number>(40000);
  const [hra, setHra] = useState<number>(20000);
  const [specialAllowance, setSpecialAllowance] = useState<number>(15000);
  const [bonus, setBonus] = useState<number>(5000);

  // Deductions
  const [epf, setEpf] = useState<number>(4800);
  const [profTax, setProfTax] = useState<number>(200);
  const [tds, setTds] = useState<number>(3500);
  const [otherDed, setOtherDed] = useState<number>(0);

  const summary = useMemo(() => {
    const grossEarnings = basic + hra + specialAllowance + bonus;
    const totalDeductions = epf + profTax + tds + otherDed;
    const netPay = Math.max(0, grossEarnings - totalDeductions);
    return {
      grossEarnings,
      totalDeductions,
      netPay,
      inWords: numberToIndianWords(netPay),
    };
  }, [basic, hra, specialAllowance, bonus, epf, profTax, tds, otherDed]);

  const handleDownloadPdf = () => {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const m = 14;
    const w = pageW - m * 2;
    let y = 16;

    // Header
    doc.setFillColor(65, 79, 168);
    doc.rect(m, y, w, 24, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(companyName || 'Company Name', pageW / 2, y + 9, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(companyAddress || '', pageW / 2, y + 15, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(`PAYSLIP FOR THE MONTH OF ${payPeriod.toUpperCase()}`, pageW / 2, y + 21, { align: 'center' });

    y += 30;
    doc.setTextColor(25, 25, 35);
    doc.setDrawColor(210, 214, 224);
    doc.rect(m, y, w, 30);

    const leftRows = [
      ['Employee Name', empName],
      ['Employee ID', empId],
      ['Designation', designation],
      ['Department', department],
    ];
    const rightRows = [
      ['PAN Number', pan],
      ['UAN / PF No.', uan],
      ['Paid Days', String(paidDays)],
      ['LOP Days', String(lopDays)],
    ];

    doc.setFontSize(8.5);
    leftRows.forEach(([k, v], i) => {
      const ry = y + 6.5 + i * 6.5;
      doc.setFont('helvetica', 'bold');
      doc.text(`${k}:`, m + 4, ry);
      doc.setFont('helvetica', 'normal');
      doc.text(v || '-', m + 36, ry);
    });
    rightRows.forEach(([k, v], i) => {
      const ry = y + 6.5 + i * 6.5;
      doc.setFont('helvetica', 'bold');
      doc.text(`${k}:`, pageW / 2 + 4, ry);
      doc.setFont('helvetica', 'normal');
      doc.text(v || '-', pageW / 2 + 34, ry);
    });

    y += 38;

    // Earnings vs Deductions Table
    const halfW = w / 2;
    doc.setFillColor(238, 241, 251);
    doc.rect(m, y, w, 8, 'F');
    doc.rect(m, y, w, 46);
    doc.line(m + halfW, y, m + halfW, y + 46);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(65, 79, 168);
    doc.text('EARNINGS', m + 4, y + 5.5);
    doc.text('AMOUNT (Rs.)', m + halfW - 4, y + 5.5, { align: 'right' });
    doc.text('DEDUCTIONS', m + halfW + 4, y + 5.5);
    doc.text('AMOUNT (Rs.)', m + w - 4, y + 5.5, { align: 'right' });

    const earningsList = [
      ['Basic Salary', basic],
      ['House Rent Allowance (HRA)', hra],
      ['Special / Conveyance Allowance', specialAllowance],
      ['Bonus / Performance Pay', bonus],
    ] as const;
    const dedList = [
      ['Provident Fund (EPF)', epf],
      ['Professional Tax', profTax],
      ['Income Tax (TDS)', tds],
      ['Other Deductions', otherDed],
    ] as const;

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 30, 40);
    doc.setFontSize(8.5);
    earningsList.forEach(([label, val], idx) => {
      const ry = y + 14 + idx * 7;
      doc.text(label, m + 4, ry);
      doc.text(val.toLocaleString('en-IN'), m + halfW - 4, ry, { align: 'right' });
    });
    dedList.forEach(([label, val], idx) => {
      const ry = y + 14 + idx * 7;
      doc.text(label, m + halfW + 4, ry);
      doc.text(val.toLocaleString('en-IN'), m + w - 4, ry, { align: 'right' });
    });

    // Totals Row
    doc.setFillColor(245, 247, 252);
    doc.rect(m, y + 38, w, 8, 'F');
    doc.line(m, y + 38, m + w, y + 38);
    doc.line(m + halfW, y + 38, m + halfW, y + 46);
    doc.setFont('helvetica', 'bold');
    doc.text('Gross Earnings', m + 4, y + 43.5);
    doc.text(`Rs. ${summary.grossEarnings.toLocaleString('en-IN')}`, m + halfW - 4, y + 43.5, { align: 'right' });
    doc.text('Total Deductions', m + halfW + 4, y + 43.5);
    doc.text(`Rs. ${summary.totalDeductions.toLocaleString('en-IN')}`, m + w - 4, y + 43.5, { align: 'right' });

    y += 54;

    // Net Pay Highlight Box
    doc.setFillColor(236, 253, 245);
    doc.setDrawColor(16, 185, 129);
    doc.rect(m, y, w, 18, 'FD');
    doc.setTextColor(6, 95, 70);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(`NET PAYABLE SALARY: Rs. ${summary.netPay.toLocaleString('en-IN')}/-`, m + 5, y + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(`In Words: ${summary.inWords}`, m + 5, y + 14);

    y += 30;
    doc.setTextColor(120, 125, 135);
    doc.setFontSize(8);
    doc.text('This is a computer-generated payslip and does not require a physical signature.', pageW / 2, y, {
      align: 'center',
    });

    doc.save(`Salary_Slip_${empName.replace(/\s+/g, '_')}_${payPeriod.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      {/* Company & Employee Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-3.5 rounded-[4px] bg-gray-50 border border-gray-200 space-y-2.5">
          <div className="text-xs font-bold text-[#414FA8] uppercase">Company &amp; Pay Period</div>
          <input
            type="text"
            placeholder="Company Name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs"
          />
          <input
            type="text"
            placeholder="Company Address"
            value={companyAddress}
            onChange={(e) => setCompanyAddress(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs"
          />
          <div className="grid grid-cols-3 gap-2">
            <input
              type="text"
              placeholder="Pay Month"
              value={payPeriod}
              onChange={(e) => setPayPeriod(e.target.value)}
              className="bg-white border border-gray-300 rounded px-2 py-1.5 text-xs"
            />
            <input
              type="number"
              placeholder="Paid Days"
              value={paidDays}
              onChange={(e) => setPaidDays(Math.max(0, Math.min(31, Number(e.target.value) || 0)))}
              className="bg-white border border-gray-300 rounded px-2 py-1.5 text-xs"
            />
            <input
              type="number"
              placeholder="LOP Days"
              value={lopDays}
              onChange={(e) => setLopDays(Math.max(0, Math.min(31, Number(e.target.value) || 0)))}
              className="bg-white border border-gray-300 rounded px-2 py-1.5 text-xs"
            />
          </div>
        </div>

        <div className="p-3.5 rounded-[4px] bg-gray-50 border border-gray-200 space-y-2.5">
          <div className="text-xs font-bold text-gray-800 uppercase">Employee Details</div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Employee Name"
              value={empName}
              onChange={(e) => setEmpName(e.target.value)}
              className="bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              placeholder="Employee ID"
              value={empId}
              onChange={(e) => setEmpId(e.target.value)}
              className="bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              placeholder="Designation"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              placeholder="PAN"
              value={pan}
              onChange={(e) => setPan(e.target.value.toUpperCase())}
              className="bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs uppercase"
            />
            <input
              type="text"
              placeholder="UAN / PF No."
              value={uan}
              onChange={(e) => setUan(e.target.value)}
              className="bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Earnings & Deductions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-gray-200 rounded-[4px] p-4 space-y-2.5">
          <div className="text-xs font-bold text-emerald-700 uppercase">Monthly Earnings (₹)</div>
          {[
            { label: 'Basic Salary', val: basic, set: setBasic },
            { label: 'HRA (House Rent Allowance)', val: hra, set: setHra },
            { label: 'Special / Conveyance Allowance', val: specialAllowance, set: setSpecialAllowance },
            { label: 'Bonus / Variable Pay', val: bonus, set: setBonus },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-2 text-xs">
              <span className="text-gray-700">{row.label}</span>
              <input
                type="number"
                min={0}
                step={500}
                value={row.val}
                onChange={(e) => row.set(Math.max(0, Number(e.target.value) || 0))}
                className="w-28 border border-gray-300 rounded px-2 py-1 text-right font-bold"
              />
            </div>
          ))}
        </div>

        <div className="border border-gray-200 rounded-[4px] p-4 space-y-2.5">
          <div className="text-xs font-bold text-rose-700 uppercase">Monthly Deductions (₹)</div>
          {[
            { label: 'Employee EPF (PF)', val: epf, set: setEpf },
            { label: 'Professional Tax', val: profTax, set: setProfTax },
            { label: 'Income Tax (TDS)', val: tds, set: setTds },
            { label: 'Other Deductions', val: otherDed, set: setOtherDed },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-2 text-xs">
              <span className="text-gray-700">{row.label}</span>
              <input
                type="number"
                min={0}
                step={100}
                value={row.val}
                onChange={(e) => row.set(Math.max(0, Number(e.target.value) || 0))}
                className="w-28 border border-gray-300 rounded px-2 py-1 text-right font-bold"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Net Summary & Download */}
      <div className="bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <div className="text-[11px] font-bold uppercase text-gray-500 flex items-center justify-center sm:justify-start gap-1">
            <FileSpreadsheet className="h-3.5 w-3.5 text-[#414FA8]" />
            Net Take-Home Pay ({payPeriod})
          </div>
          <div className="text-2xl font-extrabold text-[#414FA8] tabular-nums">
            {formatINR(summary.netPay)}
          </div>
          <div className="text-[11px] text-gray-600">
            Gross: <strong>{formatINR(summary.grossEarnings)}</strong> − Deductions:{' '}
            <strong>{formatINR(summary.totalDeductions)}</strong> • {summary.inWords}
          </div>
        </div>
        <button
          type="button"
          onClick={handleDownloadPdf}
          className="px-5 py-2.5 rounded-[4px] bg-[#414FA8] hover:bg-[#333F8C] text-white text-xs font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <Download className="h-4 w-4" />
          Download Salary Slip PDF
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
        <WhatsAppShareButton
          title="Free Monthly Salary Slip PDF Generator - SizeSnap"
          message="Create clean corporate Indian Salary Slips (Payslips) with EPF, TDS & Amount in Words as A4 PDF free:"
          showCopyLink
        />
        <span className="text-[11px] text-gray-500 flex items-center gap-1">
          <Info className="h-3.5 w-3.5 text-gray-400" />
          For small businesses, HR teams &amp; startups. Zero server storage.
        </span>
      </div>
    </div>
  );
}
