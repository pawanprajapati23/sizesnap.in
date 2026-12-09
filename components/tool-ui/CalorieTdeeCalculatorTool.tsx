'use client';

import React, { useMemo, useState } from 'react';
import { Flame, Droplets, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

const ACTIVITIES = [
  { id: 'sedentary', label: 'Sedentary (Desk job, little exercise)', mult: 1.2 },
  { id: 'light', label: 'Lightly Active (1–3 days/week workout)', mult: 1.375 },
  { id: 'moderate', label: 'Moderately Active (3–5 days/week)', mult: 1.55 },
  { id: 'active', label: 'Very Active (6–7 days intense workout)', mult: 1.725 },
  { id: 'athlete', label: 'Athlete / Physical Job (2x daily)', mult: 1.9 },
];

export function CalorieTdeeCalculatorTool() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(26);
  const [heightCm, setHeightCm] = useState<number>(172);
  const [weightKg, setWeightKg] = useState<number>(70);
  const [activityMult, setActivityMult] = useState<number>(1.375);

  const result = useMemo(() => {
    // Mifflin-St Jeor Equation
    const bmr =
      gender === 'male'
        ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
        : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;

    const tdee = Math.round(bmr * activityMult);
    const fatLossMild = Math.max(1200, tdee - 300);
    const fatLossSteady = Math.max(1200, tdee - 500);
    const muscleGain = tdee + 300;

    // Balanced Fitness Macros at Maintenance (30% Protein / 45% Carbs / 25% Fats)
    const proteinGrams = Math.round((tdee * 0.3) / 4);
    const carbsGrams = Math.round((tdee * 0.45) / 4);
    const fatGrams = Math.round((tdee * 0.25) / 9);
    const waterLitres = (weightKg * 0.035).toFixed(1);

    return {
      bmr: Math.round(bmr),
      tdee,
      fatLossMild,
      fatLossSteady,
      muscleGain,
      proteinGrams,
      carbsGrams,
      fatGrams,
      waterLitres,
    };
  }, [gender, age, heightCm, weightKg, activityMult]);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="inline-flex rounded border border-gray-200 bg-gray-50 p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setGender('male')}
              className={`px-3.5 py-1.5 rounded cursor-pointer ${
                gender === 'male' ? 'bg-[#414FA8] text-white' : 'text-gray-600'
              }`}
            >
              Male
            </button>
            <button
              type="button"
              onClick={() => setGender('female')}
              className={`px-3.5 py-1.5 rounded cursor-pointer ${
                gender === 'female' ? 'bg-[#414FA8] text-white' : 'text-gray-600'
              }`}
            >
              Female
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Age (Yrs)</label>
              <input
                type="number"
                min={14}
                max={90}
                value={age}
                onChange={(e) => setAge(Math.max(14, Math.min(90, Number(e.target.value) || 25)))}
                className="w-full border border-gray-300 rounded px-2.5 py-2 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Height (cm)</label>
              <input
                type="number"
                min={120}
                max={220}
                value={heightCm}
                onChange={(e) => setHeightCm(Math.max(120, Math.min(220, Number(e.target.value) || 170)))}
                className="w-full border border-gray-300 rounded px-2.5 py-2 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Weight (kg)</label>
              <input
                type="number"
                min={30}
                max={200}
                value={weightKg}
                onChange={(e) => setWeightKg(Math.max(30, Math.min(200, Number(e.target.value) || 70)))}
                className="w-full border border-gray-300 rounded px-2.5 py-2 text-xs font-bold"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-800 block mb-1.5">Daily Activity Level</label>
            <select
              value={activityMult}
              onChange={(e) => setActivityMult(Number(e.target.value))}
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-semibold bg-white"
            >
              {ACTIVITIES.map((a) => (
                <option key={a.id} value={a.mult}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase text-gray-500 flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-orange-500" /> Maintenance Calories (TDEE)
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#414FA8] tabular-nums">
                  {result.tdee.toLocaleString('en-IN')} kcal/day
                </div>
              </div>
              <div className="text-right text-xs">
                <div className="text-gray-500">Resting BMR</div>
                <div className="font-bold text-gray-900">{result.bmr} kcal</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs tabular-nums">
              <div className="p-2.5 rounded bg-emerald-50 border border-emerald-200">
                <div className="text-[10px] font-bold text-emerald-700 uppercase">Fat Loss</div>
                <div className="font-extrabold text-emerald-900 mt-0.5">{result.fatLossSteady}</div>
                <div className="text-[10px] text-emerald-700">~0.5 kg/wk</div>
              </div>
              <div className="p-2.5 rounded bg-[#EEF1FB] border border-[#DCE2F8]">
                <div className="text-[10px] font-bold text-[#414FA8] uppercase">Mild Cut</div>
                <div className="font-extrabold text-gray-900 mt-0.5">{result.fatLossMild}</div>
                <div className="text-[10px] text-gray-600">~0.3 kg/wk</div>
              </div>
              <div className="p-2.5 rounded bg-amber-50 border border-amber-200">
                <div className="text-[10px] font-bold text-amber-800 uppercase">Lean Bulk</div>
                <div className="font-extrabold text-amber-900 mt-0.5">{result.muscleGain}</div>
                <div className="text-[10px] text-amber-700">+300 kcal</div>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-200 grid grid-cols-4 gap-2 text-center text-xs tabular-nums">
              <div>
                <div className="text-[10px] text-gray-500 uppercase font-bold">Protein</div>
                <div className="font-extrabold text-[#414FA8]">{result.proteinGrams}g</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase font-bold">Carbs</div>
                <div className="font-extrabold text-gray-900">{result.carbsGrams}g</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase font-bold">Healthy Fats</div>
                <div className="font-extrabold text-gray-900">{result.fatGrams}g</div>
              </div>
              <div>
                <div className="text-[10px] text-sky-600 uppercase font-bold flex items-center justify-center gap-0.5">
                  <Droplets className="h-3 w-3" /> Water
                </div>
                <div className="font-extrabold text-sky-700">{result.waterLitres} L</div>
              </div>
            </div>
          </div>

          <WhatsAppShareButton
            title="Daily Calorie, TDEE & Protein Calculator - SizeSnap"
            message={`My Daily TDEE is ${result.tdee} kcal/day (Fat Loss: ${result.fatLossSteady} kcal, Protein: ${result.proteinGrams}g, Water: ${result.waterLitres}L). Check yours:`}
            showCopyLink
          />
        </div>
      </div>

      <p className="text-[11px] text-gray-500 flex items-start gap-1.5 bg-gray-50 p-2.5 rounded border border-gray-100">
        <Info className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
        <span>
          Calculated using the clinically validated Mifflin-St Jeor BMR formula. Consult a certified nutritionist or physician before making major dietary changes.
        </span>
      </p>
    </div>
  );
}
