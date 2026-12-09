'use client';

import React, { useMemo, useState } from 'react';
import { TrendingUp, RotateCcw, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

function formatINR(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

function formatShortINR(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1e7) return `₹${(value / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `₹${(value / 1e5).toFixed(2)} Lakh`;
  if (abs >= 1e3) return `₹${(value / 1e3).toFixed(1)} K`;
  return formatINR(value);
}

interface YearlyRow {
  year: number;
  monthlySip: number;
  invested: number;
  returns: number;
  totalValue: number;
}

export function SipCalculatorTool() {
  const [monthlySip, setMonthlySip] = useState<number>(10000);
  const [expectedReturn, setExpectedReturn] = useState<number>(12);
  const [tenureYears, setTenureYears] = useState<number>(15);
  const [stepUpPercent, setStepUpPercent] = useState<number>(10);
  const [showSchedule, setShowSchedule] = useState<boolean>(false);

  const result = useMemo(() => {
    const monthlyRate = expectedReturn / 12 / 100;
    let totalInvested = 0;
    let corpus = 0;
    let currentSip = monthlySip;
    const schedule: YearlyRow[] = [];

    for (let yr = 1; yr <= tenureYears; yr++) {
      for (let m = 1; m <= 12; m++) {
        totalInvested += currentSip;
        corpus = (corpus + currentSip) * (1 + monthlyRate);
      }
      schedule.push({
        year: yr,
        monthlySip: currentSip,
        invested: totalInvested,
        returns: Math.max(0, corpus - totalInvested),
        totalValue: corpus,
      });
      if (stepUpPercent > 0) {
        currentSip = currentSip * (1 + stepUpPercent / 100);
      }
    }

    // Regular SIP without step-up for comparison
    let regularCorpus = 0;
    const regularInvested = monthlySip * 12 * tenureYears;
    for (let m = 1; m <= tenureYears * 12; m++) {
      regularCorpus = (regularCorpus + monthlySip) * (1 + monthlyRate);
    }

    const estReturns = Math.max(0, corpus - totalInvested);
    const investedPct = corpus > 0 ? Math.min(100, (totalInvested / corpus) * 100) : 0;
    const extraFromStepUp = Math.max(0, corpus - regularCorpus);
    const wealthMultiple = totalInvested > 0 ? corpus / totalInvested : 0;

    return {
      totalInvested,
      estReturns,
      totalValue: corpus,
      investedPct,
      returnsPct: 100 - investedPct,
      regularCorpus,
      regularInvested,
      extraFromStepUp,
      wealthMultiple,
      schedule,
    };
  }, [monthlySip, expectedReturn, tenureYears, stepUpPercent]);

  const handleReset = () => {
    setMonthlySip(10000);
    setExpectedReturn(12);
    setTenureYears(15);
    setStepUpPercent(10);
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      {/* Quick Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-gray-500 uppercase mr-1">Presets:</span>
          {[
            { label: '₹5K / 15Y', sip: 5000, rate: 12, yrs: 15, step: 0 },
            { label: '₹10K + 10% Step-Up', sip: 10000, rate: 12, yrs: 15, step: 10 },
            { label: '₹25K Crorepati Plan', sip: 25000, rate: 12, yrs: 15, step: 10 },
            { label: '₹15K / 20Y Retirement', sip: 15000, rate: 13, yrs: 20, step: 10 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setMonthlySip(preset.sip);
                setExpectedReturn(preset.rate);
                setTenureYears(preset.yrs);
                setStepUpPercent(preset.step);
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

      {/* Inputs + Output Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Monthly SIP */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="sip-monthly" className="text-xs sm:text-sm font-bold text-gray-800">
                Monthly SIP Investment (₹)
              </label>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                <span className="text-xs font-bold text-gray-500 mr-1">₹</span>
                <input
                  id="sip-monthly"
                  type="number"
                  min={500}
                  max={500000}
                  step={500}
                  value={monthlySip}
                  onChange={(e) => setMonthlySip(Math.max(500, Math.min(500000, Number(e.target.value) || 500)))}
                  className="w-24 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              min={500}
              max={200000}
              step={500}
              value={Math.min(200000, monthlySip)}
              onChange={(e) => setMonthlySip(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-medium">
              <span>₹500</span>
              <span>₹50,000</span>
              <span>₹2,00,000</span>
            </div>
          </div>

          {/* Expected Return */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="sip-rate" className="text-xs sm:text-sm font-bold text-gray-800">
                Expected Annual Return (p.a.)
              </label>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                <input
                  id="sip-rate"
                  type="number"
                  min={1}
                  max={30}
                  step={0.5}
                  value={expectedReturn}
                  onChange={(e) => setExpectedReturn(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
                  className="w-16 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                />
                <span className="text-xs font-bold text-gray-500 ml-1">%</span>
              </div>
            </div>
            <input
              type="range"
              min={6}
              max={24}
              step={0.5}
              value={Math.min(24, Math.max(6, expectedReturn))}
              onChange={(e) => setExpectedReturn(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-medium">
              <span>6% (Debt)</span>
              <span>12% (Nifty 50 Avg)</span>
              <span>24% (Aggressive)</span>
            </div>
          </div>

          {/* Tenure */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="sip-years" className="text-xs sm:text-sm font-bold text-gray-800">
                Investment Duration (Years)
              </label>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                <input
                  id="sip-years"
                  type="number"
                  min={1}
                  max={40}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Math.max(1, Math.min(40, Number(e.target.value) || 1)))}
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
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-medium">
              <span>1 Yr</span>
              <span>15 Yrs</span>
              <span>40 Yrs</span>
            </div>
          </div>

          {/* Annual Step-Up */}
          <div className="space-y-2 p-3.5 rounded-[6px] bg-[#F8F9FE] border border-[#E1E6FA]">
            <div className="flex items-center justify-between gap-2">
              <div>
                <label htmlFor="sip-stepup" className="text-xs sm:text-sm font-bold text-gray-900">
                  Annual Step-Up (Top-Up %)
                </label>
                <p className="text-[11px] text-gray-500">
                  Increase SIP every year as your salary grows (set 0% for regular SIP).
                </p>
              </div>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-white px-2.5 py-1">
                <input
                  id="sip-stepup"
                  type="number"
                  min={0}
                  max={25}
                  step={1}
                  value={stepUpPercent}
                  onChange={(e) => setStepUpPercent(Math.max(0, Math.min(25, Number(e.target.value) || 0)))}
                  className="w-12 text-right text-sm font-bold text-emerald-700 bg-transparent focus:outline-none"
                />
                <span className="text-xs font-bold text-gray-500 ml-1">%</span>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={25}
              step={1}
              value={stepUpPercent}
              onChange={(e) => setStepUpPercent(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Summary Output Panel */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 space-y-4">
          <div className="text-center pb-3 border-b border-gray-200">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
              Projected Total Corpus
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#414FA8] mt-1 tabular-nums">
              {formatINR(result.totalValue)}
            </div>
            <div className="text-xs font-bold text-emerald-700 mt-0.5">
              ≈ {formatShortINR(result.totalValue)} ({result.wealthMultiple.toFixed(2)}x Wealth)
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 font-medium flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#414FA8] inline-block" />
                Total Amount Invested
              </span>
              <span className="font-bold text-gray-900 tabular-nums">
                {formatINR(result.totalInvested)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 font-medium flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-500 inline-block" />
                Estimated Wealth Gain
              </span>
              <span className="font-bold text-emerald-700 tabular-nums">
                +{formatINR(result.estReturns)}
              </span>
            </div>
          </div>

          {/* Stacked Bar */}
          <div className="space-y-1">
            <div className="h-3.5 w-full rounded-full overflow-hidden bg-gray-200 flex">
              <div
                className="bg-[#414FA8] h-full transition-all duration-300"
                style={{ width: `${result.investedPct.toFixed(1)}%` }}
              />
              <div
                className="bg-emerald-500 h-full transition-all duration-300"
                style={{ width: `${result.returnsPct.toFixed(1)}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-semibold text-gray-500">
              <span>Invested: {result.investedPct.toFixed(1)}%</span>
              <span>Returns: {result.returnsPct.toFixed(1)}%</span>
            </div>
          </div>

          {stepUpPercent > 0 && result.extraFromStepUp > 0 && (
            <div className="p-3 rounded-[4px] bg-emerald-50 border border-emerald-200 text-xs space-y-1">
              <div className="font-bold text-emerald-800 flex items-center gap-1.5">
                <TrendingUp className="h-3.5 w-3.5" />
                Step-Up Advantage (+{stepUpPercent}%/yr)
              </div>
              <p className="text-[11px] text-emerald-900 leading-relaxed">
                You build <strong>{formatShortINR(result.extraFromStepUp)} extra</strong> compared to a flat {formatINR(monthlySip)}/mo SIP ({formatShortINR(result.regularCorpus)}).
              </p>
            </div>
          )}

          <div className="pt-2 border-t border-gray-200">
            <WhatsAppShareButton
              title="SIP & Step-Up SIP Calculator - SizeSnap"
              message={`My ${tenureYears}-Year SIP Plan (${formatINR(monthlySip)}/mo @ ${expectedReturn}%${stepUpPercent > 0 ? ` with ${stepUpPercent}% Step-Up` : ''}) grows to ${formatShortINR(result.totalValue)}! Calculate yours:`}
              showCopyLink
            />
          </div>
        </div>
      </div>

      {/* Expandable Year-by-Year Schedule */}
      <div className="border-t border-gray-100 pt-4">
        <button
          type="button"
          onClick={() => setShowSchedule((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#414FA8] hover:underline cursor-pointer"
        >
          {showSchedule ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          {showSchedule ? 'Hide' : 'View'} Year-by-Year SIP Growth Schedule ({tenureYears} Years)
        </button>

        {showSchedule && (
          <div className="mt-3 overflow-x-auto border border-gray-200 rounded-[4px]">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-gray-50 text-gray-600 uppercase text-[10px]">
                <tr>
                  <th className="py-2 px-3 border-b">Year</th>
                  <th className="py-2 px-3 border-b text-right">Monthly SIP</th>
                  <th className="py-2 px-3 border-b text-right">Total Invested</th>
                  <th className="py-2 px-3 border-b text-right">Est. Gains</th>
                  <th className="py-2 px-3 border-b text-right">Year-End Corpus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 tabular-nums">
                {result.schedule.map((row) => (
                  <tr key={row.year} className="hover:bg-gray-50">
                    <td className="py-2 px-3 font-semibold text-gray-800">Year {row.year}</td>
                    <td className="py-2 px-3 text-right text-gray-600">{formatINR(row.monthlySip)}</td>
                    <td className="py-2 px-3 text-right text-gray-700">{formatINR(row.invested)}</td>
                    <td className="py-2 px-3 text-right text-emerald-700 font-medium">
                      +{formatINR(row.returns)}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-gray-900">
                      {formatINR(row.totalValue)}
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
          Estimation disclaimer: Mutual fund returns are market-linked and do not guarantee fixed returns. Calculations assume monthly compounding for planning purposes.
        </span>
      </p>
    </div>
  );
}
