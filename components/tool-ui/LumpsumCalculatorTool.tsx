'use client';

import React, { useMemo, useState } from 'react';
import { LineChart, RotateCcw, Info } from 'lucide-react';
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

type Mode = 'lumpsum' | 'cagr';

export function LumpsumCalculatorTool() {
  const [mode, setMode] = useState<Mode>('lumpsum');

  // Lumpsum Future Value inputs
  const [investment, setInvestment] = useState<number>(500000);
  const [expectedRate, setExpectedRate] = useState<number>(12);
  const [years, setYears] = useState<number>(15);

  // CAGR inputs
  const [initialVal, setInitialVal] = useState<number>(200000);
  const [finalVal, setFinalVal] = useState<number>(650000);
  const [cagrYears, setCagrYears] = useState<number>(10);

  const lumpsumResult = useMemo(() => {
    const futureValue = investment * Math.pow(1 + expectedRate / 100, years);
    const estReturns = Math.max(0, futureValue - investment);
    const wealthMultiple = investment > 0 ? futureValue / investment : 0;
    const investedPct = futureValue > 0 ? (investment / futureValue) * 100 : 100;

    return {
      futureValue,
      estReturns,
      wealthMultiple,
      investedPct,
      returnsPct: 100 - investedPct,
    };
  }, [investment, expectedRate, years]);

  const cagrResult = useMemo(() => {
    const safeInitial = Math.max(1, initialVal);
    const safeFinal = Math.max(1, finalVal);
    const safeYears = Math.max(0.5, cagrYears);
    const cagr = (Math.pow(safeFinal / safeInitial, 1 / safeYears) - 1) * 100;
    const totalGain = safeFinal - safeInitial;
    const absoluteReturn = ((safeFinal - safeInitial) / safeInitial) * 100;
    const multiple = safeFinal / safeInitial;

    return { cagr, totalGain, absoluteReturn, multiple };
  }, [initialVal, finalVal, cagrYears]);

  const handleReset = () => {
    setInvestment(500000);
    setExpectedRate(12);
    setYears(15);
    setInitialVal(200000);
    setFinalVal(650000);
    setCagrYears(10);
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="inline-flex rounded-[4px] border border-gray-200 bg-gray-50 p-1">
          <button
            type="button"
            onClick={() => setMode('lumpsum')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-[3px] transition-colors cursor-pointer ${
              mode === 'lumpsum'
                ? 'bg-[#414FA8] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Lumpsum Future Value
          </button>
          <button
            type="button"
            onClick={() => setMode('cagr')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-[3px] transition-colors cursor-pointer ${
              mode === 'cagr'
                ? 'bg-[#414FA8] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            CAGR Calculator
          </button>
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

      {mode === 'lumpsum' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            {/* One-Time Investment */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="ls-amount" className="text-xs sm:text-sm font-bold text-gray-800">
                  One-Time Lumpsum Investment (₹)
                </label>
                <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                  <span className="text-xs font-bold text-gray-500 mr-1">₹</span>
                  <input
                    id="ls-amount"
                    type="number"
                    min={1000}
                    max={50000000}
                    step={5000}
                    value={investment}
                    onChange={(e) => setInvestment(Math.max(1000, Math.min(50000000, Number(e.target.value) || 1000)))}
                    className="w-28 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                  />
                </div>
              </div>
              <input
                type="range"
                min={10000}
                max={10000000}
                step={10000}
                value={Math.min(10000000, investment)}
                onChange={(e) => setInvestment(Number(e.target.value))}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-medium">
                <span>₹10K</span>
                <span>₹25 Lakh</span>
                <span>₹1 Crore</span>
              </div>
            </div>

            {/* Expected Return */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="ls-rate" className="text-xs sm:text-sm font-bold text-gray-800">
                  Expected Annual Return (CAGR %)
                </label>
                <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                  <input
                    id="ls-rate"
                    type="number"
                    min={1}
                    max={30}
                    step={0.5}
                    value={expectedRate}
                    onChange={(e) => setExpectedRate(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
                    className="w-16 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                  />
                  <span className="text-xs font-bold text-gray-500 ml-1">%</span>
                </div>
              </div>
              <input
                type="range"
                min={5}
                max={25}
                step={0.5}
                value={Math.min(25, Math.max(5, expectedRate))}
                onChange={(e) => setExpectedRate(Number(e.target.value))}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
            </div>

            {/* Tenure */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="ls-years" className="text-xs sm:text-sm font-bold text-gray-800">
                  Investment Horizon (Years)
                </label>
                <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                  <input
                    id="ls-years"
                    type="number"
                    min={1}
                    max={40}
                    step={1}
                    value={years}
                    onChange={(e) => setYears(Math.max(1, Math.min(40, Number(e.target.value) || 1)))}
                    className="w-14 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                  />
                  <span className="text-xs font-bold text-gray-500 ml-1">Yrs</span>
                </div>
              </div>
              <input
                type="range"
                min={1}
                max={40}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
            </div>
          </div>

          {/* Output */}
          <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 space-y-4">
            <div className="text-center pb-3 border-b border-gray-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 flex items-center justify-center gap-1">
                <LineChart className="h-3.5 w-3.5 text-[#414FA8]" />
                Projected Future Value
              </span>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#414FA8] mt-1 tabular-nums">
                {formatINR(lumpsumResult.futureValue)}
              </div>
              <div className="text-xs font-bold text-emerald-700 mt-0.5">
                ≈ {formatShortINR(lumpsumResult.futureValue)} ({lumpsumResult.wealthMultiple.toFixed(2)}x Wealth)
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600">Invested Amount</span>
                <span className="font-bold text-gray-900 tabular-nums">{formatINR(investment)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Estimated Wealth Gain</span>
                <span className="font-bold text-emerald-700 tabular-nums">
                  +{formatINR(lumpsumResult.estReturns)}
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="h-3.5 w-full rounded-full overflow-hidden bg-gray-200 flex">
                <div
                  className="bg-[#414FA8] h-full transition-all"
                  style={{ width: `${lumpsumResult.investedPct.toFixed(1)}%` }}
                />
                <div
                  className="bg-emerald-500 h-full transition-all"
                  style={{ width: `${lumpsumResult.returnsPct.toFixed(1)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-semibold text-gray-500">
                <span>Principal: {lumpsumResult.investedPct.toFixed(1)}%</span>
                <span>Gains: {lumpsumResult.returnsPct.toFixed(1)}%</span>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-200">
              <WhatsAppShareButton
                title="Mutual Fund Lumpsum & CAGR Calculator - SizeSnap"
                message={`One-time ${formatShortINR(investment)} @ ${expectedRate}% for ${years} yrs grows to ${formatShortINR(lumpsumResult.futureValue)} (${lumpsumResult.wealthMultiple.toFixed(2)}x)! Calculate yours:`}
                showCopyLink
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="cagr-initial" className="text-xs sm:text-sm font-bold text-gray-800 block">
                Initial Investment Value (₹)
              </label>
              <input
                id="cagr-initial"
                type="number"
                min={1}
                step={1000}
                value={initialVal}
                onChange={(e) => setInitialVal(Math.max(1, Number(e.target.value) || 1))}
                className="w-full border border-gray-300 rounded-[4px] bg-gray-50 px-3 py-2 text-sm font-bold text-gray-900 focus:outline-none focus:border-[#414FA8]"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="cagr-final" className="text-xs sm:text-sm font-bold text-gray-800 block">
                Final / Current Portfolio Value (₹)
              </label>
              <input
                id="cagr-final"
                type="number"
                min={1}
                step={1000}
                value={finalVal}
                onChange={(e) => setFinalVal(Math.max(1, Number(e.target.value) || 1))}
                className="w-full border border-gray-300 rounded-[4px] bg-gray-50 px-3 py-2 text-sm font-bold text-gray-900 focus:outline-none focus:border-[#414FA8]"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="cagr-years" className="text-xs sm:text-sm font-bold text-gray-800 block">
                Holding Period (Years)
              </label>
              <input
                id="cagr-years"
                type="number"
                min={0.5}
                max={60}
                step={0.5}
                value={cagrYears}
                onChange={(e) => setCagrYears(Math.max(0.5, Math.min(60, Number(e.target.value) || 1)))}
                className="w-full border border-gray-300 rounded-[4px] bg-gray-50 px-3 py-2 text-sm font-bold text-gray-900 focus:outline-none focus:border-[#414FA8]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 space-y-4">
            <div className="text-center pb-3 border-b border-gray-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Annualized CAGR Return
              </span>
              <div
                className={`text-3xl font-extrabold mt-1 tabular-nums ${
                  cagrResult.cagr >= 0 ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {cagrResult.cagr >= 0 ? '+' : ''}
                {cagrResult.cagr.toFixed(2)}% p.a.
              </div>
              <div className="text-xs font-semibold text-gray-600 mt-0.5">
                Wealth Multiple: {cagrResult.multiple.toFixed(2)}x
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600">Absolute Return %</span>
                <span
                  className={`font-bold tabular-nums ${
                    cagrResult.absoluteReturn >= 0 ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {cagrResult.absoluteReturn >= 0 ? '+' : ''}
                  {cagrResult.absoluteReturn.toFixed(2)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Net Profit / Loss</span>
                <span
                  className={`font-bold tabular-nums ${
                    cagrResult.totalGain >= 0 ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {cagrResult.totalGain >= 0 ? '+' : ''}
                  {formatINR(cagrResult.totalGain)}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-200">
              <WhatsAppShareButton
                title="CAGR Calculator Online - SizeSnap"
                message={`My investment grew from ${formatINR(initialVal)} to ${formatINR(finalVal)} in ${cagrYears} yrs = ${cagrResult.cagr.toFixed(2)}% CAGR! Check yours:`}
                showCopyLink
              />
            </div>
          </div>
        </div>
      )}

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          Formula used: Future Value = P × (1 + r)^t and CAGR = (Final / Initial)^(1 / Years) − 1. For educational planning only; equity investments are subject to market risks.
        </span>
      </p>
    </div>
  );
}
