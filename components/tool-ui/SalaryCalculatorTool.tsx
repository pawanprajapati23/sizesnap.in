'use client';

import React, { useMemo, useState } from 'react';
import { Wallet, CheckCircle2, RotateCcw, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

function formatINR(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

/**
 * Computes Indian Income Tax under FY 2026-27 New Tax Regime (Post-Budget 2025 slabs):
 * 0 - 4L: 0% | 4 - 8L: 5% | 8 - 12L: 10% | 12 - 16L: 15% | 16 - 20L: 20% | 20 - 24L: 25% | >24L: 30%
 * Section 87A rebate makes tax zero up to ₹12,00,000 taxable income (+ marginal relief just above ₹12L).
 * Adds 4% Health & Education Cess.
 */
function calculateNewRegimeTax(taxableIncome: number): number {
  const income = Math.max(0, taxableIncome);
  let tax = 0;

  if (income > 2400000) tax += (income - 2400000) * 0.3;
  if (income > 2000000) tax += (Math.min(income, 2400000) - 2000000) * 0.25;
  if (income > 1600000) tax += (Math.min(income, 2000000) - 1600000) * 0.2;
  if (income > 1200000) tax += (Math.min(income, 1600000) - 1200000) * 0.15;
  if (income > 800000) tax += (Math.min(income, 1200000) - 800000) * 0.1;
  if (income > 400000) tax += (Math.min(income, 800000) - 400000) * 0.05;

  // Section 87A Rebate up to ₹12,00,000 taxable income + Marginal Relief
  if (income <= 1200000) {
    tax = 0;
  } else {
    const excessOver12L = income - 1200000;
    if (tax > excessOver12L) {
      tax = excessOver12L;
    }
  }

  return tax * 1.04; // + 4% Health & Education Cess
}

/**
 * Computes Indian Income Tax under Old Tax Regime:
 * 0 - 2.5L: 0% | 2.5 - 5L: 5% | 5 - 10L: 20% | >10L: 30%
 * Section 87A rebate up to ₹5,00,000 taxable income. Adds 4% Cess.
 */
function calculateOldRegimeTax(taxableIncome: number): number {
  const income = Math.max(0, taxableIncome);
  let tax = 0;

  if (income > 1000000) tax += (income - 1000000) * 0.3;
  if (income > 500000) tax += (Math.min(income, 1000000) - 500000) * 0.2;
  if (income > 250000) tax += (Math.min(income, 500000) - 250000) * 0.05;

  if (income <= 500000) {
    tax = 0;
  }

  return tax * 1.04;
}

export function SalaryCalculatorTool() {
  const [annualCtc, setAnnualCtc] = useState<number>(1200000);
  const [bonusPercent, setBonusPercent] = useState<number>(10);
  const [basicPercent, setBasicPercent] = useState<number>(40);
  const [employerPfIncluded, setEmployerPfIncluded] = useState<boolean>(true);
  const [capPfAt1800, setCapPfAt1800] = useState<boolean>(false);
  const [monthlyProfTax, setMonthlyProfTax] = useState<number>(200);
  const [oldRegimeDeductions, setOldRegimeDeductions] = useState<number>(250000);

  const result = useMemo(() => {
    const annualBonus = (annualCtc * bonusPercent) / 100;
    const fixedCtc = Math.max(0, annualCtc - annualBonus);
    const annualBasic = (fixedCtc * basicPercent) / 100;
    const rawPf = annualBasic * 0.12;
    const annualPf = capPfAt1800 ? Math.min(rawPf, 21600) : rawPf;

    const employerPf = employerPfIncluded ? annualPf : 0;
    const employeePf = annualPf;
    const annualProfTax = monthlyProfTax * 12;

    // Gross taxable salary (fixed + bonus - employer PF which is exempt up to statutory limit)
    const grossSalary = Math.max(0, annualCtc - employerPf);

    // New Regime FY 2026-27: ₹75,000 standard deduction
    const newTaxableIncome = Math.max(0, grossSalary - 75000);
    const newAnnualTax = calculateNewRegimeTax(newTaxableIncome);

    // Old Regime: ₹50,000 standard deduction + professional tax + user deductions (80C/80D/HRA/NPS)
    const oldTaxableIncome = Math.max(
      0,
      grossSalary - 50000 - annualProfTax - Math.max(0, oldRegimeDeductions)
    );
    const oldAnnualTax = calculateOldRegimeTax(oldTaxableIncome);

    const newAnnualInHand = Math.max(0, grossSalary - employeePf - annualProfTax - newAnnualTax);
    const oldAnnualInHand = Math.max(0, grossSalary - employeePf - annualProfTax - oldAnnualTax);

    const newMonthlyInHand = newAnnualInHand / 12;
    const oldMonthlyInHand = oldAnnualInHand / 12;

    const betterRegime: 'new' | 'old' | 'equal' =
      Math.abs(newAnnualTax - oldAnnualTax) < 100
        ? 'equal'
        : newAnnualTax < oldAnnualTax
          ? 'new'
          : 'old';
    const taxDifference = Math.abs(oldAnnualTax - newAnnualTax);

    return {
      grossSalary,
      annualBasic,
      annualBonus,
      employerPf,
      employeePf,
      annualProfTax,
      newTaxableIncome,
      oldTaxableIncome,
      newAnnualTax,
      oldAnnualTax,
      newAnnualInHand,
      oldAnnualInHand,
      newMonthlyInHand,
      oldMonthlyInHand,
      betterRegime,
      taxDifference,
    };
  }, [
    annualCtc,
    bonusPercent,
    basicPercent,
    employerPfIncluded,
    capPfAt1800,
    monthlyProfTax,
    oldRegimeDeductions,
  ]);

  const handleReset = () => {
    setAnnualCtc(1200000);
    setBonusPercent(10);
    setBasicPercent(40);
    setEmployerPfIncluded(true);
    setCapPfAt1800(false);
    setMonthlyProfTax(200);
    setOldRegimeDeductions(250000);
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      {/* CTC Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-gray-500 uppercase mr-1">CTC Packages:</span>
          {[
            { label: '₹6 LPA', ctc: 600000 },
            { label: '₹12 LPA', ctc: 1200000 },
            { label: '₹18 LPA', ctc: 1800000 },
            { label: '₹24 LPA', ctc: 2400000 },
            { label: '₹35 LPA', ctc: 3500000 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setAnnualCtc(preset.ctc)}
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

      {/* Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-4">
          {/* Annual CTC */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="sal-ctc" className="text-xs sm:text-sm font-bold text-gray-800">
                Annual CTC Package (₹)
              </label>
              <div className="flex items-center border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1">
                <span className="text-xs font-bold text-gray-500 mr-1">₹</span>
                <input
                  id="sal-ctc"
                  type="number"
                  min={200000}
                  max={20000000}
                  step={50000}
                  value={annualCtc}
                  onChange={(e) => setAnnualCtc(Math.max(200000, Math.min(20000000, Number(e.target.value) || 200000)))}
                  className="w-28 text-right text-sm font-bold text-[#414FA8] bg-transparent focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              min={300000}
              max={6000000}
              step={50000}
              value={Math.min(6000000, annualCtc)}
              onChange={(e) => setAnnualCtc(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-medium">
              <span>₹3 LPA</span>
              <span>₹20 LPA</span>
              <span>₹60 LPA</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="sal-bonus" className="text-xs font-bold text-gray-700 block">
                Variable / Bonus (% of CTC)
              </label>
              <input
                id="sal-bonus"
                type="number"
                min={0}
                max={40}
                step={1}
                value={bonusPercent}
                onChange={(e) => setBonusPercent(Math.max(0, Math.min(40, Number(e.target.value) || 0)))}
                className="w-full border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1.5 text-sm font-bold text-gray-900"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="sal-basic" className="text-xs font-bold text-gray-700 block">
                Basic Salary (% of Fixed)
              </label>
              <input
                id="sal-basic"
                type="number"
                min={30}
                max={60}
                step={5}
                value={basicPercent}
                onChange={(e) => setBasicPercent(Math.max(30, Math.min(60, Number(e.target.value) || 40)))}
                className="w-full border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1.5 text-sm font-bold text-gray-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="sal-pt" className="text-xs font-bold text-gray-700 block">
                Professional Tax (₹/month)
              </label>
              <input
                id="sal-pt"
                type="number"
                min={0}
                max={300}
                step={50}
                value={monthlyProfTax}
                onChange={(e) => setMonthlyProfTax(Math.max(0, Math.min(300, Number(e.target.value) || 0)))}
                className="w-full border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1.5 text-sm font-bold text-gray-900"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="sal-old-ded" className="text-xs font-bold text-gray-700 block">
                Old Regime 80C/HRA/80D (₹)
              </label>
              <input
                id="sal-old-ded"
                type="number"
                min={0}
                max={1500000}
                step={25000}
                value={oldRegimeDeductions}
                onChange={(e) => setOldRegimeDeductions(Math.max(0, Number(e.target.value) || 0))}
                className="w-full border border-gray-300 rounded-[4px] bg-gray-50 px-2.5 py-1.5 text-sm font-bold text-gray-900"
              />
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-700">
              <input
                type="checkbox"
                checked={employerPfIncluded}
                onChange={(e) => setEmployerPfIncluded(e.target.checked)}
                className="h-4 w-4 accent-[#414FA8]"
              />
              <span>Employer PF contribution is part of CTC (standard in Indian IT/MNC offers)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-700">
              <input
                type="checkbox"
                checked={capPfAt1800}
                onChange={(e) => setCapPfAt1800(e.target.checked)}
                className="h-4 w-4 accent-[#414FA8]"
              />
              <span>Cap EPF at ₹1,800/month statutory minimum (instead of 12% of Basic)</span>
            </label>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="lg:col-span-6 space-y-4">
          {/* Recommendation Banner */}
          <div className="p-3.5 rounded-[6px] bg-emerald-50 border border-emerald-200 flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-900 leading-relaxed">
              {result.betterRegime === 'equal' ? (
                <span>
                  Both regimes result in nearly identical tax ({formatINR(result.newAnnualTax)}/yr). <strong>New Tax Regime</strong> requires zero investment proofs.
                </span>
              ) : result.betterRegime === 'new' ? (
                <span>
                  <strong>FY 2026–27 New Tax Regime</strong> saves you{' '}
                  <strong>{formatINR(result.taxDifference)}/year</strong> ({formatINR(result.taxDifference / 12)}/month) more in-hand with zero paperwork!
                </span>
              ) : (
                <span>
                  <strong>Old Tax Regime</strong> saves you{' '}
                  <strong>{formatINR(result.taxDifference)}/year</strong> because your deductions ({formatINR(oldRegimeDeductions)}) are high.
                </span>
              )}
            </div>
          </div>

          {/* Side-by-Side Regime Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              className={`p-4 rounded-[6px] border ${
                result.betterRegime === 'new' || result.betterRegime === 'equal'
                  ? 'border-[#414FA8] bg-[#F8F9FE]'
                  : 'border-gray-200 bg-gray-50'
              } space-y-2`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase text-[#414FA8]">
                  New Regime (FY 26–27)
                </span>
                {(result.betterRegime === 'new' || result.betterRegime === 'equal') && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                    Best
                  </span>
                )}
              </div>
              <div>
                <div className="text-[11px] text-gray-500">Monthly In-Hand</div>
                <div className="text-xl sm:text-2xl font-extrabold text-gray-900 tabular-nums">
                  {formatINR(result.newMonthlyInHand)}
                </div>
              </div>
              <div className="text-[11px] text-gray-600 space-y-1 pt-2 border-t border-gray-200/80 tabular-nums">
                <div className="flex justify-between">
                  <span>Annual In-Hand</span>
                  <span className="font-bold text-gray-900">{formatINR(result.newAnnualInHand)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Annual Income Tax</span>
                  <span className="font-bold text-rose-600">{formatINR(result.newAnnualTax)}</span>
                </div>
              </div>
            </div>

            <div
              className={`p-4 rounded-[6px] border ${
                result.betterRegime === 'old'
                  ? 'border-[#414FA8] bg-[#F8F9FE]'
                  : 'border-gray-200 bg-gray-50'
              } space-y-2`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase text-gray-700">
                  Old Regime (With 80C)
                </span>
                {result.betterRegime === 'old' && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                    Best
                  </span>
                )}
              </div>
              <div>
                <div className="text-[11px] text-gray-500">Monthly In-Hand</div>
                <div className="text-xl sm:text-2xl font-extrabold text-gray-900 tabular-nums">
                  {formatINR(result.oldMonthlyInHand)}
                </div>
              </div>
              <div className="text-[11px] text-gray-600 space-y-1 pt-2 border-t border-gray-200/80 tabular-nums">
                <div className="flex justify-between">
                  <span>Annual In-Hand</span>
                  <span className="font-bold text-gray-900">{formatINR(result.oldAnnualInHand)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Annual Income Tax</span>
                  <span className="font-bold text-rose-600">{formatINR(result.oldAnnualTax)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Monthly Salary Slip Breakdown */}
          <div className="border border-gray-200 rounded-[6px] overflow-hidden">
            <div className="bg-gray-50 px-3.5 py-2 border-b border-gray-200 text-xs font-bold text-gray-800 flex items-center gap-1.5">
              <Wallet className="h-3.5 w-3.5 text-[#414FA8]" />
              Estimated Monthly Salary Slip Breakdown (New Regime)
            </div>
            <div className="divide-y divide-gray-100 text-xs tabular-nums">
              <div className="flex justify-between px-3.5 py-2">
                <span className="text-gray-600">Monthly Gross (CTC − Employer PF)</span>
                <span className="font-bold text-gray-900">{formatINR(result.grossSalary / 12)}</span>
              </div>
              <div className="flex justify-between px-3.5 py-2">
                <span className="text-gray-600">Employee EPF Deduction</span>
                <span className="font-semibold text-amber-700">−{formatINR(result.employeePf / 12)}</span>
              </div>
              <div className="flex justify-between px-3.5 py-2">
                <span className="text-gray-600">Professional Tax</span>
                <span className="font-semibold text-amber-700">−{formatINR(monthlyProfTax)}</span>
              </div>
              <div className="flex justify-between px-3.5 py-2">
                <span className="text-gray-600">Monthly TDS (Income Tax + 4% Cess)</span>
                <span className="font-semibold text-rose-600">−{formatINR(result.newAnnualTax / 12)}</span>
              </div>
              <div className="flex justify-between px-3.5 py-2.5 bg-[#EEF1FB]/60 font-extrabold text-[#414FA8]">
                <span>Net Monthly Take-Home Salary</span>
                <span>{formatINR(result.newMonthlyInHand)}</span>
              </div>
            </div>
          </div>

          <WhatsAppShareButton
            title="CTC to In-Hand Salary Calculator (FY 2026-27) - SizeSnap"
            message={`For ₹${(annualCtc / 100000).toFixed(1)} LPA CTC, estimated monthly in-hand is ${formatINR(result.newMonthlyInHand)} (New Regime) vs ${formatINR(result.oldMonthlyInHand)} (Old Regime). Check your take-home:`}
            showCopyLink
          />
        </div>
      </div>

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          Tax disclaimer: Uses FY 2026–27 Indian New Tax Regime slabs (₹75,000 standard deduction + Section 87A rebate up to ₹12L taxable income, making salary up to ₹12.75L effectively tax-free) vs Old Regime. Consult a CA for personalized tax filing.
        </span>
      </p>
    </div>
  );
}
