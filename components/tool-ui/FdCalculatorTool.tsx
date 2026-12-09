'use client';

import React, { useMemo, useState } from 'react';
import { Landmark, RotateCcw, AlertCircle, Info } from 'lucide-react';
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

type CompoundFreq = 'quarterly' | 'monthly' | 'half-yearly' | 'yearly';

const FREQ_N: Record<CompoundFreq, number> = {
  monthly: 12,
  quarterly: 4,
  'half-yearly': 2,
  yearly: 1,
};

export function FdCalculatorTool() {
  const [principal, setPrincipal] = useState<number>(500000);
  const [baseRate, setBaseRate] = useState<number>(7.1);
  const [isSeniorCitizen, setIsSeniorCitizen] = useState<boolean>(false);
  const [years, setYears] = useState<number>(5);
  const [extraMonths, setExtraMonths] = useState<number>(0);
  const [frequency, setFrequency] = useState<CompoundFreq>('quarterly');

  const result = useMemo(() => {
    const effectiveRate = baseRate + (isSeniorCitizen ? 0.5 : 0);
    const totalYears = Math.max(1 / 12, years + extraMonths / 12);
    const n = FREQ_N[frequency];
    const r = effectiveRate / 100;

    // Standard Indian Bank FD compound formula: A = P * (1 + r/n)^(n*t)
    const maturityAmount = principal * Math.pow(1 + r / n, n * totalYears);
    const totalInterest = Math.max(0, maturityAmount - principal);
    const effectiveAnnualYield = (Math.pow(1 + r / n, n) - 1) * 100;
    const avgAnnualInterest = totalInterest / totalYears;
    const tdsLimit = isSeniorCitizen ? 100000 : 50000;
    const mayTriggerTds = avgAnnualInterest > tdsLimit;
    const principalPct = maturityAmount > 0 ? (principal / maturityAmount) * 100 : 100;

    return {
      effectiveRate,
      totalYears,
      maturityAmount,
      totalInterest,
      effectiveAnnualYield,
      avgAnnualInterest,
      tdsLimit,
      mayTriggerTds,
      principalPct,
      interestPct: 100 - principalPct,
    };
  }, [principal, baseRate, isSeniorCitizen, years, extraMonths, frequency]);

  const handleReset = () => {
    setPrincipal(500000);
    setBaseRate(7.1);
    setIsSeniorCitizen(false);
    setYears(5);
    setExtraMonths(0);
    setFrequency('quarterly');
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      {/* Bank Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-gray-500 uppercase mr-1">Popular Tenures:</span>
          {[
            { label: '1 Yr (6.8%)', p: 200000, r: 6.8, y: 1, m: 0 },
            { label: '3 Yr (7.0%)', p: 500000, r: 7.0, y: 3, m: 0 },
            { label: '5 Yr Tax-Saver (7.25%)', p: 150000, r: 7.25, y: 5, m: 0 },
            { label: '₹10L / 5 Yr', p: 1000000, r: 7.5, y: 5, m: 0 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setPrincipal(preset.p);
                setBaseRate(preset.r);
                setYears(preset.y);
                setExtraMonths(preset.m);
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
        {/* Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Deposit Amount */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="fd-principal" className="text-xs sm:text-sm font-bold text-gray-800">
                Total Deposit Amount (₹)
              </label>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                <span className="text-xs font-bold text-gray-500 mr-1">₹</span>
                <input
                  id="fd-principal"
                  type="number"
                  min={5000}
                  max={50000000}
                  step={5000}
                  value={principal}
                  onChange={(e) => setPrincipal(Math.max(5000, Math.min(50000000, Number(e.target.value) || 5000)))}
                  className="w-28 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              min={10000}
              max={10000000}
              step={10000}
              value={Math.min(10000000, principal)}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-medium">
              <span>₹10K</span>
              <span>₹25 Lakh</span>
              <span>₹1 Crore</span>
            </div>
          </div>

          {/* Interest Rate + Senior Citizen Toggle */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="fd-rate" className="text-xs sm:text-sm font-bold text-gray-800">
                Interest Rate (p.a.)
              </label>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                <input
                  id="fd-rate"
                  type="number"
                  min={2}
                  max={14}
                  step={0.05}
                  value={baseRate}
                  onChange={(e) => setBaseRate(Math.max(2, Math.min(14, Number(e.target.value) || 2)))}
                  className="w-16 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                />
                <span className="text-xs font-bold text-gray-500 ml-1">%</span>
              </div>
            </div>
            <input
              type="range"
              min={4}
              max={11}
              step={0.05}
              value={Math.min(11, Math.max(4, baseRate))}
              onChange={(e) => setBaseRate(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
            <label className="inline-flex items-center gap-2 pt-1 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isSeniorCitizen}
                onChange={(e) => setIsSeniorCitizen(e.target.checked)}
                className="h-4 w-4 accent-[#414FA8] rounded"
              />
              <span className="text-xs font-semibold text-gray-700">
                Senior Citizen (60+ yrs) — Add <strong>+0.50%</strong> extra bank rate ({result.effectiveRate.toFixed(2)}% total)
              </span>
            </label>
          </div>

          {/* Tenure */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="fd-years" className="text-xs font-bold text-gray-800 block">
                Tenure (Years): {years}
              </label>
              <input
                id="fd-years"
                type="range"
                min={0}
                max={20}
                step={1}
                value={years}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setYears(val);
                  if (val === 0 && extraMonths === 0) setExtraMonths(6);
                }}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="fd-months" className="text-xs font-bold text-gray-800 block">
                Extra Months: {extraMonths}
              </label>
              <input
                id="fd-months"
                type="range"
                min={0}
                max={11}
                step={1}
                value={extraMonths}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setExtraMonths(val);
                  if (years === 0 && val === 0) setYears(1);
                }}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
            </div>
          </div>

          {/* Compounding Frequency */}
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-gray-800 block">Compounding Frequency</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  { id: 'quarterly', label: 'Quarterly (Std)' },
                  { id: 'monthly', label: 'Monthly' },
                  { id: 'half-yearly', label: 'Half-Yearly' },
                  { id: 'yearly', label: 'Yearly' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFrequency(opt.id)}
                  className={`py-2 px-2.5 text-xs font-semibold rounded-[4px] border transition-colors cursor-pointer ${
                    frequency === opt.id
                      ? 'bg-[#414FA8] text-white border-[#414FA8]'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-[#414FA8]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Output */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 space-y-4">
          <div className="text-center pb-3 border-b border-gray-200">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 flex items-center justify-center gap-1">
              <Landmark className="h-3.5 w-3.5 text-[#414FA8]" />
              Estimated Maturity Value
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#414FA8] mt-1 tabular-nums">
              {formatINR(result.maturityAmount)}
            </div>
            <div className="text-xs font-bold text-emerald-700 mt-0.5">
              ≈ {formatShortINR(result.maturityAmount)}
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">Principal Invested</span>
              <span className="font-bold text-gray-900 tabular-nums">{formatINR(principal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Interest Earned</span>
              <span className="font-bold text-emerald-700 tabular-nums">
                +{formatINR(result.totalInterest)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Applied Interest Rate</span>
              <span className="font-bold text-gray-900">{result.effectiveRate.toFixed(2)}% p.a.</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Effective Annual Yield</span>
              <span className="font-bold text-[#414FA8]">
                {result.effectiveAnnualYield.toFixed(2)}% p.a.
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
                className="bg-emerald-500 h-full transition-all"
                style={{ width: `${result.interestPct.toFixed(1)}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-semibold text-gray-500">
              <span>Principal: {result.principalPct.toFixed(1)}%</span>
              <span>Interest: {result.interestPct.toFixed(1)}%</span>
            </div>
          </div>

          {result.mayTriggerTds && (
            <div className="p-3 rounded-[4px] bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>TDS Alert:</strong> Average annual interest ({formatINR(result.avgAnnualInterest)}/yr) exceeds {formatINR(result.tdsLimit)}/yr ({isSeniorCitizen ? 'Senior Citizen' : 'Regular'} threshold). Banks may deduct 10% TDS unless Form 15G/15H is submitted.
              </span>
            </div>
          )}

          <div className="pt-2 border-t border-gray-200">
            <WhatsAppShareButton
              title="Fixed Deposit (FD) Calculator - SizeSnap"
              message={`FD Maturity Estimate: ${formatINR(principal)} @ ${result.effectiveRate.toFixed(2)}% for ${years}y${extraMonths ? ` ${extraMonths}m` : ''} grows to ${formatINR(result.maturityAmount)} (+${formatINR(result.totalInterest)} interest). Check yours:`}
              showCopyLink
            />
          </div>
        </div>
      </div>

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          Estimation disclaimer: Indian banks (SBI, HDFC, ICICI, Post Office) typically compound cumulative FDs quarterly. Actual payout may vary slightly by day-count convention and applicable TDS.
        </span>
      </p>
    </div>
  );
}
