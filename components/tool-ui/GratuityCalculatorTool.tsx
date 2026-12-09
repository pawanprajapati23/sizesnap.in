'use client';

import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

function formatINR(v: number): string {
  return `₹${Math.round(v).toLocaleString('en-IN')}`;
}

export function GratuityCalculatorTool() {
  const [monthlyBasicDa, setMonthlyBasicDa] = useState<number>(60000);
  const [yearsOfService, setYearsOfService] = useState<number>(8);
  const [extraMonths, setExtraMonths] = useState<number>(7);
  const [coveredUnderAct, setCoveredUnderAct] = useState<boolean>(true);

  const result = useMemo(() => {
    // Under Payment of Gratuity Act: >6 months is rounded up to next full year
    const roundedYears = coveredUnderAct
      ? yearsOfService + (extraMonths >= 6 ? 1 : 0)
      : yearsOfService;

    const totalServiceMonths = yearsOfService * 12 + extraMonths;
    const isEligible = totalServiceMonths >= 56; // 4 yrs 8 months (often rounded to 5 yrs in practice; statutory is 5 yrs)

    // Formula: Covered = (Basic+DA) * 15 * Years / 26 ; Not Covered = (Basic+DA) * 15 * Years / 30
    const gratuityAmount = coveredUnderAct
      ? (monthlyBasicDa * 15 * roundedYears) / 26
      : (monthlyBasicDa * 15 * roundedYears) / 30;

    const taxExemptLimit = 2000000; // ₹20 Lakh for private employees
    const taxFreeAmount = Math.min(gratuityAmount, taxExemptLimit);
    const taxablePortion = Math.max(0, gratuityAmount - taxExemptLimit);

    return {
      roundedYears,
      isEligible,
      gratuityAmount,
      taxFreeAmount,
      taxablePortion,
    };
  }, [monthlyBasicDa, yearsOfService, extraMonths, coveredUnderAct]);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs sm:text-sm font-bold text-gray-800">
              <span>Last Drawn Monthly Basic + DA (₹)</span>
              <input
                type="number"
                min={5000}
                step={2500}
                value={monthlyBasicDa}
                onChange={(e) => setMonthlyBasicDa(Math.max(5000, Number(e.target.value) || 5000))}
                className="w-28 text-right border border-gray-300 rounded px-2 py-0.5 text-[#414FA8] font-bold"
              />
            </div>
            <input
              type="range"
              min={10000}
              max={300000}
              step={2500}
              value={Math.min(300000, monthlyBasicDa)}
              onChange={(e) => setMonthlyBasicDa(Number(e.target.value))}
              className="w-full accent-[#414FA8]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-gray-800">
                <span>Completed Years</span>
                <span className="text-[#414FA8]">{yearsOfService} Yrs</span>
              </div>
              <input
                type="range"
                min={1}
                max={40}
                step={1}
                value={yearsOfService}
                onChange={(e) => setYearsOfService(Number(e.target.value))}
                className="w-full accent-[#414FA8]"
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-gray-800">
                <span>Extra Months</span>
                <span className="text-[#414FA8]">{extraMonths} Mos</span>
              </div>
              <input
                type="range"
                min={0}
                max={11}
                step={1}
                value={extraMonths}
                onChange={(e) => setExtraMonths(Number(e.target.value))}
                className="w-full accent-[#414FA8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setCoveredUnderAct(true)}
              className={`py-2 px-3 text-xs font-bold rounded border cursor-pointer ${
                coveredUnderAct
                  ? 'bg-[#414FA8] text-white border-[#414FA8]'
                  : 'bg-gray-50 text-gray-700 border-gray-200'
              }`}
            >
              Covered Under Gratuity Act (÷ 26)
            </button>
            <button
              type="button"
              onClick={() => setCoveredUnderAct(false)}
              className={`py-2 px-3 text-xs font-bold rounded border cursor-pointer ${
                !coveredUnderAct
                  ? 'bg-[#414FA8] text-white border-[#414FA8]'
                  : 'bg-gray-50 text-gray-700 border-gray-200'
              }`}
            >
              Not Covered (&lt;10 Staff, ÷ 30)
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 space-y-4">
          <div className="text-center pb-3 border-b border-gray-200">
            <span className="text-[11px] font-bold uppercase text-gray-500 flex items-center justify-center gap-1">
              <Award className="h-3.5 w-3.5 text-[#414FA8]" />
              Estimated Gratuity Payable
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#414FA8] mt-1 tabular-nums">
              {formatINR(result.gratuityAmount)}
            </div>
            <div className="text-xs text-gray-600 mt-0.5">
              Counted Service Tenure: <strong>{result.roundedYears} Years</strong>
            </div>
          </div>

          {result.isEligible ? (
            <div className="p-2.5 rounded bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Eligible for statutory Gratuity! Up to ₹20,00,000 is 100% tax-free for private employees.</span>
            </div>
          ) : (
            <div className="p-2.5 rounded bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <span>Standard Gratuity eligibility requires 5 years of continuous service (4 yrs 240 days in many organizations).</span>
            </div>
          )}

          <div className="space-y-1.5 text-xs tabular-nums">
            <div className="flex justify-between">
              <span className="text-gray-600">Tax-Exempt Gratuity (Max ₹20L)</span>
              <span className="font-bold text-emerald-700">{formatINR(result.taxFreeAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Taxable Excess (if any)</span>
              <span className="font-bold text-gray-900">{formatINR(result.taxablePortion)}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-200">
            <WhatsAppShareButton
              title="Gratuity Calculator India - SizeSnap"
              message={`My Gratuity estimate for ${result.roundedYears} years of service is ${formatINR(result.gratuityAmount)}! Check yours:`}
              showCopyLink
            />
          </div>
        </div>
      </div>

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          Formula (Payment of Gratuity Act, 1972): Gratuity = (Last Basic + DA) × 15 × Completed Years ÷ 26. Any fraction above 6 months counts as a full year.
        </span>
      </p>
    </div>
  );
}
