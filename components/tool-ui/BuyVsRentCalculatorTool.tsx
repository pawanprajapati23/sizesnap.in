'use client';

import React, { useMemo, useState } from 'react';
import { Scale, CheckCircle2, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

function formatShortINR(v: number): string {
  const abs = Math.abs(v);
  if (abs >= 1e7) return `₹${(v / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `₹${(v / 1e5).toFixed(2)} Lakh`;
  return `₹${Math.round(v).toLocaleString('en-IN')}`;
}

export function BuyVsRentCalculatorTool() {
  const [propertyPrice, setPropertyPrice] = useState<number>(8000000);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [loanRate, setLoanRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [appreciationPct, setAppreciationPct] = useState<number>(6);

  const [monthlyRent, setMonthlyRent] = useState<number>(25000);
  const [rentHikePct, setRentHikePct] = useState<number>(7);
  const [sipReturnPct, setSipReturnPct] = useState<number>(12);

  const result = useMemo(() => {
    const downPayment = (propertyPrice * downPaymentPct) / 100;
    const stampDuty = propertyPrice * 0.06; // ~6% avg Indian stamp duty & registration
    const initialBuyCash = downPayment + stampDuty;
    const loanAmt = propertyPrice - downPayment;

    const rMonthly = loanRate / 12 / 100;
    const months = tenureYears * 12;
    const factor = Math.pow(1 + rMonthly, months);
    const monthlyEmi = (loanAmt * rMonthly * factor) / (factor - 1);

    // Future Home Value (Buy Net Worth after loan is paid off)
    const futureHomeValue = propertyPrice * Math.pow(1 + appreciationPct / 100, tenureYears);

    // Rent + Invest the Difference Strategy:
    // Down payment + stamp duty invested in Equity SIP/Lumpsum + monthly (EMI - Rent) invested every month
    const sipMonthlyRate = sipReturnPct / 12 / 100;
    let renterCorpus = initialBuyCash;
    let curRent = monthlyRent;
    let totalRentPaid = 0;

    for (let yr = 1; yr <= tenureYears; yr++) {
      for (let m = 1; m <= 12; m++) {
        totalRentPaid += curRent;
        const monthlySavings = monthlyEmi - curRent;
        renterCorpus = (renterCorpus + monthlySavings) * (1 + sipMonthlyRate);
      }
      curRent = curRent * (1 + rentHikePct / 100);
    }

    const winner: 'buy' | 'rent' = futureHomeValue >= renterCorpus ? 'buy' : 'rent';
    const diff = Math.abs(futureHomeValue - renterCorpus);

    return {
      monthlyEmi,
      initialBuyCash,
      futureHomeValue,
      renterCorpus: Math.max(0, renterCorpus),
      totalRentPaid,
      winner,
      diff,
    };
  }, [
    propertyPrice,
    downPaymentPct,
    loanRate,
    tenureYears,
    appreciationPct,
    monthlyRent,
    rentHikePct,
    sipReturnPct,
  ]);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Buying Inputs */}
        <div className="p-4 rounded-[6px] bg-gray-50 border border-gray-200 space-y-3">
          <div className="text-xs font-bold uppercase text-[#414FA8]">Buying a Home</div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="font-bold text-gray-700 block mb-1">Home Price (₹)</label>
              <input
                type="number"
                step={500000}
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(Math.max(1000000, Number(e.target.value) || 5000000))}
                className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-gray-700 block mb-1">Down Payment (%)</label>
              <input
                type="number"
                min={10}
                max={80}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Math.max(10, Math.min(80, Number(e.target.value) || 20)))}
                className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-gray-700 block mb-1">Loan Rate (%)</label>
              <input
                type="number"
                step={0.1}
                value={loanRate}
                onChange={(e) => setLoanRate(Math.max(5, Number(e.target.value) || 8.5))}
                className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-gray-700 block mb-1">Home Growth (%/yr)</label>
              <input
                type="number"
                step={0.5}
                value={appreciationPct}
                onChange={(e) => setAppreciationPct(Math.max(0, Number(e.target.value) || 6))}
                className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 font-bold"
              />
            </div>
          </div>
        </div>

        {/* Renting Inputs */}
        <div className="p-4 rounded-[6px] bg-gray-50 border border-gray-200 space-y-3">
          <div className="text-xs font-bold uppercase text-emerald-700">Renting + Investing Difference</div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="font-bold text-gray-700 block mb-1">Monthly Rent (₹)</label>
              <input
                type="number"
                step={2000}
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Math.max(3000, Number(e.target.value) || 20000))}
                className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-gray-700 block mb-1">Annual Rent Hike (%)</label>
              <input
                type="number"
                step={0.5}
                value={rentHikePct}
                onChange={(e) => setRentHikePct(Math.max(0, Number(e.target.value) || 7))}
                className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-gray-700 block mb-1">SIP Return (%/yr)</label>
              <input
                type="number"
                step={0.5}
                value={sipReturnPct}
                onChange={(e) => setSipReturnPct(Math.max(4, Number(e.target.value) || 12))}
                className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-gray-700 block mb-1">Comparison Horizon (Yrs)</label>
              <input
                type="number"
                min={5}
                max={30}
                value={tenureYears}
                onChange={(e) => setTenureYears(Math.max(5, Math.min(30, Number(e.target.value) || 20)))}
                className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 font-bold"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Verdict & Comparison */}
      <div className="p-4 rounded-[6px] bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-950">
        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <strong>Financial Verdict ({tenureYears}-Year Horizon):</strong>{' '}
          {result.winner === 'rent' ? (
            <span>
              <strong>Renting + Investing the difference</strong> builds{' '}
              <strong>{formatShortINR(result.diff)} more net wealth</strong> than buying on loan (EMI: ₹{Math.round(result.monthlyEmi).toLocaleString('en-IN')}/mo vs initial rent ₹{monthlyRent.toLocaleString('en-IN')}/mo).
            </span>
          ) : (
            <span>
              <strong>Buying the Home</strong> builds{' '}
              <strong>{formatShortINR(result.diff)} more net wealth</strong> after {tenureYears} years while giving you a debt-free owned home!
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div
          className={`p-4 rounded-[6px] border ${
            result.winner === 'buy' ? 'border-[#414FA8] bg-[#F8F9FE]' : 'border-gray-200 bg-gray-50'
          } space-y-1.5`}
        >
          <div className="text-[11px] font-bold uppercase text-[#414FA8] flex items-center gap-1">
            <Scale className="h-3.5 w-3.5" /> Buying Net Asset Value
          </div>
          <div className="text-2xl font-extrabold text-gray-900 tabular-nums">
            {formatShortINR(result.futureHomeValue)}
          </div>
          <div className="text-[11px] text-gray-600">
            Monthly EMI: <strong>₹{Math.round(result.monthlyEmi).toLocaleString('en-IN')}</strong> • Upfront (DP + 6% Stamp Duty):{' '}
            <strong>{formatShortINR(result.initialBuyCash)}</strong>
          </div>
        </div>

        <div
          className={`p-4 rounded-[6px] border ${
            result.winner === 'rent' ? 'border-emerald-600 bg-emerald-50/50' : 'border-gray-200 bg-gray-50'
          } space-y-1.5`}
        >
          <div className="text-[11px] font-bold uppercase text-emerald-700">
            Renting + SIP Net Portfolio
          </div>
          <div className="text-2xl font-extrabold text-gray-900 tabular-nums">
            {formatShortINR(result.renterCorpus)}
          </div>
          <div className="text-[11px] text-gray-600">
            Total Rent Paid ({tenureYears}y): <strong>{formatShortINR(result.totalRentPaid)}</strong> • Assumes disciplined SIP of EMI − Rent.
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
        <WhatsAppShareButton
          title="Buy vs Rent Home Calculator India - SizeSnap"
          message={`Buy vs Rent check for ${formatShortINR(propertyPrice)} home vs ₹${monthlyRent.toLocaleString('en-IN')}/mo rent: ${result.winner === 'rent' ? 'Rent + SIP' : 'Buying'} wins by ${formatShortINR(result.diff)} over ${tenureYears} yrs!`}
          showCopyLink
        />
        <span className="text-[11px] text-gray-500 flex items-center gap-1">
          <Info className="h-3.5 w-3.5 text-gray-400" />
          Pure financial comparison; emotional stability &amp; family preferences also matter!
        </span>
      </div>
    </div>
  );
}
