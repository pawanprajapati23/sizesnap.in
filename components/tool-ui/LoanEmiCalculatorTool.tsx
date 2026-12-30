'use client';

import React, { useMemo, useState } from 'react';
import { Download, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';

type LoanPreset = 'car' | 'personal' | 'education' | 'two-wheeler' | 'custom';

const PRESETS: Record<
  LoanPreset,
  { label: string; price: number; downPayment: number; rate: number; years: number; feePct: number }
> = {
  car: { label: 'Car Loan', price: 1000000, downPayment: 200000, rate: 9.2, years: 5, feePct: 0.5 },
  personal: { label: 'Personal Loan', price: 500000, downPayment: 0, rate: 11.5, years: 4, feePct: 1.5 },
  education: { label: 'Education Loan', price: 1200000, downPayment: 100000, rate: 10.25, years: 7, feePct: 0 },
  'two-wheeler': { label: 'Two-Wheeler', price: 125000, downPayment: 25000, rate: 12.5, years: 3, feePct: 1.0 },
  custom: { label: 'Custom Loan', price: 750000, downPayment: 50000, rate: 10.0, years: 5, feePct: 0.5 },
};

function formatINR(val: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(val));
}

export function LoanEmiCalculatorTool() {
  const [preset, setPreset] = useState<LoanPreset>('car');
  const [assetPrice, setAssetPrice] = useState<number>(1000000);
  const [downPayment, setDownPayment] = useState<number>(200000);
  const [interestRate, setInterestRate] = useState<number>(9.2);
  const [tenureYears, setTenureYears] = useState<number>(5);
  const [processingFeePct, setProcessingFeePct] = useState<number>(0.5);
  const [showSchedule, setShowSchedule] = useState<boolean>(false);

  const applyPreset = (key: LoanPreset) => {
    const p = PRESETS[key];
    setPreset(key);
    setAssetPrice(p.price);
    setDownPayment(p.downPayment);
    setInterestRate(p.rate);
    setTenureYears(p.years);
    setProcessingFeePct(p.feePct);
  };

  const result = useMemo(() => {
    const safePrice = Math.max(0, Number(assetPrice) || 0);
    const safeDown = Math.max(0, Number(downPayment) || 0);
    const principal = Math.max(0, safePrice - safeDown);
    const months = Math.max(1, Math.min(600, Math.round((Number(tenureYears) || 1) * 12)));
    const monthlyRate = Math.max(0, Number(interestRate) || 0) / 12 / 100;

    let emi = 0;
    if (principal === 0) {
      emi = 0;
    } else if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = Number.isFinite(factor) ? (principal * monthlyRate * factor) / (factor - 1) : principal * monthlyRate;
    }

    const totalPayment = emi * months;
    const totalInterest = Math.max(0, totalPayment - principal);
    const processingFee = (principal * Math.max(0, processingFeePct)) / 100;
    const totalOutflow = totalPayment + processingFee + downPayment;

    const yearlyRows: { year: number; principalPaid: number; interestPaid: number; balance: number }[] = [];
    let balance = principal;
    for (let y = 1; y <= Math.ceil(months / 12); y++) {
      let yPrincipal = 0;
      let yInterest = 0;
      const mEnd = Math.min(months, y * 12);
      const mStart = (y - 1) * 12 + 1;
      for (let m = mStart; m <= mEnd; m++) {
        const interestM = balance * monthlyRate;
        const principalM = Math.min(balance, Math.max(0, emi - interestM));
        balance = Math.max(0, balance - principalM);
        yPrincipal += principalM;
        yInterest += interestM;
      }
      yearlyRows.push({ year: y, principalPaid: yPrincipal, interestPaid: yInterest, balance });
    }

    const principalPct = totalPayment > 0 ? (principal / totalPayment) * 100 : 100;

    return {
      principal,
      months,
      emi,
      totalPayment,
      totalInterest,
      processingFee,
      totalOutflow,
      principalPct,
      yearlyRows,
    };
  }, [assetPrice, downPayment, interestRate, tenureYears, processingFeePct]);

  const downloadCsv = () => {
    const headers = ['Year', 'Principal Paid (INR)', 'Interest Paid (INR)', 'Closing Balance (INR)'];
    const rows = result.yearlyRows.map((r) => [
      `Year ${r.year}`,
      Math.round(r.principalPaid),
      Math.round(r.interestPaid),
      Math.round(r.balance),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sizesnap-${preset}-loan-schedule.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-[4px] border border-gray-200 p-4 sm:p-6 space-y-6">
      {/* Loan Type Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PRESETS) as LoanPreset[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-[4px] border transition-colors whitespace-nowrap ${
                preset === key
                  ? 'bg-[#414FA8] text-white border-[#414FA8]'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-[#414FA8]'
              }`}
            >
              {PRESETS[key].label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => applyPreset('car')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Inputs & Output */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="loan-price" className="block text-xs font-semibold text-gray-700 mb-1">
                {preset === 'personal' ? 'Loan Amount (₹)' : 'Total Price / Required Amount (₹)'}
              </label>
              <input
                id="loan-price"
                type="number"
                min={10000}
                step={25000}
                value={assetPrice}
                onChange={(e) => setAssetPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>

            <div>
              <label htmlFor="loan-dp" className="block text-xs font-semibold text-gray-700 mb-1">
                Down Payment / Margin (₹)
              </label>
              <input
                id="loan-dp"
                type="number"
                min={0}
                max={assetPrice}
                step={10000}
                value={downPayment}
                onChange={(e) => setDownPayment(Math.min(assetPrice, Math.max(0, Number(e.target.value) || 0)))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="loan-rate" className="font-semibold text-gray-700">Interest Rate (% p.a.)</label>
              <span className="font-mono tabular-nums font-bold text-[#414FA8]">{interestRate}%</span>
            </div>
            <input
              id="loan-rate"
              type="range"
              min={5}
              max={24}
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-[#414FA8]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="loan-tenure" className="font-semibold text-gray-700">Loan Tenure (Years)</label>
                <span className="font-mono tabular-nums font-bold text-gray-900">{tenureYears} yrs ({result.months} mo)</span>
              </div>
              <input
                id="loan-tenure"
                type="range"
                min={1}
                max={15}
                step={0.5}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full accent-[#414FA8]"
              />
            </div>

            <div>
              <label htmlFor="loan-fee" className="block text-xs font-semibold text-gray-700 mb-1">
                Processing Fee (% of loan)
              </label>
              <input
                id="loan-fee"
                type="number"
                min={0}
                max={5}
                step={0.25}
                value={processingFeePct}
                onChange={(e) => setProcessingFeePct(Math.max(0, Math.min(5, Number(e.target.value) || 0)))}
                className="w-full px-3 py-1.5 text-sm font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>
          </div>
        </div>

        {/* Summary Output */}
        <div className="md:col-span-5 p-4 sm:p-5 rounded-[4px] border border-gray-200 bg-[#FAFAFC] space-y-4">
          <div className="border-b border-gray-200 pb-3">
            <span className="text-xs text-gray-500 block">Monthly EMI</span>
            <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#414FA8] mt-0.5">
              {formatINR(result.emi)}
            </p>
          </div>

          {/* Principal vs Interest Bar */}
          <div className="space-y-1.5">
            <div className="h-2.5 w-full rounded-[2px] overflow-hidden bg-gray-200 flex">
              <div className="bg-[#414FA8] h-full" style={{ width: `${result.principalPct}%` }} />
              <div className="bg-amber-500 h-full" style={{ width: `${100 - result.principalPct}%` }} />
            </div>
            <div className="flex justify-between text-[11px] text-gray-600 font-mono tabular-nums">
              <span>Principal: {result.principalPct.toFixed(1)}%</span>
              <span>Interest: {(100 - result.principalPct).toFixed(1)}%</span>
            </div>
          </div>

          <dl className="space-y-2 text-xs">
            <div className="flex justify-between">
              <dt className="text-gray-600">Net Loan Principal</dt>
              <dd className="font-mono tabular-nums font-semibold text-gray-900">{formatINR(result.principal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Total Interest Payable</dt>
              <dd className="font-mono tabular-nums font-semibold text-amber-700">{formatINR(result.totalInterest)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Processing Fee ({processingFeePct}%)</dt>
              <dd className="font-mono tabular-nums text-gray-700">{formatINR(result.processingFee)}</dd>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-200 font-bold text-gray-900">
              <dt>Total Loan Repayment</dt>
              <dd className="font-mono tabular-nums">{formatINR(result.totalPayment)}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Collapsible Year-by-Year Amortization Table */}
      <div className="border-t border-gray-100 pt-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowSchedule((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#414FA8] hover:underline"
          >
            {showSchedule ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            {showSchedule ? 'Hide Year-by-Year Amortization Schedule' : 'View Year-by-Year Amortization Schedule'}
          </button>

          <button
            type="button"
            onClick={downloadCsv}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            Export Schedule CSV
          </button>
        </div>

        {showSchedule && (
          <div className="overflow-x-auto border border-gray-200 rounded-[4px]">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-600">
                <tr>
                  <th className="px-3 py-2 font-semibold">Year</th>
                  <th className="px-3 py-2 font-semibold text-right">Principal Paid</th>
                  <th className="px-3 py-2 font-semibold text-right">Interest Paid</th>
                  <th className="px-3 py-2 font-semibold text-right">Closing Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {result.yearlyRows.map((row) => (
                  <tr key={row.year}>
                    <td className="px-3 py-2 font-medium text-gray-800">Year {row.year}</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums text-gray-900">{formatINR(row.principalPaid)}</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums text-amber-700">{formatINR(row.interestPaid)}</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums font-medium text-gray-800">{formatINR(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
