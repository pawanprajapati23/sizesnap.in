'use client';

import React, { useMemo, useState } from 'react';
import { ShieldCheck, RotateCcw, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

function formatINR(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

function formatShortINR(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1e7) return `₹${(value / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `₹${(value / 1e5).toFixed(2)} Lakh`;
  return formatINR(value);
}

interface PpfRow {
  year: number;
  deposit: number;
  interestEarned: number;
  closingBalance: number;
}

export function PpfCalculatorTool() {
  const [yearlyDeposit, setYearlyDeposit] = useState<number>(150000);
  const [interestRate, setInterestRate] = useState<number>(7.1);
  const [duration, setDuration] = useState<number>(15);
  const [showSchedule, setShowSchedule] = useState<boolean>(false);

  const result = useMemo(() => {
    let balance = 0;
    let totalDeposited = 0;
    const rate = interestRate / 100;
    const schedule: PpfRow[] = [];

    // Assumes deposit before 5th April each financial year for full annual interest
    for (let yr = 1; yr <= duration; yr++) {
      totalDeposited += yearlyDeposit;
      const openingPlusDeposit = balance + yearlyDeposit;
      const interest = openingPlusDeposit * rate;
      balance = openingPlusDeposit + interest;
      schedule.push({
        year: yr,
        deposit: yearlyDeposit,
        interestEarned: interest,
        closingBalance: balance,
      });
    }

    const totalInterest = Math.max(0, balance - totalDeposited);
    const depositPct = balance > 0 ? (totalDeposited / balance) * 100 : 100;

    return {
      totalDeposited,
      totalInterest,
      maturityValue: balance,
      depositPct,
      interestPct: 100 - depositPct,
      schedule,
    };
  }, [yearlyDeposit, interestRate, duration]);

  const handleReset = () => {
    setYearlyDeposit(150000);
    setInterestRate(7.1);
    setDuration(15);
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      {/* Quick Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-gray-500 uppercase mr-1">Popular Plans:</span>
          {[
            { label: '₹50K / 15 Yrs', amt: 50000, yrs: 15 },
            { label: '₹1L / 15 Yrs', amt: 100000, yrs: 15 },
            { label: 'Max ₹1.5L / 15 Yrs', amt: 150000, yrs: 15 },
            { label: 'Max ₹1.5L / 25 Yrs (Crorepati)', amt: 150000, yrs: 25 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setYearlyDeposit(preset.amt);
                setDuration(preset.yrs);
              }}
              className="text-[11px] font-semibold px-2.5 py-1 rounded border border-gray-200 bg-gray-50 hover:bg-[#EEF1FB] hover:border-[#414FA8] hover:text-[#414FA8] text-gray-700 transition-colors cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-[#414FA8] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          {/* Yearly Investment */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="ppf-deposit" className="text-xs sm:text-sm font-bold text-gray-800">
                Yearly Investment (₹500 – ₹1,50,000)
              </label>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                <span className="text-xs font-bold text-gray-500 mr-1">₹</span>
                <input
                  id="ppf-deposit"
                  type="number"
                  min={500}
                  max={150000}
                  step={500}
                  value={yearlyDeposit}
                  onChange={(e) => setYearlyDeposit(Math.max(500, Math.min(150000, Number(e.target.value) || 500)))}
                  className="w-24 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              min={500}
              max={150000}
              step={500}
              value={yearlyDeposit}
              onChange={(e) => setYearlyDeposit(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-medium">
              <span>₹500/yr</span>
              <span>₹75,000/yr</span>
              <span>₹1,50,000/yr (80C Max)</span>
            </div>
          </div>

          {/* PPF Duration Blocks */}
          <div className="space-y-2">
            <span className="text-xs sm:text-sm font-bold text-gray-800 block">
              PPF Lock-In &amp; Extension Blocks (Years)
            </span>
            <div className="grid grid-cols-5 gap-2">
              {[15, 20, 25, 30, 35].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setDuration(yr)}
                  className={`py-2 text-xs font-bold rounded-[4px] border transition-colors cursor-pointer ${
                    duration === yr
                      ? 'bg-[#414FA8] text-white border-[#414FA8]'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-[#414FA8]'
                  }`}
                >
                  {yr} Yrs
                </button>
              ))}
            </div>
            <p className="text-[11px] text-gray-500">
              Standard PPF matures in 15 years and can be extended indefinitely in 5-year blocks.
            </p>
          </div>

          {/* Interest Rate */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="ppf-rate" className="text-xs sm:text-sm font-bold text-gray-800">
                Current PPF Interest Rate (p.a.)
              </label>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                <input
                  id="ppf-rate"
                  type="number"
                  min={5}
                  max={10}
                  step={0.1}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Math.max(5, Math.min(10, Number(e.target.value) || 7.1)))}
                  className="w-16 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                />
                <span className="text-xs font-bold text-gray-500 ml-1">%</span>
              </div>
            </div>
            <input
              type="range"
              min={6}
              max={9}
              step={0.1}
              value={Math.min(9, Math.max(6, interestRate))}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
          </div>
        </div>

        {/* Summary Output */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 space-y-4">
          <div className="text-center pb-3 border-b border-gray-200">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase mb-1.5">
              <ShieldCheck className="h-3 w-3" />
              100% Tax-Free (EEE Status)
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#414FA8] tabular-nums">
              {formatINR(result.maturityValue)}
            </div>
            <div className="text-xs font-bold text-emerald-700 mt-0.5">
              ≈ {formatShortINR(result.maturityValue)} after {duration} years
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Invested ({duration} yrs)</span>
              <span className="font-bold text-gray-900 tabular-nums">
                {formatINR(result.totalDeposited)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax-Free Interest Earned</span>
              <span className="font-bold text-emerald-700 tabular-nums">
                +{formatINR(result.totalInterest)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Monthly Equivalent Deposit</span>
              <span className="font-bold text-gray-900 tabular-nums">
                {formatINR(yearlyDeposit / 12)}/mo
              </span>
            </div>
          </div>

          {/* Stacked Bar */}
          <div className="space-y-1">
            <div className="h-3.5 w-full rounded-full overflow-hidden bg-gray-200 flex">
              <div
                className="bg-[#414FA8] h-full transition-all"
                style={{ width: `${result.depositPct.toFixed(1)}%` }}
              />
              <div
                className="bg-emerald-500 h-full transition-all"
                style={{ width: `${result.interestPct.toFixed(1)}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-semibold text-gray-500">
              <span>Deposits: {result.depositPct.toFixed(1)}%</span>
              <span>Tax-Free Interest: {result.interestPct.toFixed(1)}%</span>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-200">
            <WhatsAppShareButton
              title="PPF Calculator (15-Year Tax-Free) - SizeSnap"
              message={`My ${duration}-Year PPF Plan (${formatINR(yearlyDeposit)}/yr @ ${interestRate}%) builds ${formatShortINR(result.maturityValue)} completely tax-free! Check yours:`}
              showCopyLink
            />
          </div>
        </div>
      </div>

      {/* Expandable Schedule */}
      <div className="border-t border-gray-100 pt-4">
        <button
          type="button"
          onClick={() => setShowSchedule((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#414FA8] hover:underline cursor-pointer"
        >
          {showSchedule ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          {showSchedule ? 'Hide' : 'View'} Year-by-Year PPF Passbook Projection ({duration} Years)
        </button>

        {showSchedule && (
          <div className="mt-3 overflow-x-auto border border-gray-200 rounded-[4px]">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-gray-50 text-gray-600 uppercase text-[10px]">
                <tr>
                  <th className="py-2 px-3 border-b">Year</th>
                  <th className="py-2 px-3 border-b text-right">Yearly Deposit</th>
                  <th className="py-2 px-3 border-b text-right">Interest Added</th>
                  <th className="py-2 px-3 border-b text-right">Closing Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 tabular-nums">
                {result.schedule.map((row) => (
                  <tr key={row.year} className="hover:bg-gray-50">
                    <td className="py-2 px-3 font-semibold text-gray-800">Year {row.year}</td>
                    <td className="py-2 px-3 text-right text-gray-700">{formatINR(row.deposit)}</td>
                    <td className="py-2 px-3 text-right text-emerald-700 font-medium">
                      +{formatINR(row.interestEarned)}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-gray-900">
                      {formatINR(row.closingBalance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          Pro Tip: Deposit your PPF lump sum between April 1 and April 5 every year to earn interest for all 12 months. Govt. of India reviews PPF rates quarterly.
        </span>
      </p>
    </div>
  );
}
