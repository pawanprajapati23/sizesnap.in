'use client';

import React, { useMemo, useState } from 'react';
import { Download, Receipt, AlertCircle, Info } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function getMonthRange(startYm: string, endYm: string): Array<{ label: string; receiptNo: number }> {
  const [sy, sm] = startYm.split('-').map(Number);
  const [ey, em] = endYm.split('-').map(Number);
  if (!sy || !sm || !ey || !em) return [];
  const results: Array<{ label: string; receiptNo: number }> = [];
  let y = sy;
  let m = sm;
  let count = 0;
  while ((y < ey || (y === ey && m <= em)) && count < 24) {
    count++;
    results.push({ label: `${MONTHS[m - 1]} ${y}`, receiptNo: count });
    m++;
    if (m > 12) {
      m = 1;
      y++;
    }
  }
  return results;
}

export function RentReceiptGeneratorTool() {
  const [tenantName, setTenantName] = useState('Amit Kumar');
  const [landlordName, setLandlordName] = useState('Suresh Chandra Gupta');
  const [landlordPan, setLandlordPan] = useState('ABCDE1234F');
  const [propertyAddress, setPropertyAddress] = useState('Flat 304, Shanti Residency, Indirapuram, Ghaziabad, UP - 201014');
  const [monthlyRent, setMonthlyRent] = useState<number>(18000);
  const [paymentMode, setPaymentMode] = useState<'UPI / Bank Transfer' | 'Cash' | 'Cheque'>('UPI / Bank Transfer');
  const [fromMonth, setFromMonth] = useState('2026-04');
  const [toMonth, setToMonth] = useState('2026-09');

  const receipts = useMemo(() => getMonthRange(fromMonth, toMonth), [fromMonth, toMonth]);
  const totalRent = monthlyRent * receipts.length;
  const annualizedRent = monthlyRent * 12;
  const panRequired = annualizedRent > 100000;

  const handleDownloadPdf = () => {
    if (receipts.length === 0) return;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const boxH = 82;
    const marginX = 14;
    const boxW = pageW - marginX * 2;

    receipts.forEach((rec, index) => {
      const slot = index % 3;
      if (index > 0 && slot === 0) {
        doc.addPage();
      }
      const topY = 14 + slot * (boxH + 9);

      // Outer Border
      doc.setDrawColor(65, 79, 168);
      doc.setLineWidth(0.5);
      doc.rect(marginX, topY, boxW, boxH);

      // Header Strip
      doc.setFillColor(238, 241, 251);
      doc.rect(marginX, topY, boxW, 12, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(65, 79, 168);
      doc.text('RENT RECEIPT', marginX + 5, topY + 8);
      doc.setFontSize(8.5);
      doc.setTextColor(60, 65, 80);
      doc.text(`Receipt No: RR-${String(rec.receiptNo).padStart(3, '0')}   |   Period: ${rec.label}`, marginX + boxW - 5, topY + 8, {
        align: 'right',
      });

      // Body Statement
      doc.setTextColor(25, 25, 35);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      const bodyText = `Received a sum of Rs. ${monthlyRent.toLocaleString('en-IN')}/- via ${paymentMode} from Mr./Ms. ${
        tenantName || '__________________'
      } towards monthly house rent for the month of ${rec.label} for the residential property situated at: ${
        propertyAddress || '________________________________________'
      }.`;
      const wrapped = doc.splitTextToSize(bodyText, boxW - 10);
      doc.text(wrapped, marginX + 5, topY + 21);

      // Footer info + Revenue Stamp Box
      const footY = topY + 54;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.text(`Landlord Name: ${landlordName || '__________________'}`, marginX + 5, footY);
      doc.setFont('helvetica', 'normal');
      doc.text(
        `Landlord PAN: ${landlordPan.trim() ? landlordPan.trim().toUpperCase() : 'Not Provided'}`,
        marginX + 5,
        footY + 6
      );
      doc.text(`Amount Paid: Rs. ${monthlyRent.toLocaleString('en-IN')}/-`, marginX + 5, footY + 12);

      // Revenue Stamp Box on Right
      const stampX = marginX + boxW - 36;
      const stampY = topY + 48;
      doc.setDrawColor(160, 165, 180);
      doc.setLineDashPattern([1.5, 1.5], 0);
      doc.rect(stampX, stampY, 30, 18);
      doc.setLineDashPattern([], 0);
      doc.setFontSize(7);
      doc.setTextColor(120, 125, 135);
      doc.text('Affix Rs. 1', stampX + 15, stampY + 8, { align: 'center' });
      doc.text('Revenue Stamp', stampX + 15, stampY + 12.5, { align: 'center' });

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(40, 45, 60);
      doc.text('Landlord Signature', stampX + 15, stampY + 24, { align: 'center' });
    });

    doc.save(`HRA_Rent_Receipts_${fromMonth}_to_${toMonth}.pdf`);
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Tenant / Employee Name</label>
              <input
                type="text"
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
                className="w-full border border-gray-300 rounded-[4px] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Monthly Rent (₹)</label>
              <input
                type="number"
                min={500}
                step={500}
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Math.max(500, Number(e.target.value) || 500))}
                className="w-full border border-gray-300 rounded-[4px] px-3 py-2 text-xs font-bold text-[#414FA8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Landlord Name</label>
              <input
                type="text"
                value={landlordName}
                onChange={(e) => setLandlordName(e.target.value)}
                className="w-full border border-gray-300 rounded-[4px] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">
                Landlord PAN {panRequired && <span className="text-rose-600">(Mandatory &gt;₹1L/yr)</span>}
              </label>
              <input
                type="text"
                maxLength={10}
                placeholder="ABCDE1234F"
                value={landlordPan}
                onChange={(e) => setLandlordPan(e.target.value.toUpperCase())}
                className="w-full border border-gray-300 rounded-[4px] px-3 py-2 text-xs uppercase"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-800 block mb-1">Rented Property Full Address</label>
            <textarea
              rows={2}
              value={propertyAddress}
              onChange={(e) => setPropertyAddress(e.target.value)}
              className="w-full border border-gray-300 rounded-[4px] px-3 py-2 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">From Month</label>
              <input
                type="month"
                value={fromMonth}
                onChange={(e) => setFromMonth(e.target.value)}
                className="w-full border border-gray-300 rounded-[4px] px-2.5 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">To Month</label>
              <input
                type="month"
                value={toMonth}
                onChange={(e) => setToMonth(e.target.value)}
                className="w-full border border-gray-300 rounded-[4px] px-2.5 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Payment Mode</label>
              <select
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value as typeof paymentMode)}
                className="w-full border border-gray-300 rounded-[4px] px-2.5 py-2 text-xs bg-white"
              >
                <option value="UPI / Bank Transfer">UPI / Bank Transfer</option>
                <option value="Cash">Cash</option>
                <option value="Cheque">Cheque</option>
              </select>
            </div>
          </div>
        </div>

        {/* Live Preview & Download */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-4 space-y-4">
          <div className="bg-white border-2 border-[#414FA8]/30 rounded-[4px] p-3.5 space-y-2 text-xs">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
              <span className="font-extrabold text-[#414FA8] flex items-center gap-1">
                <Receipt className="h-3.5 w-3.5" />
                RENT RECEIPT PREVIEW
              </span>
              <span className="text-[10px] font-bold text-gray-500">
                {receipts[0]?.label || 'Select Months'}
              </span>
            </div>
            <p className="text-[11px] text-gray-700 leading-relaxed">
              Received <strong>₹{monthlyRent.toLocaleString('en-IN')}</strong> via {paymentMode} from{' '}
              <strong>{tenantName || 'Tenant'}</strong> towards rent for{' '}
              <strong>{receipts[0]?.label || 'Month'}</strong> at {propertyAddress || 'Property Address'}.
            </p>
            <div className="flex items-end justify-between pt-2 border-t border-gray-100 text-[10px] text-gray-600">
              <div>
                <div>Landlord: <strong>{landlordName || '—'}</strong></div>
                <div>PAN: <strong>{landlordPan || '—'}</strong></div>
              </div>
              <div className="border border-dashed border-gray-400 px-2 py-1 text-center text-[9px] text-gray-500">
                ₹1 Revenue Stamp
              </div>
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">Receipts Generated</span>
              <span className="font-bold text-gray-900">{receipts.length} Monthly Receipts</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Rent Proof</span>
              <span className="font-extrabold text-[#414FA8]">₹{totalRent.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {panRequired && !landlordPan.trim() && (
            <div className="p-2.5 rounded bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-1.5">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <span>Annual rent exceeds ₹1,00,000. Income Tax rules require Landlord PAN for HRA proof.</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={receipts.length === 0}
            className="w-full py-2.5 px-4 rounded-[4px] bg-[#414FA8] hover:bg-[#333F8C] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            Download {receipts.length} Rent Receipts (A4 PDF)
          </button>

          <WhatsAppShareButton
            title="Free HRA Rent Receipt Generator PDF - SizeSnap"
            message="Generate ready-to-print monthly HRA Rent Receipts with Revenue Stamp box in 10 seconds:"
            showCopyLink
          />
        </div>
      </div>

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          HRA Tip: 3 receipts fit cleanly per A4 page. Affix a ₹1 revenue stamp if paying rent above ₹5,000 in cash, and get your landlord&apos;s signature before uploading to your HR portal.
        </span>
      </p>
    </div>
  );
}
