'use client';

import React, { useState } from 'react';
import { CalculatorResult } from './CalculatorResult';

function parseLocalYmd(str: string): { y: number; m: number; d: number; date: Date } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str.trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;
  return { y, m: m - 1, d, date };
}

export function AgeCalculatorTool() {
  const [dob, setDob] = useState('');
  const [targetDate, setTargetDate] = useState(() => {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${mm}-${dd}`;
  });

  let y = 0, m = 0, d = 0;
  let totalMonths = 0, totalWeeks = 0, totalDays = 0;
  let error = '';

  if (dob && targetDate) {
    const b = parseLocalYmd(dob);
    const t = parseLocalYmd(targetDate);

    if (!b || !t) {
      error = 'Please enter valid dates.';
    } else if (t.date.getTime() < b.date.getTime()) {
      error = 'Target date must be after Date of Birth.';
    } else {
      y = t.y - b.y;
      m = t.m - b.m;
      d = t.d - b.d;

      if (d < 0) {
        m--;
        const prevMonth = new Date(t.y, t.m, 0).getDate();
        d += prevMonth;
      }
      if (m < 0) {
        y--;
        m += 12;
      }

      const utcB = Date.UTC(b.y, b.m, b.d);
      const utcT = Date.UTC(t.y, t.m, t.d);
      totalDays = Math.round((utcT - utcB) / (1000 * 60 * 60 * 24));
      totalWeeks = Math.floor(totalDays / 7);
      totalMonths = (y * 12) + m;
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white p-6 rounded border border-gray-200 shadow-sm flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
             <label htmlFor="age-dob" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">Date of Birth</label>
             <input id="age-dob" type="date" value={dob} onChange={e => setDob(e.target.value)} className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#414FA8]" />
          </div>
          <div className="flex flex-col gap-1.5">
             <label htmlFor="age-target" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">Target Date</label>
             <input id="age-target" type="date" value={targetDate} onChange={e => setTargetDate(e.target.value)} className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#414FA8]" />
          </div>
        </div>

        {error ? (
          <p className="text-red-600 text-sm font-medium">{error}</p>
        ) : (
          <div className="space-y-4 border-t border-gray-100 pt-4">
             <div className="grid grid-cols-3 gap-2">
                <CalculatorResult label="Years" value={y} highlight />
                <CalculatorResult label="Months" value={m} highlight />
                <CalculatorResult label="Days" value={d} highlight />
             </div>
             <div className="grid grid-cols-3 gap-2">
                <CalculatorResult label="Total Months" value={totalMonths.toLocaleString('en-US')} />
                <CalculatorResult label="Total Weeks" value={totalWeeks.toLocaleString('en-US')} />
                <CalculatorResult label="Total Days" value={totalDays.toLocaleString('en-US')} />
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
