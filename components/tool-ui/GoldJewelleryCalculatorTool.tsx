'use client';

import React, { useMemo, useState } from 'react';
import { Gem, RotateCcw, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

function formatINR(v: number): string {
  return `₹${Math.round(v).toLocaleString('en-IN')}`;
}

const PURITY_FACTORS: Record<string, { label: string; factor: number }> = {
  '24K': { label: '24K (99.9% Pure Coin/Bar)', factor: 1.0 },
  '22K': { label: '22K (916 Hallmark Jewellery)', factor: 0.9167 },
  '18K': { label: '18K (750 Diamond Jewellery)', factor: 0.75 },
  '14K': { label: '14K (585 Lightweight)', factor: 0.585 },
};

export function GoldJewelleryCalculatorTool() {
  const [ratePer10g24K, setRatePer10g24K] = useState<number>(88000);
  const [purity, setPurity] = useState<'24K' | '22K' | '18K' | '14K'>('22K');
  const [weightGrams, setWeightGrams] = useState<number>(10);
  const [makingType, setMakingType] = useState<'percent' | 'pergram'>('percent');
  const [makingValue, setMakingValue] = useState<number>(12);
  const [stoneCharges, setStoneCharges] = useState<number>(0);

  const result = useMemo(() => {
    const purityFactor = PURITY_FACTORS[purity].factor;
    const ratePerGram = (ratePer10g24K / 10) * purityFactor;
    const goldValue = ratePerGram * weightGrams;
    const makingCharges =
      makingType === 'percent' ? (goldValue * makingValue) / 100 : makingValue * weightGrams;
    const taxableTotal = goldValue + makingCharges + stoneCharges;
    const gst3Percent = taxableTotal * 0.03;
    const finalBill = taxableTotal + gst3Percent;
    const effectiveCostPerGram = weightGrams > 0 ? finalBill / weightGrams : 0;

    return {
      ratePerGram,
      goldValue,
      makingCharges,
      taxableTotal,
      gst3Percent,
      finalBill,
      effectiveCostPerGram,
    };
  }, [ratePer10g24K, purity, weightGrams, makingType, makingValue, stoneCharges]);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">
                Today&apos;s 24K Gold Rate per 10g (₹)
              </label>
              <input
                type="number"
                min={10000}
                step={500}
                value={ratePer10g24K}
                onChange={(e) => setRatePer10g24K(Math.max(10000, Number(e.target.value) || 88000))}
                className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-bold text-[#414FA8]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">
                Jewellery Weight (Grams)
              </label>
              <input
                type="number"
                min={0.5}
                step={0.5}
                value={weightGrams}
                onChange={(e) => setWeightGrams(Math.max(0.5, Number(e.target.value) || 1))}
                className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-bold text-gray-900"
              />
            </div>
          </div>

          <div>
            <span className="text-xs font-bold text-gray-800 block mb-1.5">Gold Purity (BIS Hallmark)</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(Object.keys(PURITY_FACTORS) as Array<'24K' | '22K' | '18K' | '14K'>).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setPurity(k)}
                  className={`py-2 px-2 text-xs font-bold rounded border cursor-pointer ${
                    purity === k
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-amber-500'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-gray-800">Making Charges</label>
                <div className="inline-flex border border-gray-200 rounded overflow-hidden text-[10px] font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      setMakingType('percent');
                      setMakingValue(12);
                    }}
                    className={`px-2 py-0.5 cursor-pointer ${
                      makingType === 'percent' ? 'bg-[#414FA8] text-white' : 'bg-gray-50 text-gray-600'
                    }`}
                  >
                    %
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMakingType('pergram');
                      setMakingValue(650);
                    }}
                    className={`px-2 py-0.5 cursor-pointer ${
                      makingType === 'pergram' ? 'bg-[#414FA8] text-white' : 'bg-gray-50 text-gray-600'
                    }`}
                  >
                    ₹/g
                  </button>
                </div>
              </div>
              <input
                type="number"
                min={0}
                step={makingType === 'percent' ? 0.5 : 50}
                value={makingValue}
                onChange={(e) => setMakingValue(Math.max(0, Number(e.target.value) || 0))}
                className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">
                Stone / Hallmark Extra (₹)
              </label>
              <input
                type="number"
                min={0}
                step={100}
                value={stoneCharges}
                onChange={(e) => setStoneCharges(Math.max(0, Number(e.target.value) || 0))}
                className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-bold"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setRatePer10g24K(88000);
              setPurity('22K');
              setWeightGrams(10);
              setMakingType('percent');
              setMakingValue(12);
              setStoneCharges(0);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-[#414FA8] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>

        <div className="lg:col-span-5 bg-[#FFFDF7] border border-amber-200 rounded-[6px] p-5 space-y-4">
          <div className="text-center pb-3 border-b border-amber-200/70">
            <span className="text-[11px] font-bold uppercase text-amber-800 flex items-center justify-center gap-1">
              <Gem className="h-3.5 w-3.5 text-amber-600" />
              Final Jeweller Bill (Incl. 3% GST)
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-900 mt-1 tabular-nums">
              {formatINR(result.finalBill)}
            </div>
            <div className="text-xs font-semibold text-amber-700 mt-0.5">
              Effective Rate: {formatINR(result.effectiveCostPerGram)} / gram
            </div>
          </div>

          <div className="space-y-2 text-xs tabular-nums">
            <div className="flex justify-between">
              <span className="text-gray-600">
                {purity} Gold Rate ({formatINR(result.ratePerGram)}/g × {weightGrams}g)
              </span>
              <span className="font-bold text-gray-900">{formatINR(result.goldValue)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">
                Making Charges ({makingType === 'percent' ? `${makingValue}%` : `₹${makingValue}/g`})
              </span>
              <span className="font-bold text-gray-900">{formatINR(result.makingCharges)}</span>
            </div>
            {stoneCharges > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">Stone / HUID Charges</span>
                <span className="font-bold text-gray-900">{formatINR(stoneCharges)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">GST (3% on Gold + Making)</span>
              <span className="font-bold text-rose-600">+{formatINR(result.gst3Percent)}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-amber-200/70">
            <WhatsAppShareButton
              title="Gold Jewellery Price & 3% GST Calculator India - SizeSnap"
              message={`${weightGrams}g ${purity} Gold Jewellery Bill Estimate (with making charges & 3% GST): ${formatINR(result.finalBill)}. Verify your jeweller quote:`}
              showCopyLink
            />
          </div>
        </div>
      </div>

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          Always verify the 6-digit BIS HUID Hallmark code before buying gold jewellery and ask the jeweller to separate stone weight from net gold weight.
        </span>
      </p>
    </div>
  );
}
