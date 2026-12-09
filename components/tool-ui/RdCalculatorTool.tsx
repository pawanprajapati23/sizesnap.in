'use client';

import React, { useMemo, useState } from 'react';
import { PiggyBank, RotateCcw, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

function formatINR(v: number): string {
  return `₹${Math.round(v).toLocaleString('en-IN')}`;
}

export function RdCalculatorTool() {
  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(10000);
  const [baseRate, setBaseRate] = useState<number>(6.8);
  const [isSenior, setIsSenior] = useState<boolean>(false);
  const [tenureMonths, setTenureMonths] = useState<number>(60);

  const result = useMemo(() => {
    const effectiveRate = baseRate + (isSenior ? 0.5 : 0);
    const r = effectiveRate / 100;
    // Standard Indian Bank / Post Office RD formula: quarterly compounding on each installment
    let maturity = 0;
    for (let k = 1; k <= tenureMonths; k++) {
      const monthsRemaining = tenureMonths - k + 1;
      const quarters = monthsRemaining / 3;
      maturity += monthlyDeposit * Math.pow(1 + r / 4, quarters);
    }
    const totalDeposited = monthlyDeposit * tenureMonths;
    const totalInterest = Math.max(0, maturity - totalDeposited);
    const depositPct = maturity > 0 ? (totalDeposited / maturity) * 100 : 100;

    return {
      effectiveRate,
      totalDeposited,
      totalInterest,
      maturity,
      depositPct,
      interestPct: 100 - depositPct,
    };
  }, [monthlyDeposit, baseRate, isSenior, tenureMonths]);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'Post Office 5Y RD (6.7%)', m: 5000, r: 6.7, t: 60 },
            { label: 'SBI 3Y RD (6.75%)', m: 10000, r: 6.75, t: 36 },
            { label: 'HDFC 5Y RD (7.0%)', m: 15000, r: 7.0, t: 60 },
          ].map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setMonthlyDeposit(p.m);
                setBaseRate(p.r);
                setTenureMonths(p.t);
              }}
              className="text-[11px] font-semibold px-2.5 py-1 rounded border border-gray-200 bg-gray-50 hover:bg-[#EEF1FB] hover:text-[#414FA8] cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setMonthlyDeposit(10000);
            setBaseRate(6.8);
            setIsSenior(false);
            setTenureMonths(60);
          }}
          className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-[#414FA8] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs sm:text-sm font-bold text-gray-800">
              <span>Monthly RD Deposit (₹)</span>
              <input
                type="number"
                min={500}
                step={500}
                value={monthlyDeposit}
                onChange={(e) => setMonthlyDeposit(Math.max(500, Number(e.target.value) || 500))}
                className="w-28 text-right border border-gray-300 rounded px-2 py-0.5 text-[#414FA8] font-bold"
              />
            </div>
            <input
              type="range"
              min={500}
              max={100000}
              step={500}
              value={Math.min(100000, monthlyDeposit)}
              onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
              className="w-full accent-[#414FA8]"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs sm:text-sm font-bold text-gray-800">
              <span>RD Interest Rate (p.a.)</span>
              <span className="text-[#414FA8]">{baseRate.toFixed(2)}%</span>
            </div>
            <input
              type="range"
              min={4}
              max={10}
              step={0.05}
              value={baseRate}
              onChange={(e) => setBaseRate(Number(e.target.value))}
              className="w-full accent-[#414FA8]"
            />
            <label className="inline-flex items-center gap-2 pt-1 text-xs font-semibold text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isSenior}
                onChange={(e) => setIsSenior(e.target.checked)}
                className="h-4 w-4 accent-[#414FA8]"
              />
              Senior Citizen (+0.50% extra rate → {result.effectiveRate.toFixed(2)}%)
            </label>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs sm:text-sm font-bold text-gray-800">
              <span>RD Tenure</span>
              <span className="text-[#414FA8]">
                {tenureMonths} Months ({(tenureMonths / 12).toFixed(1)} Yrs)
              </span>
            </div>
            <input
              type="range"
              min={6}
              max={120}
              step={3}
              value={tenureMonths}
              onChange={(e) => setTenureMonths(Number(e.target.value))}
              className="w-full accent-[#414FA8]"
            />
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 space-y-4">
          <div className="text-center pb-3 border-b border-gray-200">
            <span className="text-[11px] font-bold uppercase text-gray-500 flex items-center justify-center gap-1">
              <PiggyBank className="h-3.5 w-3.5 text-[#414FA8]" />
              Estimated RD Maturity Value
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#414FA8] mt-1 tabular-nums">
              {formatINR(result.maturity)}
            </div>
          </div>

          <div className="space-y-2 text-xs tabular-nums">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Amount Deposited</span>
              <span className="font-bold text-gray-900">{formatINR(result.totalDeposited)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Interest Earned</span>
              <span className="font-bold text-emerald-700">+{formatINR(result.totalInterest)}</span>
            </div>
          </div>

          <div className="h-3 w-full rounded-full overflow-hidden bg-gray-200 flex">
            <div className="bg-[#414FA8] h-full" style={{ width: `${result.depositPct.toFixed(1)}%` }} />
            <div className="bg-emerald-500 h-full" style={{ width: `${result.interestPct.toFixed(1)}%` }} />
          </div>

          <div className="pt-2 border-t border-gray-200">
            <WhatsAppShareButton
              title="Recurring Deposit (RD) Calculator India - SizeSnap"
              message={`My RD Plan: ${formatINR(monthlyDeposit)}/mo for ${tenureMonths} months @ ${result.effectiveRate.toFixed(2)}% matures at ${formatINR(result.maturity)}!`}
              showCopyLink
            />
          </div>
        </div>
      </div>

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          Uses standard Indian Bank &amp; Post Office quarterly compounding RD calculation. Actual bank payout may vary slightly based on deposit dates and TDS rules.
        </span>
      </p>
    </div>
  );
}
