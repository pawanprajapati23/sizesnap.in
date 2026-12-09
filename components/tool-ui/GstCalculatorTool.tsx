'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Check, RotateCcw, Plus, Trash2 } from 'lucide-react';

type GstMode = 'exclusive' | 'inclusive';
type SupplyType = 'intrastate' | 'interstate';

interface QuickLineItem {
  id: string;
  label: string;
  amount: number;
  rate: number;
}

const GST_SLABS = [0.25, 3, 5, 12, 18, 28];

function formatINR(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function GstCalculatorTool() {
  const [mode, setMode] = useState<GstMode>('exclusive');
  const [supplyType, setSupplyType] = useState<SupplyType>('intrastate');
  const [amount, setAmount] = useState<number>(10000);
  const [rate, setRate] = useState<number>(18);
  const [copied, setCopied] = useState(false);

  const [billItems, setBillItems] = useState<QuickLineItem[]>([]);

  const calc = useMemo(() => {
    const safeAmt = Math.max(0, amount);
    const safeRate = Math.max(0, rate);
    let netAmount = 0;
    let gstAmount = 0;
    let totalAmount = 0;

    if (mode === 'exclusive') {
      netAmount = safeAmt;
      gstAmount = (safeAmt * safeRate) / 100;
      totalAmount = netAmount + gstAmount;
    } else {
      totalAmount = safeAmt;
      netAmount = safeAmt / (1 + safeRate / 100);
      gstAmount = totalAmount - netAmount;
    }

    const cgst = supplyType === 'intrastate' ? gstAmount / 2 : 0;
    const sgst = supplyType === 'intrastate' ? gstAmount / 2 : 0;
    const igst = supplyType === 'interstate' ? gstAmount : 0;

    return { netAmount, gstAmount, totalAmount, cgst, sgst, igst };
  }, [amount, rate, mode, supplyType]);

  const billSummary = useMemo(() => {
    return billItems.reduce(
      (acc, item) => {
        const net = mode === 'exclusive' ? item.amount : item.amount / (1 + item.rate / 100);
        const gst = mode === 'exclusive' ? (item.amount * item.rate) / 100 : item.amount - net;
        acc.net += net;
        acc.gst += gst;
        acc.total += net + gst;
        return acc;
      },
      { net: 0, gst: 0, total: 0 }
    );
  }, [billItems, mode]);

  const addToBill = () => {
    if (amount <= 0) return;
    setBillItems((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        label: `Item ${prev.length + 1} (${rate}% GST)`,
        amount,
        rate,
      },
    ]);
  };

  const removeBillItem = (id: string) => {
    setBillItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleCopy = async () => {
    const lines = [
      `GST Calculation (${mode === 'exclusive' ? 'GST Exclusive / Add GST' : 'GST Inclusive / Remove GST'})`,
      `Base / Net Price: ${formatINR(calc.netAmount)}`,
      supplyType === 'intrastate'
        ? `CGST (${(rate / 2).toFixed(2)}%): ${formatINR(calc.cgst)} | SGST (${(rate / 2).toFixed(2)}%): ${formatINR(calc.sgst)}`
        : `IGST (${rate}%): ${formatINR(calc.igst)}`,
      `Total GST (${rate}%): ${formatINR(calc.gstAmount)}`,
      `Final Total Amount: ${formatINR(calc.totalAmount)}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="bg-white rounded-[4px] border border-gray-200 p-4 sm:p-6 space-y-6">
      {/* Mode & Supply Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-[4px] bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => setMode('exclusive')}
              className={`px-3 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap ${
                mode === 'exclusive' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Add GST (Exclusive)
            </button>
            <button
              type="button"
              onClick={() => setMode('inclusive')}
              className={`px-3 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap ${
                mode === 'inclusive' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Remove GST (Inclusive)
            </button>
          </div>

          <div className="inline-flex rounded-[4px] bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => setSupplyType('intrastate')}
              className={`px-3 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap ${
                supplyType === 'intrastate' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Intra-State (CGST + SGST)
            </button>
            <button
              type="button"
              onClick={() => setSupplyType('interstate')}
              className={`px-3 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap ${
                supplyType === 'interstate' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Inter-State (IGST)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy Breakdown'}
          </button>
          <button
            type="button"
            onClick={() => {
              setAmount(10000);
              setRate(18);
              setBillItems([]);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Calculator Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-6 space-y-4">
          <div>
            <label htmlFor="gst-amount" className="block text-xs font-semibold text-gray-700 mb-1.5">
              {mode === 'exclusive' ? 'Original / Taxable Amount (₹)' : 'Final GST-Inclusive Amount (₹)'}
            </label>
            <input
              id="gst-amount"
              type="number"
              min={0}
              step={100}
              value={amount}
              onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums font-semibold border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {[500, 1000, 5000, 10000, 25000, 100000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className="px-2 py-1 text-[11px] font-mono tabular-nums border border-gray-200 rounded-[3px] text-gray-700 hover:border-[#414FA8] hover:text-[#414FA8] transition-colors"
                >
                  ₹{preset.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="gst-rate" className="text-xs font-semibold text-gray-700">
                GST Tax Rate (%)
              </label>
              <span className="text-xs font-mono tabular-nums text-[#414FA8] font-semibold">{rate}%</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 mb-2.5">
              {GST_SLABS.map((slab) => (
                <button
                  key={slab}
                  type="button"
                  onClick={() => setRate(slab)}
                  className={`py-2 text-xs font-mono tabular-nums font-semibold rounded-[4px] border transition-colors ${
                    rate === slab
                      ? 'bg-[#414FA8] text-white border-[#414FA8]'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-[#414FA8]'
                  }`}
                >
                  {slab}%
                </button>
              ))}
            </div>
            <input
              id="gst-rate"
              type="number"
              min={0}
              max={100}
              step={0.25}
              value={rate}
              onChange={(e) => setRate(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
              className="w-full px-3 py-1.5 text-xs font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              placeholder="Custom GST %"
            />
          </div>

          <button
            type="button"
            onClick={addToBill}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#414FA8] border border-[#414FA8]/40 bg-[#F9FAFF] rounded-[4px] hover:bg-[#EEF1FB] transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Multi-Item Quick Bill
          </button>
        </div>

        {/* Result Summary Box */}
        <div className="md:col-span-6 p-4 sm:p-5 rounded-[4px] border border-gray-200 bg-[#FAFAFC] space-y-3.5">
          <div className="border-b border-gray-200 pb-3">
            <span className="text-xs text-gray-500 block">
              {mode === 'exclusive' ? 'Final Payable Amount (Incl. GST)' : 'Base / Net Taxable Value (Excl. GST)'}
            </span>
            <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#414FA8] mt-0.5">
              {formatINR(mode === 'exclusive' ? calc.totalAmount : calc.netAmount)}
            </p>
          </div>

          <dl className="space-y-2 text-xs sm:text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-600">Net Taxable Price</dt>
              <dd className="font-mono tabular-nums font-semibold text-gray-900">{formatINR(calc.netAmount)}</dd>
            </div>
            {supplyType === 'intrastate' ? (
              <>
                <div className="flex justify-between">
                  <dt className="text-gray-600">CGST ({(rate / 2).toFixed(rate % 2 === 0 ? 0 : 2)}%)</dt>
                  <dd className="font-mono tabular-nums text-gray-800">{formatINR(calc.cgst)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">SGST / UTGST ({(rate / 2).toFixed(rate % 2 === 0 ? 0 : 2)}%)</dt>
                  <dd className="font-mono tabular-nums text-gray-800">{formatINR(calc.sgst)}</dd>
                </div>
              </>
            ) : (
              <div className="flex justify-between">
                <dt className="text-gray-600">IGST ({rate}%)</dt>
                <dd className="font-mono tabular-nums text-gray-800">{formatINR(calc.igst)}</dd>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-gray-200 font-semibold text-gray-900">
              <dt>Total GST Tax ({rate}%)</dt>
              <dd className="font-mono tabular-nums text-emerald-700">{formatINR(calc.gstAmount)}</dd>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-200 text-sm font-bold text-gray-900">
              <dt>Grand Total</dt>
              <dd className="font-mono tabular-nums">{formatINR(calc.totalAmount)}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Multi-Item Quick Bill List */}
      {billItems.length > 0 && (
        <div className="border-t border-gray-100 pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900">Multi-Item Quick Bill ({billItems.length} items)</h3>
            <button
              type="button"
              onClick={() => setBillItems([])}
              className="text-xs text-red-600 hover:underline font-medium"
            >
              Clear All
            </button>
          </div>
          <div className="overflow-x-auto border border-gray-200 rounded-[4px]">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-600">
                <tr>
                  <th className="px-3 py-2 font-semibold">Item</th>
                  <th className="px-3 py-2 font-semibold text-right">Input Amount</th>
                  <th className="px-3 py-2 font-semibold text-right">GST Rate</th>
                  <th className="px-3 py-2 font-semibold text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {billItems.map((item) => (
                  <tr key={item.id}>
                    <td className="px-3 py-2 font-medium text-gray-800">{item.label}</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums">{formatINR(item.amount)}</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums">{item.rate}%</td>
                    <td className="px-3 py-2 text-right">
                      <button
                        type="button"
                        onClick={() => removeBillItem(item.id)}
                        className="text-gray-400 hover:text-red-600 p-1"
                        aria-label={`Remove ${item.label}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
                <tr className="bg-gray-50 font-bold text-gray-900">
                  <td className="px-3 py-2">Combined Bill Total</td>
                  <td className="px-3 py-2 text-right font-mono tabular-nums">Net: {formatINR(billSummary.net)}</td>
                  <td className="px-3 py-2 text-right font-mono tabular-nums">GST: {formatINR(billSummary.gst)}</td>
                  <td className="px-3 py-2 text-right font-mono tabular-nums text-[#414FA8]">{formatINR(billSummary.total)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
