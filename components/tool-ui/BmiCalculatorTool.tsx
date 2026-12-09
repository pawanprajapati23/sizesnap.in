'use client';

import React, { useMemo, useState } from 'react';
import { HeartPulse, RotateCcw, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

export function BmiCalculatorTool() {
  const [unit, setUnit] = useState<'cm' | 'ft'>('cm');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(26);
  const [heightCm, setHeightCm] = useState<number>(172);
  const [feet, setFeet] = useState<number>(5);
  const [inches, setInches] = useState<number>(8);
  const [weightKg, setWeightKg] = useState<number>(68);

  const result = useMemo(() => {
    const cm = unit === 'cm' ? heightCm : feet * 30.48 + inches * 2.54;
    const m = Math.max(0.5, cm / 100);
    const bmi = weightKg / (m * m);

    let category = 'Normal Weight';
    let colorClass = 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (bmi < 18.5) {
      category = 'Underweight';
      colorClass = 'text-sky-700 bg-sky-50 border-sky-200';
    } else if (bmi < 25) {
      category = 'Healthy / Normal Weight';
      colorClass = 'text-emerald-700 bg-emerald-50 border-emerald-200';
    } else if (bmi < 30) {
      category = 'Overweight';
      colorClass = 'text-amber-700 bg-amber-50 border-amber-200';
    } else {
      category = 'Obese';
      colorClass = 'text-rose-700 bg-rose-50 border-rose-200';
    }

    const indianNote =
      bmi >= 23 && bmi < 25
        ? 'Note: Asian/Indian ICMR guidelines consider BMI 23.0–24.9 as slightly overweight.'
        : null;

    const idealMinKg = 18.5 * m * m;
    const idealMaxKg = 24.9 * m * m;

    // Deurenberg adult body fat % estimate
    const sexFlag = gender === 'male' ? 1 : 0;
    const bodyFat = Math.max(4, Math.min(60, 1.2 * bmi + 0.23 * age - 10.8 * sexFlag - 5.4));

    const markerPct = Math.max(0, Math.min(100, ((bmi - 14) / (36 - 14)) * 100));

    return {
      bmi,
      category,
      colorClass,
      indianNote,
      idealMinKg,
      idealMaxKg,
      bodyFat,
      markerPct,
    };
  }, [unit, gender, age, heightCm, feet, inches, weightKg]);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded border border-gray-200 bg-gray-50 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setGender('male')}
                className={`px-3 py-1 rounded cursor-pointer ${
                  gender === 'male' ? 'bg-[#414FA8] text-white' : 'text-gray-600'
                }`}
              >
                Male
              </button>
              <button
                type="button"
                onClick={() => setGender('female')}
                className={`px-3 py-1 rounded cursor-pointer ${
                  gender === 'female' ? 'bg-[#414FA8] text-white' : 'text-gray-600'
                }`}
              >
                Female
              </button>
            </div>

            <div className="inline-flex rounded border border-gray-200 bg-gray-50 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 rounded cursor-pointer ${
                  unit === 'cm' ? 'bg-gray-900 text-white' : 'text-gray-600'
                }`}
              >
                cm / kg
              </button>
              <button
                type="button"
                onClick={() => setUnit('ft')}
                className={`px-3 py-1 rounded cursor-pointer ${
                  unit === 'ft' ? 'bg-gray-900 text-white' : 'text-gray-600'
                }`}
              >
                ft &amp; in / kg
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Age (Years)</label>
              <input
                type="number"
                min={10}
                max={100}
                value={age}
                onChange={(e) => setAge(Math.max(10, Math.min(100, Number(e.target.value) || 25)))}
                className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Weight (kg)</label>
              <input
                type="number"
                min={20}
                max={250}
                step={0.5}
                value={weightKg}
                onChange={(e) => setWeightKg(Math.max(20, Math.min(250, Number(e.target.value) || 65)))}
                className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-bold text-[#414FA8]"
              />
            </div>
          </div>

          {unit === 'cm' ? (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-gray-800">
                <span>Height (cm)</span>
                <span className="text-[#414FA8]">{heightCm} cm</span>
              </div>
              <input
                type="range"
                min={120}
                max={220}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full accent-[#414FA8]"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-800 block mb-1">Feet</label>
                <input
                  type="number"
                  min={3}
                  max={7}
                  value={feet}
                  onChange={(e) => setFeet(Math.max(3, Math.min(7, Number(e.target.value) || 5)))}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-bold"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-800 block mb-1">Inches</label>
                <input
                  type="number"
                  min={0}
                  max={11}
                  value={inches}
                  onChange={(e) => setInches(Math.max(0, Math.min(11, Number(e.target.value) || 0)))}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-bold"
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setAge(26);
              setHeightCm(172);
              setFeet(5);
              setInches(8);
              setWeightKg(68);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-[#414FA8] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>

        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 space-y-4">
          <div className="text-center pb-3 border-b border-gray-200">
            <span className="text-[11px] font-bold uppercase text-gray-500 flex items-center justify-center gap-1">
              <HeartPulse className="h-3.5 w-3.5 text-[#414FA8]" />
              Your Body Mass Index (BMI)
            </span>
            <div className="text-3xl font-extrabold text-[#414FA8] mt-1 tabular-nums">
              {result.bmi.toFixed(1)}
            </div>
            <span
              className={`inline-block mt-1.5 px-2.5 py-0.5 rounded border text-xs font-bold ${result.colorClass}`}
            >
              {result.category}
            </span>
          </div>

          {/* BMI Visual Spectrum Bar */}
          <div className="space-y-1">
            <div className="relative h-3 rounded-full bg-gradient-to-r from-sky-400 via-emerald-500 via-50% to-rose-500">
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-white border-2 border-gray-900 shadow"
                style={{ left: `${result.markerPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-semibold text-gray-500">
              <span>Under (&lt;18.5)</span>
              <span>Normal</span>
              <span>Over (25+)</span>
              <span>Obese (30+)</span>
            </div>
          </div>

          <div className="space-y-2 text-xs tabular-nums">
            <div className="flex justify-between">
              <span className="text-gray-600">Healthy Weight Range</span>
              <span className="font-bold text-emerald-700">
                {result.idealMinKg.toFixed(1)} kg – {result.idealMaxKg.toFixed(1)} kg
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Estimated Body Fat %</span>
              <span className="font-bold text-gray-900">~{result.bodyFat.toFixed(1)}%</span>
            </div>
          </div>

          {result.indianNote && (
            <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded p-2">
              {result.indianNote}
            </p>
          )}

          <div className="pt-2 border-t border-gray-200">
            <WhatsAppShareButton
              title="BMI & Ideal Weight Calculator - SizeSnap"
              message={`My BMI is ${result.bmi.toFixed(1)} (${result.category}) and ideal weight range is ${result.idealMinKg.toFixed(0)}–${result.idealMaxKg.toFixed(0)} kg. Check yours:`}
              showCopyLink
            />
          </div>
        </div>
      </div>

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          Health disclaimer: BMI is a general screening indicator and does not distinguish muscle from body fat. Consult a qualified doctor for medical advice.
        </span>
      </p>
    </div>
  );
}
