'use client';

import React, { useMemo, useState } from 'react';
import { Download, Plus, Trash2, QrCode, FileText, Info } from 'lucide-react';
import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

interface LineItem {
  id: number;
  description: string;
  hsn: string;
  qty: number;
  rate: number;
  gstRate: number;
}

function formatINR(n: number): string {
  return `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatRsPdf(n: number): string {
  return `Rs. ${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function GstInvoiceGeneratorTool() {
  const [sellerName, setSellerName] = useState('Sharma Digital & Electronics');
  const [sellerGstin, setSellerGstin] = useState('09ABCDE1234F1Z5');
  const [sellerAddress, setSellerAddress] = useState('Shop 12, Main Market, Sector 18, Noida, UP - 201301');
  const [sellerPhone, setSellerPhone] = useState('+91 98765 43210');

  const [clientName, setClientName] = useState('Rahul Verma Enterprises');
  const [clientGstin, setClientGstin] = useState('');
  const [clientAddress, setClientAddress] = useState('45 Civil Lines, Lucknow, UP - 226001');

  const [invoiceNumber, setInvoiceNumber] = useState('INV-2026-001');
  const [invoiceDate, setInvoiceDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [supplyType, setSupplyType] = useState<'intrastate' | 'interstate'>('intrastate');
  const [upiId, setUpiId] = useState('');
  const [notes, setNotes] = useState('Thank you for your business! Goods once sold will not be returned.');

  const [items, setItems] = useState<LineItem[]>([
    { id: 1, description: 'Website Design & Development Services', hsn: '998314', qty: 1, rate: 15000, gstRate: 18 },
    { id: 2, description: 'Domain & Annual Maintenance Support', hsn: '998315', qty: 1, rate: 3000, gstRate: 18 },
  ]);
  const [isGenerating, setIsGenerating] = useState(false);

  const totals = useMemo(() => {
    const computedItems = items.map((item) => {
      const taxable = item.qty * item.rate;
      const taxAmt = (taxable * item.gstRate) / 100;
      return { ...item, taxable, taxAmt, total: taxable + taxAmt };
    });
    const subtotal = computedItems.reduce((sum, item) => sum + item.taxable, 0);
    const totalGst = computedItems.reduce((sum, item) => sum + item.taxAmt, 0);
    const grandTotal = subtotal + totalGst;
    return {
      computedItems,
      subtotal,
      cgst: supplyType === 'intrastate' ? totalGst / 2 : 0,
      sgst: supplyType === 'intrastate' ? totalGst / 2 : 0,
      igst: supplyType === 'interstate' ? totalGst : 0,
      totalGst,
      grandTotal,
    };
  }, [items, supplyType]);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), description: 'New Item / Service', hsn: '', qty: 1, rate: 1000, gstRate: 18 },
    ]);
  };

  const updateItem = (id: number, patch: Partial<LineItem>) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const removeItem = (id: number) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((it) => it.id !== id) : prev));
  };

  const handleDownloadPdf = async () => {
    setIsGenerating(true);
    try {
      const doc = new jsPDF({ unit: 'mm', format: 'a4' });
      const pageW = doc.internal.pageSize.getWidth();
      let y = 16;

      // Top Header Banner
      doc.setFillColor(65, 79, 168);
      doc.rect(0, 0, pageW, 28, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.text('TAX INVOICE', 14, 13);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text(`Invoice No: ${invoiceNumber}`, pageW - 14, 11, { align: 'right' });
      doc.text(`Date: ${invoiceDate}`, pageW - 14, 17, { align: 'right' });
      doc.text(supplyType === 'intrastate' ? 'Tax Type: CGST + SGST' : 'Tax Type: IGST', pageW - 14, 23, {
        align: 'right',
      });

      y = 38;
      doc.setTextColor(20, 20, 30);

      // Seller & Buyer Columns
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('FROM (SELLER):', 14, y);
      doc.text('BILL TO (CLIENT):', 112, y);

      y += 5.5;
      doc.setFontSize(11);
      doc.text(sellerName || 'Business Name', 14, y);
      doc.text(clientName || 'Client Name', 112, y);

      y += 5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      const sellerLines = doc.splitTextToSize(
        `${sellerAddress}${sellerPhone ? `\nPhone: ${sellerPhone}` : ''}${sellerGstin ? `\nGSTIN: ${sellerGstin}` : ''}`,
        88
      );
      const clientLines = doc.splitTextToSize(
        `${clientAddress}${clientGstin ? `\nGSTIN: ${clientGstin}` : ''}`,
        84
      );
      doc.text(sellerLines, 14, y);
      doc.text(clientLines, 112, y);

      y += Math.max(sellerLines.length, clientLines.length) * 4.5 + 8;

      // Table Header
      doc.setFillColor(238, 241, 251);
      doc.rect(14, y, pageW - 28, 8, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(40, 45, 70);
      doc.text('#', 16, y + 5.5);
      doc.text('Item / Description', 23, y + 5.5);
      doc.text('HSN/SAC', 98, y + 5.5);
      doc.text('Qty', 120, y + 5.5, { align: 'right' });
      doc.text('Rate', 144, y + 5.5, { align: 'right' });
      doc.text('GST%', 160, y + 5.5, { align: 'right' });
      doc.text('Total', pageW - 16, y + 5.5, { align: 'right' });

      y += 12;
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(30, 30, 35);

      totals.computedItems.forEach((it, idx) => {
        if (y > 240) {
          doc.addPage();
          y = 20;
        }
        const descLines = doc.splitTextToSize(it.description || '-', 72);
        doc.text(String(idx + 1), 16, y);
        doc.text(descLines, 23, y);
        doc.text(it.hsn || '-', 98, y);
        doc.text(String(it.qty), 120, y, { align: 'right' });
        doc.text(it.rate.toLocaleString('en-IN', { minimumFractionDigits: 2 }), 144, y, { align: 'right' });
        doc.text(`${it.gstRate}%`, 160, y, { align: 'right' });
        doc.text(it.total.toLocaleString('en-IN', { minimumFractionDigits: 2 }), pageW - 16, y, {
          align: 'right',
        });

        const rowH = Math.max(6, descLines.length * 4.5 + 2);
        doc.setDrawColor(230, 232, 240);
        doc.line(14, y + rowH - 2, pageW - 14, y + rowH - 2);
        y += rowH + 2;
      });

      y += 4;
      const summaryStartY = y;

      // Optional UPI QR Code on Left
      if (upiId.trim()) {
        const upiUri = `upi://pay?pa=${encodeURIComponent(upiId.trim())}&pn=${encodeURIComponent(
          sellerName.trim() || 'Merchant'
        )}&am=${totals.grandTotal.toFixed(2)}&cu=INR&tn=${encodeURIComponent(invoiceNumber)}`;
        const qrDataUrl = await QRCode.toDataURL(upiUri, { width: 220, margin: 1 });
        doc.addImage(qrDataUrl, 'PNG', 14, summaryStartY, 34, 34);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.text('Scan & Pay via UPI', 14, summaryStartY + 38);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.text(`UPI ID: ${upiId.trim()}`, 14, summaryStartY + 42);
      }

      // Totals Box on Right
      const rightLabelX = 128;
      const rightValX = pageW - 16;
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text('Taxable Subtotal:', rightLabelX, y + 4);
      doc.text(formatRsPdf(totals.subtotal), rightValX, y + 4, { align: 'right' });
      y += 6.5;

      if (supplyType === 'intrastate') {
        doc.text('CGST:', rightLabelX, y + 4);
        doc.text(formatRsPdf(totals.cgst), rightValX, y + 4, { align: 'right' });
        y += 6.5;
        doc.text('SGST:', rightLabelX, y + 4);
        doc.text(formatRsPdf(totals.sgst), rightValX, y + 4, { align: 'right' });
        y += 6.5;
      } else {
        doc.text('IGST:', rightLabelX, y + 4);
        doc.text(formatRsPdf(totals.igst), rightValX, y + 4, { align: 'right' });
        y += 6.5;
      }

      doc.setFillColor(65, 79, 168);
      doc.rect(124, y + 1, pageW - 138, 9, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.text('GRAND TOTAL:', 128, y + 7);
      doc.text(formatRsPdf(totals.grandTotal), rightValX, y + 7, { align: 'right' });

      y = Math.max(y + 22, summaryStartY + 50);
      doc.setTextColor(80, 80, 90);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      if (notes.trim()) {
        doc.text('Terms & Notes:', 14, y);
        doc.setFont('helvetica', 'normal');
        const noteLines = doc.splitTextToSize(notes, 115);
        doc.text(noteLines, 14, y + 4.5);
      }

      // Signature Block
      doc.setDrawColor(160, 165, 180);
      doc.line(pageW - 68, y + 14, pageW - 14, y + 14);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text('Authorized Signatory', pageW - 41, y + 19, { align: 'center' });

      doc.save(`${invoiceNumber.replace(/[^a-zA-Z0-9-_]/g, '_')}.pdf`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      {/* Invoice Meta */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-4 border-b border-gray-100">
        <div>
          <label className="text-[11px] font-bold text-gray-700 block mb-1">Invoice Number</label>
          <input
            type="text"
            value={invoiceNumber}
            onChange={(e) => setInvoiceNumber(e.target.value)}
            className="w-full border border-gray-300 rounded-[4px] px-2.5 py-1.5 text-xs font-semibold"
          />
        </div>
        <div>
          <label className="text-[11px] font-bold text-gray-700 block mb-1">Invoice Date</label>
          <input
            type="date"
            value={invoiceDate}
            onChange={(e) => setInvoiceDate(e.target.value)}
            className="w-full border border-gray-300 rounded-[4px] px-2.5 py-1.5 text-xs font-semibold"
          />
        </div>
        <div>
          <label className="text-[11px] font-bold text-gray-700 block mb-1">GST Supply Type</label>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setSupplyType('intrastate')}
              className={`py-1.5 text-[11px] font-bold rounded-[4px] border cursor-pointer ${
                supplyType === 'intrastate'
                  ? 'bg-[#414FA8] text-white border-[#414FA8]'
                  : 'bg-gray-50 text-gray-700 border-gray-200'
              }`}
            >
              CGST + SGST
            </button>
            <button
              type="button"
              onClick={() => setSupplyType('interstate')}
              className={`py-1.5 text-[11px] font-bold rounded-[4px] border cursor-pointer ${
                supplyType === 'interstate'
                  ? 'bg-[#414FA8] text-white border-[#414FA8]'
                  : 'bg-gray-50 text-gray-700 border-gray-200'
              }`}
            >
              IGST (Other State)
            </button>
          </div>
        </div>
      </div>

      {/* Seller & Client */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-3.5 rounded-[4px] bg-gray-50 border border-gray-200 space-y-2.5">
          <div className="text-xs font-bold text-[#414FA8] uppercase tracking-wide">
            Seller / Your Business Details
          </div>
          <input
            type="text"
            placeholder="Business / Shop Name"
            value={sellerName}
            onChange={(e) => setSellerName(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-[4px] px-2.5 py-1.5 text-xs"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="GSTIN (Optional)"
              value={sellerGstin}
              onChange={(e) => setSellerGstin(e.target.value.toUpperCase())}
              className="w-full bg-white border border-gray-300 rounded-[4px] px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              placeholder="Phone"
              value={sellerPhone}
              onChange={(e) => setSellerPhone(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-[4px] px-2.5 py-1.5 text-xs"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Business Address"
            value={sellerAddress}
            onChange={(e) => setSellerAddress(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-[4px] px-2.5 py-1.5 text-xs"
          />
        </div>

        <div className="p-3.5 rounded-[4px] bg-gray-50 border border-gray-200 space-y-2.5">
          <div className="text-xs font-bold text-gray-800 uppercase tracking-wide">
            Bill To / Customer Details
          </div>
          <input
            type="text"
            placeholder="Customer / Company Name"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-[4px] px-2.5 py-1.5 text-xs"
          />
          <input
            type="text"
            placeholder="Customer GSTIN (Optional for B2C)"
            value={clientGstin}
            onChange={(e) => setClientGstin(e.target.value.toUpperCase())}
            className="w-full bg-white border border-gray-300 rounded-[4px] px-2.5 py-1.5 text-xs"
          />
          <textarea
            rows={2}
            placeholder="Customer Billing Address"
            value={clientAddress}
            onChange={(e) => setClientAddress(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-[4px] px-2.5 py-1.5 text-xs"
          />
        </div>
      </div>

      {/* Items Table */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase text-gray-700 flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-[#414FA8]" />
            Invoice Line Items
          </h3>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#414FA8] hover:underline cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Item
          </button>
        </div>

        <div className="overflow-x-auto border border-gray-200 rounded-[4px]">
          <table className="w-full text-xs border-collapse min-w-[600px]">
            <thead className="bg-gray-50 text-gray-600 text-[10px] uppercase">
              <tr>
                <th className="py-2 px-2.5 text-left border-b">Description</th>
                <th className="py-2 px-2 text-left border-b w-24">HSN/SAC</th>
                <th className="py-2 px-2 text-right border-b w-16">Qty</th>
                <th className="py-2 px-2 text-right border-b w-24">Rate (₹)</th>
                <th className="py-2 px-2 text-right border-b w-20">GST %</th>
                <th className="py-2 px-2.5 text-right border-b w-28">Amount</th>
                <th className="py-2 px-2 border-b w-8" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {totals.computedItems.map((it) => (
                <tr key={it.id}>
                  <td className="p-2">
                    <input
                      type="text"
                      value={it.description}
                      onChange={(e) => updateItem(it.id, { description: e.target.value })}
                      className="w-full border border-gray-200 rounded px-2 py-1 text-xs"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="text"
                      value={it.hsn}
                      onChange={(e) => updateItem(it.id, { hsn: e.target.value })}
                      placeholder="9983"
                      className="w-full border border-gray-200 rounded px-2 py-1 text-xs"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      min={1}
                      value={it.qty}
                      onChange={(e) => updateItem(it.id, { qty: Math.max(1, Number(e.target.value) || 1) })}
                      className="w-full border border-gray-200 rounded px-2 py-1 text-xs text-right"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      min={0}
                      value={it.rate}
                      onChange={(e) => updateItem(it.id, { rate: Math.max(0, Number(e.target.value) || 0) })}
                      className="w-full border border-gray-200 rounded px-2 py-1 text-xs text-right"
                    />
                  </td>
                  <td className="p-2">
                    <select
                      value={it.gstRate}
                      onChange={(e) => updateItem(it.id, { gstRate: Number(e.target.value) })}
                      className="w-full border border-gray-200 rounded px-1.5 py-1 text-xs bg-white"
                    >
                      {[0, 5, 12, 18, 28].map((r) => (
                        <option key={r} value={r}>
                          {r}%
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2.5 text-right font-bold text-gray-900 tabular-nums">
                    {formatINR(it.total)}
                  </td>
                  <td className="p-2 text-center">
                    <button
                      type="button"
                      onClick={() => removeItem(it.id)}
                      aria-label="Remove item"
                      className="text-gray-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* UPI QR + Summary Totals */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <div className="md:col-span-7 space-y-3">
          <div className="p-3.5 rounded-[4px] bg-[#F8F9FE] border border-[#E1E6FA] space-y-2">
            <label className="text-xs font-bold text-[#414FA8] flex items-center gap-1.5">
              <QrCode className="h-4 w-4" />
              Embed UPI Payment QR Code on PDF (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. yourshop@okaxis or 9876543210@ybl"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-[4px] px-2.5 py-1.5 text-xs"
            />
            <p className="text-[11px] text-gray-500">
              Adds a scannable UPI QR pre-filled with the exact Grand Total directly onto the invoice PDF.
            </p>
          </div>
          <div>
            <label className="text-[11px] font-bold text-gray-700 block mb-1">Terms / Footer Notes</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full border border-gray-300 rounded-[4px] px-2.5 py-1.5 text-xs"
            />
          </div>
        </div>

        <div className="md:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-4 space-y-2 text-xs tabular-nums">
          <div className="flex justify-between text-gray-600">
            <span>Taxable Subtotal</span>
            <span className="font-bold text-gray-900">{formatINR(totals.subtotal)}</span>
          </div>
          {supplyType === 'intrastate' ? (
            <>
              <div className="flex justify-between text-gray-600">
                <span>CGST</span>
                <span className="font-semibold text-gray-800">{formatINR(totals.cgst)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>SGST</span>
                <span className="font-semibold text-gray-800">{formatINR(totals.sgst)}</span>
              </div>
            </>
          ) : (
            <div className="flex justify-between text-gray-600">
              <span>IGST</span>
              <span className="font-semibold text-gray-800">{formatINR(totals.igst)}</span>
            </div>
          )}
          <div className="flex justify-between pt-2 border-t border-gray-200 text-sm font-extrabold text-[#414FA8]">
            <span>Grand Total</span>
            <span>{formatINR(totals.grandTotal)}</span>
          </div>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isGenerating}
            className="w-full mt-3 py-2.5 px-4 rounded-[4px] bg-[#414FA8] hover:bg-[#333F8C] text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            {isGenerating ? 'Generating A4 PDF...' : 'Download GST Invoice PDF'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
        <WhatsAppShareButton
          title="Free GST Invoice Generator with UPI QR - SizeSnap"
          message="Create professional GST Tax Invoices with CGST/SGST/IGST & UPI Payment QR Code free in your browser:"
          showCopyLink
        />
        <p className="text-[11px] text-gray-500 flex items-center gap-1">
          <Info className="h-3.5 w-3.5 text-gray-400" />
          100% browser-generated PDF. Your business &amp; client data never leaves your device.
        </p>
      </div>
    </div>
  );
}
