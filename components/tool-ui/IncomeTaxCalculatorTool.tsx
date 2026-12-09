'use client';

import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Copy, Check } from 'lucide-react';

type TaxpayerCategory = 'salaried' | 'self-employed';
type AgeGroup = 'below60' | '60to80' | 'above80';

function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

interface SlabRow {
  range: string;
  rate: string;
  taxable: number;
  tax: number;
}

function calcNewRegimeFY2627(taxableIncome: number): {
  slabTax: number;
  rebate87A: number;
  marginalRelief: number;
  taxAfterRebate: number;
  cess: number;
  totalTax: number;
  slabs: SlabRow[];
} {
  const brackets: [number, number, number, string][] = [
    [0, 400000, 0, '₹0 – ₹4,00,000'],
    [400000, 800000, 0.05, '₹4,00,001 – ₹8,00,000'],
    [800000, 1200000, 0.10, '₹8,00,001 – ₹12,00,000'],
    [1200000, 1600000, 0.15, '₹12,00,001 – ₹16,00,000'],
    [1600000, 2000000, 0.20, '₹16,00,001 – ₹20,00,000'],
    [2000000, 2400000, 0.25, '₹20,00,001 – ₹24,00,000'],
    [2400000, Infinity, 0.30, 'Above ₹24,00,000'],
  ];

  let slabTax = 0;
  const slabs: SlabRow[] = brackets.map(([low, high, rate, range]) => {
    const taxable = Math.max(0, Math.min(taxableIncome, high) - low);
    const tax = taxable * rate;
    slabTax += tax;
    return { range, rate: `${Math.round(rate * 100)}%`, taxable, tax };
  });

  // Section 87A rebate up to ₹12,00,000 taxable income (max rebate ₹60,000) + marginal relief just above ₹12L
  let rebate87A = 0;
  let marginalRelief = 0;
  if (taxableIncome <= 1200000) {
    rebate87A = slabTax;
  } else {
    const excessOver12L = taxableIncome - 1200000;
    if (slabTax > excessOver12L) {
      marginalRelief = slabTax - excessOver12L;
    }
  }

  const taxAfterRebate = Math.max(0, slabTax - rebate87A - marginalRelief);
  const cess = taxAfterRebate * 0.04;
  const totalTax = taxAfterRebate + cess;

  return { slabTax, rebate87A, marginalRelief, taxAfterRebate, cess, totalTax, slabs };
}

function calcOldRegime(taxableIncome: number, ageGroup: AgeGroup): {
  slabTax: number;
  rebate87A: number;
  taxAfterRebate: number;
  cess: number;
  totalTax: number;
  slabs: SlabRow[];
} {
  const exemption = ageGroup === 'above80' ? 500000 : ageGroup === '60to80' ? 300000 : 250000;
  const brackets: [number, number, number, string][] =
    ageGroup === 'above80'
      ? [
          [0, 500000, 0, '₹0 – ₹5,00,000'],
          [500000, 1000000, 0.20, '₹5,00,001 – ₹10,00,000'],
          [1000000, Infinity, 0.30, 'Above ₹10,00,000'],
        ]
      : [
          [0, exemption, 0, `₹0 – ${formatINR(exemption)}`],
          [exemption, 500000, 0.05, `${formatINR(exemption + 1)} – ₹5,00,000`],
          [500000, 1000000, 0.20, '₹5,00,001 – ₹10,00,000'],
          [1000000, Infinity, 0.30, 'Above ₹10,00,000'],
        ];

  let slabTax = 0;
  const slabs: SlabRow[] = brackets.map(([low, high, rate, range]) => {
    const taxable = Math.max(0, Math.min(taxableIncome, high) - low);
    const tax = taxable * rate;
    slabTax += tax;
    return { range, rate: `${Math.round(rate * 100)}%`, taxable, tax };
  });

  const rebate87A = taxableIncome <= 500000 ? Math.min(slabTax, 12500) : 0;
  const taxAfterRebate = Math.max(0, slabTax - rebate87A);
  const cess = taxAfterRebate * 0.04;
  const totalTax = taxAfterRebate + cess;

  return { slabTax, rebate87A, taxAfterRebate, cess, totalTax, slabs };
}

export function IncomeTaxCalculatorTool() {
  const [category, setCategory] = useState<TaxpayerCategory>('salaried');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('below60');
  const [grossIncome, setGrossIncome] = useState<number>(1500000);
  const [otherIncome, setOtherIncome] = useState<number>(0);

  // Old regime deductions
  const [sec80C, setSec80C] = useState<number>(150000);
  const [sec80D, setSec80D] = useState<number>(25000);
  const [hraExemption, setHraExemption] = useState<number>(120000);
  const [homeLoan24b, setHomeLoan24b] = useState<number>(0);
  const [nps80CCD1B, setNps80CCD1B] = useState<number>(50000);
  const [otherDeductions, setOtherDeductions] = useState<number>(0);

  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const totalGross = Math.max(0, grossIncome) + Math.max(0, otherIncome);

    // New Regime: Standard deduction ₹75,000 for salaried only
    const newStdDed = category === 'salaried' ? Math.min(75000, Math.max(0, grossIncome)) : 0;
    const newTaxable = Math.max(0, totalGross - newStdDed);
    const newRegime = calcNewRegimeFY2627(newTaxable);

    // Old Regime: Standard deduction ₹50,000 for salaried + Chapter VI-A & HRA
    const oldStdDed = category === 'salaried' ? Math.min(50000, Math.max(0, grossIncome)) : 0;
    const capped80C = Math.min(150000, Math.max(0, sec80C));
    const capped80D = Math.min(100000, Math.max(0, sec80D));
    const capped24b = Math.min(200000, Math.max(0, homeLoan24b));
    const cappedNps = Math.min(50000, Math.max(0, nps80CCD1B));
    const oldHra = category === 'salaried' ? Math.max(0, hraExemption) : 0;
    const totalOldDeductions = oldStdDed + capped80C + capped80D + capped24b + cappedNps + oldHra + Math.max(0, otherDeductions);
    const oldTaxable = Math.max(0, totalGross - totalOldDeductions);
    const oldRegime = calcOldRegime(oldTaxable, ageGroup);

    const savings = Math.abs(newRegime.totalTax - oldRegime.totalTax);
    const winner: 'new' | 'old' | 'tie' =
      Math.round(newRegime.totalTax) < Math.round(oldRegime.totalTax)
        ? 'new'
        : Math.round(oldRegime.totalTax) < Math.round(newRegime.totalTax)
        ? 'old'
        : 'tie';

    return {
      totalGross,
      newStdDed,
      newTaxable,
      newRegime,
      oldStdDed,
      totalOldDeductions,
      oldTaxable,
      oldRegime,
      savings,
      winner,
    };
  }, [category, ageGroup, grossIncome, otherIncome, sec80C, sec80D, hraExemption, homeLoan24b, nps80CCD1B, otherDeductions]);

  const handleReset = () => {
    setCategory('salaried');
    setAgeGroup('below60');
    setGrossIncome(1500000);
    setOtherIncome(0);
    setSec80C(150000);
    setSec80D(25000);
    setHraExemption(120000);
    setHomeLoan24b(0);
    setNps80CCD1B(50000);
    setOtherDeductions(0);
  };

  const handleCopySummary = async () => {
    const summary = [
      `SizeSnap Income Tax Summary (FY 2026-27 / AY 2027-28)`,
      `Gross Annual Income: ${formatINR(result.totalGross)}`,
      `New Tax Regime Tax: ${formatINR(result.newRegime.totalTax)} (Taxable: ${formatINR(result.newTaxable)})`,
      `Old Tax Regime Tax: ${formatINR(result.oldRegime.totalTax)} (Taxable: ${formatINR(result.oldTaxable)})`,
      result.winner === 'tie'
        ? `Result: Both regimes result in the exact same tax.`
        : `Recommended: ${result.winner === 'new' ? 'New Tax Regime' : 'Old Tax Regime'} saves ${formatINR(result.savings)}/year.`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="bg-white rounded-[4px] border border-gray-200 p-4 sm:p-6 space-y-6">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-[4px] bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => setCategory('salaried')}
              className={`px-3 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap ${
                category === 'salaried' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Salaried
            </button>
            <button
              type="button"
              onClick={() => setCategory('self-employed')}
              className={`px-3 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap ${
                category === 'self-employed' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Self-Employed / Business
            </button>
          </div>

          <div className="inline-flex rounded-[4px] bg-gray-100 p-1">
            {(
              [
                ['below60', 'Below 60 yrs'],
                ['60to80', 'Senior (60–80)'],
                ['above80', 'Super Senior (80+)'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setAgeGroup(val)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap ${
                  ageGroup === val ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy Summary'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Income Inputs */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-gray-900">1. Annual Income Details (FY 2026–27)</h2>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <label htmlFor="gross-income" className="font-medium text-gray-700">
                  {category === 'salaried' ? 'Annual Gross Salary (₹)' : 'Net Annual Business / Professional Income (₹)'}
                </label>
                <span className="font-mono tabular-nums font-semibold text-gray-900">{formatINR(grossIncome)}</span>
              </div>
              <input
                id="gross-income"
                type="number"
                min={0}
                step={25000}
                value={grossIncome}
                onChange={(e) => setGrossIncome(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[800000, 1275000, 1500000, 2000000, 3000000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setGrossIncome(preset)}
                    className="px-2 py-1 text-[11px] font-mono tabular-nums border border-gray-200 rounded-[3px] text-gray-700 hover:border-[#414FA8] hover:text-[#414FA8] transition-colors"
                  >
                    ₹{(preset / 100000).toFixed(preset % 100000 === 0 ? 0 : 2)}L
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="other-income" className="block text-xs font-medium text-gray-700 mb-1">
                Other Income (FD / Savings Interest, Rental) (₹)
              </label>
              <input
                id="other-income"
                type="number"
                min={0}
                step={5000}
                value={otherIncome}
                onChange={(e) => setOtherIncome(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>
          </div>
        </div>

        {/* Old Regime Deductions */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-gray-900">2. Old Regime Deductions (Optional)</h2>
            <span className="text-[11px] text-gray-500">Not needed for New Regime</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="sec80c" className="block text-xs font-medium text-gray-700 mb-1">
                Sec 80C (PPF/ELSS/EPF, max ₹1.5L)
              </label>
              <input
                id="sec80c"
                type="number"
                min={0}
                max={150000}
                step={10000}
                value={sec80C}
                onChange={(e) => setSec80C(Math.min(150000, Math.max(0, Number(e.target.value) || 0)))}
                className="w-full px-3 py-1.5 text-sm font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>

            <div>
              <label htmlFor="sec80d" className="block text-xs font-medium text-gray-700 mb-1">
                Sec 80D Health Insurance (max ₹1L)
              </label>
              <input
                id="sec80d"
                type="number"
                min={0}
                max={100000}
                step={5000}
                value={sec80D}
                onChange={(e) => setSec80D(Math.min(100000, Math.max(0, Number(e.target.value) || 0)))}
                className="w-full px-3 py-1.5 text-sm font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>

            {category === 'salaried' && (
              <div>
                <label htmlFor="hra-exemption" className="block text-xs font-medium text-gray-700 mb-1">
                  HRA Exemption (Annual ₹)
                </label>
                <input
                  id="hra-exemption"
                  type="number"
                  min={0}
                  step={10000}
                  value={hraExemption}
                  onChange={(e) => setHraExemption(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-1.5 text-sm font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
                />
              </div>
            )}

            <div>
              <label htmlFor="sec24b" className="block text-xs font-medium text-gray-700 mb-1">
                Home Loan Interest 24(b) (max ₹2L)
              </label>
              <input
                id="sec24b"
                type="number"
                min={0}
                max={200000}
                step={10000}
                value={homeLoan24b}
                onChange={(e) => setHomeLoan24b(Math.min(200000, Math.max(0, Number(e.target.value) || 0)))}
                className="w-full px-3 py-1.5 text-sm font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>

            <div>
              <label htmlFor="nps" className="block text-xs font-medium text-gray-700 mb-1">
                NPS 80CCD(1B) (max ₹50,000)
              </label>
              <input
                id="nps"
                type="number"
                min={0}
                max={50000}
                step={5000}
                value={nps80CCD1B}
                onChange={(e) => setNps80CCD1B(Math.min(50000, Math.max(0, Number(e.target.value) || 0)))}
                className="w-full px-3 py-1.5 text-sm font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>

            <div>
              <label htmlFor="other-ded" className="block text-xs font-medium text-gray-700 mb-1">
                Other (LTA / 80E / 80G / 80TTA)
              </label>
              <input
                id="other-ded"
                type="number"
                min={0}
                step={5000}
                value={otherDeductions}
                onChange={(e) => setOtherDeductions(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-1.5 text-sm font-mono tabular-nums border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Verdict Banner */}
      <div className="p-4 rounded-[4px] border border-emerald-200 bg-emerald-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-emerald-950">
              {result.winner === 'tie'
                ? 'Both Tax Regimes Have Zero Difference'
                : result.winner === 'new'
                ? `New Tax Regime (FY 2026–27) saves you ${formatINR(result.savings)} per year`
                : `Old Tax Regime saves you ${formatINR(result.savings)} per year`}
            </p>
            <p className="text-xs text-emerald-800 mt-0.5">
              {result.newRegime.totalTax === 0
                ? 'With ₹75,000 Standard Deduction + Section 87A Rebate, your New Regime income tax is ₹0.'
                : result.newRegime.marginalRelief > 0
                ? `Marginal Relief of ${formatINR(result.newRegime.marginalRelief)} applied so tax never exceeds income above ₹12,00,000.`
                : `Effective tax rate under recommended regime: ${result.totalGross > 0 ? ((Math.min(result.newRegime.totalTax, result.oldRegime.totalTax) / result.totalGross) * 100).toFixed(2) : '0.00'}%`}
            </p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[11px] text-emerald-800 block">Monthly Tax Outflow</span>
          <span className="text-base font-bold font-mono tabular-nums text-emerald-950">
            {formatINR(Math.min(result.newRegime.totalTax, result.oldRegime.totalTax) / 12)}/mo
          </span>
        </div>
      </div>

      {/* Side-by-Side Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`p-4 rounded-[4px] border ${result.winner === 'new' ? 'border-[#414FA8] bg-[#F9FAFF]' : 'border-gray-200 bg-white'}`}>
          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
            <div>
              <h3 className="text-sm font-bold text-gray-900">New Tax Regime (Default)</h3>
              <p className="text-[11px] text-gray-500">FY 2026–27 Slabs · 87A Rebate up to ₹12L</p>
            </div>
            {result.winner === 'new' && (
              <span className="text-xs font-semibold text-[#414FA8]">Better Choice</span>
            )}
          </div>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between">
              <dt className="text-gray-600">Gross Total Income</dt>
              <dd className="font-mono tabular-nums font-medium text-gray-900">{formatINR(result.totalGross)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Standard Deduction</dt>
              <dd className="font-mono tabular-nums text-gray-700">- {formatINR(result.newStdDed)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Net Taxable Income</dt>
              <dd className="font-mono tabular-nums font-semibold text-gray-900">{formatINR(result.newTaxable)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Slab Tax Before Rebate</dt>
              <dd className="font-mono tabular-nums text-gray-700">{formatINR(result.newRegime.slabTax)}</dd>
            </div>
            {result.newRegime.rebate87A > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Section 87A Rebate</dt>
                <dd className="font-mono tabular-nums">- {formatINR(result.newRegime.rebate87A)}</dd>
              </div>
            )}
            {result.newRegime.marginalRelief > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Marginal Relief (Above ₹12L)</dt>
                <dd className="font-mono tabular-nums">- {formatINR(result.newRegime.marginalRelief)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-gray-600">Health &amp; Education Cess (4%)</dt>
              <dd className="font-mono tabular-nums text-gray-700">{formatINR(result.newRegime.cess)}</dd>
            </div>
            <div className="flex justify-between pt-2.5 border-t border-gray-200 text-sm font-bold text-gray-900">
              <dt>Total Payable Tax</dt>
              <dd className="font-mono tabular-nums text-[#414FA8]">{formatINR(result.newRegime.totalTax)}</dd>
            </div>
          </dl>
        </div>

        <div className={`p-4 rounded-[4px] border ${result.winner === 'old' ? 'border-[#414FA8] bg-[#F9FAFF]' : 'border-gray-200 bg-white'}`}>
          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Old Tax Regime</h3>
              <p className="text-[11px] text-gray-500">With 80C, 80D, HRA, 24(b) &amp; NPS</p>
            </div>
            {result.winner === 'old' && (
              <span className="text-xs font-semibold text-[#414FA8]">Better Choice</span>
            )}
          </div>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between">
              <dt className="text-gray-600">Gross Total Income</dt>
              <dd className="font-mono tabular-nums font-medium text-gray-900">{formatINR(result.totalGross)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Total Deductions (incl. ₹50K Std Ded)</dt>
              <dd className="font-mono tabular-nums text-gray-700">- {formatINR(result.totalOldDeductions)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Net Taxable Income</dt>
              <dd className="font-mono tabular-nums font-semibold text-gray-900">{formatINR(result.oldTaxable)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Slab Tax Before Rebate</dt>
              <dd className="font-mono tabular-nums text-gray-700">{formatINR(result.oldRegime.slabTax)}</dd>
            </div>
            {result.oldRegime.rebate87A > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Section 87A Rebate (up to ₹5L)</dt>
                <dd className="font-mono tabular-nums">- {formatINR(result.oldRegime.rebate87A)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-gray-600">Health &amp; Education Cess (4%)</dt>
              <dd className="font-mono tabular-nums text-gray-700">{formatINR(result.oldRegime.cess)}</dd>
            </div>
            <div className="flex justify-between pt-2.5 border-t border-gray-200 text-sm font-bold text-gray-900">
              <dt>Total Payable Tax</dt>
              <dd className="font-mono tabular-nums text-gray-900">{formatINR(result.oldRegime.totalTax)}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Slab Breakdown Table */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-bold text-gray-900">New Regime Slab-by-Slab Tax Breakdown (FY 2026–27)</h3>
        <div className="overflow-x-auto border border-gray-200 rounded-[4px]">
          <table className="w-full text-xs text-left">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-600">
              <tr>
                <th className="px-3 py-2 font-semibold">Income Slab</th>
                <th className="px-3 py-2 font-semibold text-right">Tax Rate</th>
                <th className="px-3 py-2 font-semibold text-right">Your Income in Slab</th>
                <th className="px-3 py-2 font-semibold text-right">Slab Tax</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {result.newRegime.slabs.map((row) => (
                <tr key={row.range} className={row.taxable > 0 ? 'bg-white' : 'bg-gray-50/40 text-gray-400'}>
                  <td className="px-3 py-2 font-medium">{row.range}</td>
                  <td className="px-3 py-2 text-right font-mono tabular-nums">{row.rate}</td>
                  <td className="px-3 py-2 text-right font-mono tabular-nums">{formatINR(row.taxable)}</td>
                  <td className="px-3 py-2 text-right font-mono tabular-nums font-medium">{formatINR(row.tax)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
