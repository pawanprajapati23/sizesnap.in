'use client';

import React, { useMemo, useState } from 'react';
import { Home, Sparkles, RotateCcw, ChevronDown, ChevronUp, Info } from 'lucide-react';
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

interface AmortYearRow {
  year: number;
  principalPaid: number;
  interestPaid: number;
  prepaymentPaid: number;
  endingBalance: number;
}

export function HomeLoanEmiTool() {
  const [loanAmount, setLoanAmount] = useState<number>(5000000);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [annualPrepay, setAnnualPrepay] = useState<number>(100000);
  const [oneTimePrepay, setOneTimePrepay] = useState<number>(0);
  const [showSchedule, setShowSchedule] = useState<boolean>(false);

  const result = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = tenureYears * 12;

    const factor = Math.pow(1 + monthlyRate, totalMonths);
    const emi =
      monthlyRate > 0
        ? (loanAmount * monthlyRate * factor) / (factor - 1)
        : loanAmount / totalMonths;

    const regularTotalPayment = emi * totalMonths;
    const regularTotalInterest = Math.max(0, regularTotalPayment - loanAmount);

    // Simulate month-by-month with prepayments
    let balance = loanAmount;
    let prepayTotalInterest = 0;
    let monthsTaken = 0;
    const schedule: AmortYearRow[] = [];

    for (let yr = 1; yr <= tenureYears && balance > 1; yr++) {
      let yrPrincipal = 0;
      let yrInterest = 0;
      let yrPrepay = 0;

      for (let m = 1; m <= 12 && balance > 1; m++) {
        monthsTaken++;
        const interestForMonth = balance * monthlyRate;
        let principalForMonth = emi - interestForMonth;
        if (principalForMonth > balance) {
          principalForMonth = balance;
        }
        balance -= principalForMonth;
        prepayTotalInterest += interestForMonth;
        yrPrincipal += principalForMonth;
        yrInterest += interestForMonth;

        // Annual prepayment at end of each year (month 12)
        if (m === 12 && annualPrepay > 0 && balance > 1) {
          const applied = Math.min(balance, annualPrepay);
          balance -= applied;
          yrPrepay += applied;
        }

        // One-time lump sum prepayment at month 24 (end of Year 2)
        if (yr === 2 && m === 12 && oneTimePrepay > 0 && balance > 1) {
          const applied = Math.min(balance, oneTimePrepay);
          balance -= applied;
          yrPrepay += applied;
        }
      }

      schedule.push({
        year: yr,
        principalPaid: yrPrincipal,
        interestPaid: yrInterest,
        prepaymentPaid: yrPrepay,
        endingBalance: Math.max(0, balance),
      });
    }

    const interestSaved = Math.max(0, regularTotalInterest - prepayTotalInterest);
    const monthsSaved = Math.max(0, totalMonths - monthsTaken);
    const savedYears = Math.floor(monthsSaved / 12);
    const savedRemMonths = monthsSaved % 12;

    const finalTotalOutflow = loanAmount + prepayTotalInterest;
    const principalPct = finalTotalOutflow > 0 ? (loanAmount / finalTotalOutflow) * 100 : 100;

    return {
      emi,
      regularTotalInterest,
      regularTotalPayment,
      prepayTotalInterest,
      finalTotalOutflow,
      interestSaved,
      monthsTaken,
      monthsSaved,
      savedYears,
      savedRemMonths,
      principalPct,
      interestPct: 100 - principalPct,
      schedule,
    };
  }, [loanAmount, interestRate, tenureYears, annualPrepay, oneTimePrepay]);

  const handleReset = () => {
    setLoanAmount(5000000);
    setInterestRate(8.5);
    setTenureYears(20);
    setAnnualPrepay(100000);
    setOneTimePrepay(0);
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      {/* Quick Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-gray-500 uppercase mr-1">Common Loans:</span>
          {[
            { label: '₹30L / 20Y', amt: 3000000, r: 8.5, y: 20, pre: 50000 },
            { label: '₹50L / 20Y', amt: 5000000, r: 8.5, y: 20, pre: 100000 },
            { label: '₹75L / 25Y', amt: 7500000, r: 8.6, y: 25, pre: 150000 },
            { label: '₹1 Cr / 20Y', amt: 10000000, r: 8.4, y: 20, pre: 200000 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setLoanAmount(preset.amt);
                setInterestRate(preset.r);
                setTenureYears(preset.y);
                setAnnualPrepay(preset.pre);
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
          {/* Loan Amount */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="hl-amount" className="text-xs sm:text-sm font-bold text-gray-800">
                Home Loan Amount (₹)
              </label>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                <span className="text-xs font-bold text-gray-500 mr-1">₹</span>
                <input
                  id="hl-amount"
                  type="number"
                  min={100000}
                  max={50000000}
                  step={100000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Math.max(100000, Math.min(50000000, Number(e.target.value) || 100000)))}
                  className="w-28 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              min={500000}
              max={30000000}
              step={100000}
              value={Math.min(30000000, loanAmount)}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-medium">
              <span>₹5 Lakh</span>
              <span>₹1 Crore</span>
              <span>₹3 Crore</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="hl-rate" className="text-xs sm:text-sm font-bold text-gray-800">
                Interest Rate (p.a.)
              </label>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                <input
                  id="hl-rate"
                  type="number"
                  min={5}
                  max={18}
                  step={0.05}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Math.max(5, Math.min(18, Number(e.target.value) || 8.5)))}
                  className="w-16 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                />
                <span className="text-xs font-bold text-gray-500 ml-1">%</span>
              </div>
            </div>
            <input
              type="range"
              min={6.5}
              max={14}
              step={0.05}
              value={Math.min(14, Math.max(6.5, interestRate))}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
          </div>

          {/* Tenure */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="hl-tenure" className="text-xs sm:text-sm font-bold text-gray-800">
                Loan Tenure (Years)
              </label>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                <input
                  id="hl-tenure"
                  type="number"
                  min={3}
                  max={30}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Math.max(3, Math.min(30, Number(e.target.value) || 15)))}
                  className="w-14 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                />
                <span className="text-xs font-bold text-gray-500 ml-1">Yrs</span>
              </div>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
          </div>

          {/* Prepayment Savings Box */}
          <div className="p-4 rounded-[6px] bg-emerald-50/70 border border-emerald-200 space-y-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              Prepayment Simulator (Save Lakhs in Bank Interest)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="hl-annual-prepay" className="text-[11px] font-bold text-gray-700 block">
                  Extra Prepayment / Year (₹)
                </label>
                <input
                  id="hl-annual-prepay"
                  type="number"
                  min={0}
                  max={5000000}
                  step={10000}
                  value={annualPrepay}
                  onChange={(e) => setAnnualPrepay(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full border border-emerald-300 rounded-[4px] bg-white px-2.5 py-1.5 text-sm font-bold text-emerald-800 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="hl-onetime-prepay" className="text-[11px] font-bold text-gray-700 block">
                  One-Time Lump Sum in Year 2 (₹)
                </label>
                <input
                  id="hl-onetime-prepay"
                  type="number"
                  min={0}
                  max={10000000}
                  step={25000}
                  value={oneTimePrepay}
                  onChange={(e) => setOneTimePrepay(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full border border-emerald-300 rounded-[4px] bg-white px-2.5 py-1.5 text-sm font-bold text-emerald-800 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Summary Output */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 space-y-4">
          <div className="text-center pb-3 border-b border-gray-200">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 flex items-center justify-center gap-1">
              <Home className="h-3.5 w-3.5 text-[#414FA8]" />
              Monthly Home Loan EMI
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#414FA8] mt-1 tabular-nums">
              {formatINR(result.emi)}
              <span className="text-xs font-semibold text-gray-500">/mo</span>
            </div>
          </div>

          {result.interestSaved > 0 && (
            <div className="p-3.5 rounded-[4px] bg-emerald-50 border border-emerald-200 space-y-1 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                Prepayment Savings
              </span>
              <div className="text-lg font-extrabold text-emerald-800 tabular-nums">
                Save {formatShortINR(result.interestSaved)} Interest
              </div>
              <div className="text-xs font-semibold text-emerald-700">
                Close loan{' '}
                <strong>
                  {result.savedYears > 0 ? `${result.savedYears} yr${result.savedYears > 1 ? 's' : ''} ` : ''}
                  {result.savedRemMonths > 0 ? `${result.savedRemMonths} mo` : ''}
                </strong>{' '}
                earlier!
              </div>
            </div>
          )}

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">Principal Loan Amount</span>
              <span className="font-bold text-gray-900 tabular-nums">{formatINR(loanAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Regular Total Interest</span>
              <span className="font-semibold text-gray-500 line-through tabular-nums">
                {result.interestSaved > 0 ? formatINR(result.regularTotalInterest) : '—'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Net Interest Payable</span>
              <span className="font-bold text-rose-600 tabular-nums">
                {formatINR(result.prepayTotalInterest)}
              </span>
            </div>
            <div className="flex justify-between pt-1.5 border-t border-gray-200">
              <span className="font-bold text-gray-800">Total Amount Payable</span>
              <span className="font-extrabold text-gray-900 tabular-nums">
                {formatShortINR(result.finalTotalOutflow)}
              </span>
            </div>
          </div>

          {/* Stacked Bar */}
          <div className="space-y-1">
            <div className="h-3.5 w-full rounded-full overflow-hidden bg-gray-200 flex">
              <div
                className="bg-[#414FA8] h-full transition-all"
                style={{ width: `${result.principalPct.toFixed(1)}%` }}
              />
              <div
                className="bg-rose-500 h-full transition-all"
                style={{ width: `${result.interestPct.toFixed(1)}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-semibold text-gray-500">
              <span>Principal: {result.principalPct.toFixed(1)}%</span>
              <span>Interest: {result.interestPct.toFixed(1)}%</span>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-200">
            <WhatsAppShareButton
              title="Home Loan EMI & Prepayment Calculator - SizeSnap"
              message={`Home Loan ${formatShortINR(loanAmount)} @ ${interestRate}% (${tenureYears}Y): EMI is ${formatINR(result.emi)}/mo.${result.interestSaved > 0 ? ` Prepaying saves ${formatShortINR(result.interestSaved)} interest!` : ''} Calculate yours:`}
              showCopyLink
            />
          </div>
        </div>
      </div>

      {/* Expandable Amortization Table */}
      <div className="border-t border-gray-100 pt-4">
        <button
          type="button"
          onClick={() => setShowSchedule((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#414FA8] hover:underline cursor-pointer"
        >
          {showSchedule ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          {showSchedule ? 'Hide' : 'View'} Year-by-Year Amortization Schedule ({result.schedule.length} Years)
        </button>

        {showSchedule && (
          <div className="mt-3 overflow-x-auto border border-gray-200 rounded-[4px]">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-gray-50 text-gray-600 uppercase text-[10px]">
                <tr>
                  <th className="py-2 px-3 border-b">Year</th>
                  <th className="py-2 px-3 border-b text-right">Principal</th>
                  <th className="py-2 px-3 border-b text-right">Interest</th>
                  <th className="py-2 px-3 border-b text-right">Prepayment</th>
                  <th className="py-2 px-3 border-b text-right">Closing Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 tabular-nums">
                {result.schedule.map((row) => (
                  <tr key={row.year} className="hover:bg-gray-50">
                    <td className="py-2 px-3 font-semibold text-gray-800">Year {row.year}</td>
                    <td className="py-2 px-3 text-right text-gray-700">{formatINR(row.principalPaid)}</td>
                    <td className="py-2 px-3 text-right text-rose-600">{formatINR(row.interestPaid)}</td>
                    <td className="py-2 px-3 text-right text-emerald-700 font-medium">
                      {row.prepaymentPaid > 0 ? formatINR(row.prepaymentPaid) : '—'}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-gray-900">
                      {formatINR(row.endingBalance)}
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
          RBI Guidelines Note: Floating-rate home loans for individual borrowers carry zero prepayment penalty in India. Figures are indicative estimates.
        </span>
      </p>
    </div>
  );
}
