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

export function DateDifferenceCalculatorTool() {
  const [date1, setDate1] = useState('');
  const [date2, setDate2] = useState('');

  let y = 0, m = 0, d = 0;
  let totalDays = 0, totalWeeks = 0;

  const p1 = parseLocalYmd(date1);
  const p2 = parseLocalYmd(date2);

  if (p1 && p2) {
    let start = p1;
    let end = p2;

    if (start.date.getTime() > end.date.getTime()) {
      start = p2;
      end = p1;
    }

    y = end.y - start.y;
    m = end.m - start.m;
    d = end.d - start.d;

    if (d < 0) {
      m--;
      const prevMonth = new Date(end.y, end.m, 0).getDate();
      d += prevMonth;
    }
    if (m < 0) {
      y--;
      m += 12;
    }

    const utc1 = Date.UTC(start.y, start.m, start.d);
    const utc2 = Date.UTC(end.y, end.m, end.d);
    totalDays = Math.round((utc2 - utc1) / (1000 * 60 * 60 * 24));
    totalWeeks = parseFloat((totalDays / 7).toFixed(2));
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white p-6 rounded border border-gray-200 shadow-sm flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
             <label htmlFor="date-diff-start" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">Start Date</label>
             <input id="date-diff-start" type="date" value={date1} onChange={e => setDate1(e.target.value)} className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#414FA8]" />
          </div>
          <div className="flex flex-col gap-1.5">
             <label htmlFor="date-diff-end" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">End Date</label>
             <input id="date-diff-end" type="date" value={date2} onChange={e => setDate2(e.target.value)} className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#414FA8]" />
          </div>
        </div>

        <div className="space-y-4 border-t border-gray-100 pt-4">
           <div className="grid grid-cols-3 gap-2">
              <CalculatorResult label="Years" value={y} highlight />
              <CalculatorResult label="Months" value={m} highlight />
              <CalculatorResult label="Days" value={d} highlight />
           </div>
           <div className="grid grid-cols-2 gap-2">
              <CalculatorResult label="Total Days" value={totalDays.toLocaleString('en-US')} />
              <CalculatorResult label="Total Weeks" value={totalWeeks.toLocaleString('en-US')} />
           </div>
        </div>
      </div>
    </div>
  );
}
