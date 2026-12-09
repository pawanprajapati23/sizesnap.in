'use client';

import React, { useMemo, useState } from 'react';
import { ShieldCheck, RotateCcw, Info } from 'lucide-react';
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

export function EpfCalculatorTool() {
  const [monthlyBasic, setMonthlyBasic] = useState<number>(40000);
  const [currentAge, setCurrentAge] = useState<number>(28);
  const [retireAge, setRetireAge] = useState<number>(58);
  const [currentBalance, setCurrentBalance] = useState<number>(200000);
  const [annualHike, setAnnualHike] = useState<number>(7);
  const [epfRate, setEpfRate] = useState<number>(8.25);

  const result = useMemo(() => {
    const years = Math.max(1, retireAge - currentAge);
    let balance = currentBalance;
    let basic = monthlyBasic;
    let totalEmpContrib = 0;
    let totalEmployerContrib = 0;

    for (let yr = 1; yr <= years; yr++) {
      const empMonthly = basic * 0.12;
      // Employer contributes 12% of Basic: 8.33% capped at ₹1,250 goes to EPS, rest goes to EPF
      const epsMonthly = Math.min(basic, 15000) * 0.0833;
      const employerEpfMonthly = Math.max(0, basic * 0.12 - epsMonthly);

      const yrEmp = empMonthly * 12;
      const yrEmpr = employerEpfMonthly * 12;
      totalEmpContrib += yrEmp;
      totalEmployerContrib += yrEmpr;

      // Approximate monthly average balance interest credited at year-end
      const interest = (balance + (yrEmp + yrEmpr) * 0.54) * (epfRate / 100);
      balance = balance + yrEmp + yrEmpr + interest;
      basic = basic * (1 + annualHike / 100);
    }

    const totalContrib = currentBalance + totalEmpContrib + totalEmployerContrib;
    const totalInterest = Math.max(0, balance - totalContrib);

    return {
      years,
      finalCorpus: balance,
      totalEmpContrib,
      totalEmployerContrib,
      totalInterest,
    };
  }, [monthlyBasic, currentAge, retireAge, currentBalance, annualHike, epfRate]);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Monthly Basic + DA (₹)</label>
              <input
                type="number"
                min={5000}
                step={2500}
                value={monthlyBasic}
                onChange={(e) => setMonthlyBasic(Math.max(5000, Number(e.target.value) || 5000))}
                className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-bold text-[#414FA8]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Existing EPF Balance (₹)</label>
              <input
                type="number"
                min={0}
                step={25000}
                value={currentBalance}
                onChange={(e) => setCurrentBalance(Math.max(0, Number(e.target.value) || 0))}
                className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-bold text-gray-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">Current Age</label>
              <input
                type="number"
                min={18}
                max={57}
                value={currentAge}
                onChange={(e) => setCurrentAge(Math.max(18, Math.min(57, Number(e.target.value) || 25)))}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">Retire Age</label>
              <input
                type="number"
                min={currentAge + 1}
                max={65}
                value={retireAge}
                onChange={(e) => setRetireAge(Math.max(currentAge + 1, Math.min(65, Number(e.target.value) || 58)))}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">Annual Hike %</label>
              <input
                type="number"
                min={0}
                max={20}
                step={1}
                value={annualHike}
                onChange={(e) => setAnnualHike(Math.max(0, Math.min(20, Number(e.target.value) || 0)))}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-700 block mb-1">EPF Rate %</label>
              <input
                type="number"
                min={6}
                max={10}
                step={0.05}
                value={epfRate}
                onChange={(e) => setEpfRate(Math.max(6, Math.min(10, Number(e.target.value) || 8.25)))}
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMonthlyBasic(40000);
              setCurrentAge(28);
              setRetireAge(58);
              setCurrentBalance(200000);
              setAnnualHike(7);
              setEpfRate(8.25);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-[#414FA8] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
          </button>
        </div>

        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 space-y-4">
          <div className="text-center pb-3 border-b border-gray-200">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 mb-1">
              <ShieldCheck className="h-3 w-3" /> EPF Corpus at Age {retireAge}
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#414FA8] tabular-nums">
              {formatINR(result.finalCorpus)}
            </div>
            <div className="text-xs font-bold text-emerald-700 mt-0.5">
              ≈ {formatShortINR(result.finalCorpus)} ({result.years} yrs compounding)
            </div>
          </div>

          <div className="space-y-2 text-xs tabular-nums">
            <div className="flex justify-between">
              <span className="text-gray-600">Your Total Contribution (12%)</span>
              <span className="font-bold text-gray-900">{formatShortINR(result.totalEmpContrib)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Employer EPF Share (excl. EPS)</span>
              <span className="font-bold text-gray-900">{formatShortINR(result.totalEmployerContrib)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Compound Interest ({epfRate}%)</span>
              <span className="font-bold text-emerald-700">+{formatShortINR(result.totalInterest)}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-200">
            <WhatsAppShareButton
              title="EPF / PF Retirement Corpus Calculator India - SizeSnap"
              message={`My projected EPF corpus at age ${retireAge} (at ${epfRate}% EPFO rate) is ${formatShortINR(result.finalCorpus)}! Check yours:`}
              showCopyLink
            />
          </div>
        </div>
      </div>

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          Models EPFO split: 12% employee share + Employer 12% minus ₹1,250/mo EPS pension cap (8.33% of ₹15,000). Interest on employee EPF deposits above ₹2.5 Lakh/year is taxable per current Indian rules.
        </span>
      </p>
    </div>
  );
}
