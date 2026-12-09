'use client';

import React, { useMemo, useState } from 'react';
import { Wallet, AlertTriangle, CheckCircle2, RotateCcw, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

function formatINR(v: number): string {
  return `₹${Math.round(v).toLocaleString('en-IN')}`;
}

function formatShortINR(v: number): string {
  const abs = Math.abs(v);
  if (abs >= 1e7) return `₹${(v / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `₹${(v / 1e5).toFixed(2)} Lakh`;
  return formatINR(v);
}

export function SwpCalculatorTool() {
  const [corpus, setCorpus] = useState<number>(5000000);
  const [monthlyWithdrawal, setMonthlyWithdrawal] = useState<number>(35000);
  const [expectedReturn, setExpectedReturn] = useState<number>(9.5);
  const [tenureYears, setTenureYears] = useState<number>(20);

  const result = useMemo(() => {
    const monthlyRate = expectedReturn / 12 / 100;
    const totalMonths = tenureYears * 12;
    let balance = corpus;
    let totalWithdrawn = 0;
    let depletedMonth: number | null = null;

    for (let m = 1; m <= totalMonths; m++) {
      balance = balance * (1 + monthlyRate);
      if (balance >= monthlyWithdrawal) {
        balance -= monthlyWithdrawal;
        totalWithdrawn += monthlyWithdrawal;
      } else {
        totalWithdrawn += Math.max(0, balance);
        balance = 0;
        if (depletedMonth === null) depletedMonth = m;
        break;
      }
    }

    const totalBenefit = totalWithdrawn + balance;
    const totalProfit = totalBenefit - corpus;
    const withdrawalRateAnnual = corpus > 0 ? ((monthlyWithdrawal * 12) / corpus) * 100 : 0;

    return {
      finalBalance: balance,
      totalWithdrawn,
      totalBenefit,
      totalProfit,
      depletedMonth,
      withdrawalRateAnnual,
    };
  }, [corpus, monthlyWithdrawal, expectedReturn, tenureYears]);

  const handleReset = () => {
    setCorpus(5000000);
    setMonthlyWithdrawal(35000);
    setExpectedReturn(9.5);
    setTenureYears(20);
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: '₹25L → ₹18K/mo', c: 2500000, w: 18000, r: 9.5, y: 15 },
            { label: '₹50L → ₹35K/mo', c: 5000000, w: 35000, r: 9.5, y: 20 },
            { label: '₹1 Cr → ₹65K/mo', c: 10000000, w: 65000, r: 10, y: 25 },
          ].map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setCorpus(p.c);
                setMonthlyWithdrawal(p.w);
                setExpectedReturn(p.r);
                setTenureYears(p.y);
              }}
              className="text-[11px] font-semibold px-2.5 py-1 rounded border border-gray-200 bg-gray-50 hover:bg-[#EEF1FB] hover:text-[#414FA8] cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-[#414FA8] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs sm:text-sm font-bold text-gray-800">
              <span>Total Mutual Fund Corpus (₹)</span>
              <input
                type="number"
                min={100000}
                step={100000}
                value={corpus}
                onChange={(e) => setCorpus(Math.max(100000, Number(e.target.value) || 100000))}
                className="w-32 text-right border border-gray-300 rounded px-2 py-0.5 text-[#414FA8] font-bold"
              />
            </div>
            <input
              type="range"
              min={500000}
              max={30000000}
              step={100000}
              value={Math.min(30000000, corpus)}
              onChange={(e) => setCorpus(Number(e.target.value))}
              className="w-full accent-[#414FA8]"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs sm:text-sm font-bold text-gray-800">
              <span>Monthly Withdrawal (SWP ₹)</span>
              <input
                type="number"
                min={1000}
                step={1000}
                value={monthlyWithdrawal}
                onChange={(e) => setMonthlyWithdrawal(Math.max(1000, Number(e.target.value) || 1000))}
                className="w-28 text-right border border-gray-300 rounded px-2 py-0.5 text-[#414FA8] font-bold"
              />
            </div>
            <input
              type="range"
              min={5000}
              max={300000}
              step={1000}
              value={Math.min(300000, monthlyWithdrawal)}
              onChange={(e) => setMonthlyWithdrawal(Number(e.target.value))}
              className="w-full accent-[#414FA8]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-gray-800">
                <span>Expected Return</span>
                <span className="text-[#414FA8]">{expectedReturn}% p.a.</span>
              </div>
              <input
                type="range"
                min={5}
                max={16}
                step={0.5}
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                className="w-full accent-[#414FA8]"
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-gray-800">
                <span>Duration</span>
                <span className="text-[#414FA8]">{tenureYears} Years</span>
              </div>
              <input
                type="range"
                min={3}
                max={35}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full accent-[#414FA8]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 space-y-4">
          <div className="text-center pb-3 border-b border-gray-200">
            <span className="text-[11px] font-bold uppercase text-gray-500 flex items-center justify-center gap-1">
              <Wallet className="h-3.5 w-3.5 text-[#414FA8]" />
              Final Remaining Balance
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#414FA8] mt-1 tabular-nums">
              {formatINR(result.finalBalance)}
            </div>
            <div className="text-xs font-bold text-emerald-700 mt-0.5">
              ≈ {formatShortINR(result.finalBalance)} left after {tenureYears} yrs
            </div>
          </div>

          {result.depletedMonth ? (
            <div className="p-3 rounded bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Corpus runs out in{' '}
                <strong>
                  {Math.floor(result.depletedMonth / 12)}y {result.depletedMonth % 12}m
                </strong>
                . Lower monthly SWP or keep annual withdrawal rate under 6%–7% for perpetual income.
              </span>
            </div>
          ) : (
            <div className="p-3 rounded bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Sustainable Plan! Annual withdrawal rate is <strong>{result.withdrawalRateAnnual.toFixed(1)}%</strong> and your corpus lasts the full {tenureYears} years.
              </span>
            </div>
          )}

          <div className="space-y-2 text-xs tabular-nums">
            <div className="flex justify-between">
              <span className="text-gray-600">Initial Investment</span>
              <span className="font-bold text-gray-900">{formatINR(corpus)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Monthly Income Withdrawn</span>
              <span className="font-bold text-emerald-700">{formatINR(result.totalWithdrawn)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Net Wealth Created (Profit)</span>
              <span className="font-bold text-[#414FA8]">{formatShortINR(result.totalProfit)}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-200">
            <WhatsAppShareButton
              title="SWP Monthly Income Calculator - SizeSnap"
              message={`My SWP Plan: ${formatShortINR(corpus)} gives ${formatINR(monthlyWithdrawal)}/mo for ${tenureYears} yrs (Total withdrawn: ${formatShortINR(result.totalWithdrawn)}, Balance left: ${formatShortINR(result.finalBalance)})!`}
              showCopyLink
            />
          </div>
        </div>
      </div>

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          SWP Tax Advantage: Unlike Bank FDs where 100% of interest is taxed every year, in a Mutual Fund SWP only the capital gains portion of each monthly withdrawal is taxable.
        </span>
      </p>
    </div>
  );
}
