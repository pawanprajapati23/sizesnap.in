'use client';

import React, { useMemo, useState } from 'react';
import { CalendarCheck2, CheckCircle2, XCircle, Clock, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

type Category = 'general' | 'obc' | 'scst' | 'pwbd';

interface ExamRule {
  name: string;
  minAge: number;
  maxAgeGen: number;
  obcRelax: number;
  scstRelax: number;
  pwbdRelax: number;
  note: string;
}

const EXAM_RULES: ExamRule[] = [
  { name: 'SSC CGL (Group B/C Posts)', minAge: 18, maxAgeGen: 30, obcRelax: 3, scstRelax: 5, pwbdRelax: 10, note: 'Some posts 27–32 yrs' },
  { name: 'SSC CHSL (LDC / DEO)', minAge: 18, maxAgeGen: 27, obcRelax: 3, scstRelax: 5, pwbdRelax: 10, note: '12th Pass level' },
  { name: 'SSC GD Constable', minAge: 18, maxAgeGen: 23, obcRelax: 3, scstRelax: 5, pwbdRelax: 0, note: 'CAPF / Paramilitary' },
  { name: 'UPSC Civil Services (IAS/IPS)', minAge: 21, maxAgeGen: 32, obcRelax: 3, scstRelax: 5, pwbdRelax: 10, note: 'Attempts: Gen 6, OBC 9' },
  { name: 'Agniveer (Army / Navy / Airforce)', minAge: 17.5, maxAgeGen: 21, obcRelax: 0, scstRelax: 0, pwbdRelax: 0, note: 'No caste relaxation' },
  { name: 'IBPS PO / SBI PO (Bank)', minAge: 20, maxAgeGen: 30, obcRelax: 3, scstRelax: 5, pwbdRelax: 10, note: 'Graduate level' },
  { name: 'RRB NTPC (Graduate Posts)', minAge: 18, maxAgeGen: 33, obcRelax: 3, scstRelax: 5, pwbdRelax: 10, note: 'Railway Recruitment' },
  { name: 'NDA / NA (UPSC Defence)', minAge: 16.5, maxAgeGen: 19.5, obcRelax: 0, scstRelax: 0, pwbdRelax: 0, note: 'Unmarried 12th candidates' },
];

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

function computeExactAge(dobStr: string, cutoffStr: string) {
  const dob = parseLocalYmd(dobStr);
  const cutoff = parseLocalYmd(cutoffStr);
  if (!dob || !cutoff || dob.date.getTime() > cutoff.date.getTime()) {
    return null;
  }

  let years = cutoff.y - dob.y;
  let months = cutoff.m - dob.m;
  let days = cutoff.d - dob.d;

  if (days < 0) {
    const prevMonthLastDay = new Date(cutoff.y, cutoff.m, 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const decimalAge = years + months / 12 + days / 365.25;
  return { years, months, days, decimalAge };
}

export function ExamAgeEligibilityTool() {
  const [dob, setDob] = useState('2002-05-15');
  const [cutoffDate, setCutoffDate] = useState('2026-08-01');
  const [category, setCategory] = useState<Category>('general');

  const analysis = useMemo(() => {
    const age = computeExactAge(dob, cutoffDate);
    if (!age) return null;

    const results = EXAM_RULES.map((exam) => {
      const relax =
        category === 'obc'
          ? exam.obcRelax
          : category === 'scst'
            ? exam.scstRelax
            : category === 'pwbd'
              ? exam.pwbdRelax
              : 0;
      const maxAllowed = exam.maxAgeGen + relax;
      let status: 'eligible' | 'underage' | 'overage' = 'eligible';
      if (age.decimalAge < exam.minAge) status = 'underage';
      else if (age.decimalAge > maxAllowed) status = 'overage';
      return { ...exam, maxAllowed, status };
    });

    const eligibleCount = results.filter((r) => r.status === 'eligible').length;
    return { age, results, eligibleCount };
  }, [dob, cutoffDate, category]);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4 border-b border-gray-100">
        <div>
          <label htmlFor="elig-dob" className="text-xs font-bold text-gray-800 block mb-1">
            Your Date of Birth (DOB)
          </label>
          <input
            id="elig-dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full border border-gray-300 rounded-[4px] px-3 py-2 text-xs font-bold text-gray-900"
          />
        </div>
        <div>
          <label htmlFor="elig-cutoff" className="text-xs font-bold text-gray-800 block mb-1">
            Exam Notification Cut-Off Date
          </label>
          <input
            id="elig-cutoff"
            type="date"
            value={cutoffDate}
            onChange={(e) => setCutoffDate(e.target.value)}
            className="w-full border border-gray-300 rounded-[4px] px-3 py-2 text-xs font-bold text-gray-900"
          />
        </div>
        <div>
          <label htmlFor="elig-cat" className="text-xs font-bold text-gray-800 block mb-1">
            Reservation Category
          </label>
          <select
            id="elig-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="w-full border border-gray-300 rounded-[4px] px-3 py-2 text-xs font-bold bg-white text-gray-900"
          >
            <option value="general">General / EWS (No Relaxation)</option>
            <option value="obc">OBC-NCL (+3 Years Relaxation)</option>
            <option value="scst">SC / ST (+5 Years Relaxation)</option>
            <option value="pwbd">PwBD (+10 Years Relaxation)</option>
          </select>
        </div>
      </div>

      {/* Exact Age Banner */}
      {analysis ? (
        <>
          <div className="p-4 rounded-[6px] bg-[#EEF1FB] border border-[#DCE2F8] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#414FA8] text-white flex items-center justify-center shrink-0">
                <CalendarCheck2 className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase text-[#414FA8]">
                  Exact Age on {cutoffDate}
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-gray-900">
                  {analysis.age.years} Years, {analysis.age.months} Months, {analysis.age.days} Days
                </div>
              </div>
            </div>
            <div className="text-xs font-bold px-3 py-1.5 rounded bg-white border border-[#DCE2F8] text-emerald-700">
              Eligible for {analysis.eligibleCount} / {analysis.results.length} Major Exams
            </div>
          </div>

          {/* Eligibility Scorecard */}
          <div className="overflow-x-auto border border-gray-200 rounded-[4px]">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-gray-50 text-gray-600 uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3 border-b">Government Exam</th>
                  <th className="py-2.5 px-3 border-b">Allowed Age ({category.toUpperCase()})</th>
                  <th className="py-2.5 px-3 border-b">Status</th>
                  <th className="py-2.5 px-3 border-b">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {analysis.results.map((row) => (
                  <tr key={row.name} className="hover:bg-gray-50">
                    <td className="py-2.5 px-3 font-bold text-gray-900">{row.name}</td>
                    <td className="py-2.5 px-3 font-semibold text-gray-700 tabular-nums">
                      {row.minAge} – {row.maxAllowed} yrs
                    </td>
                    <td className="py-2.5 px-3">
                      {row.status === 'eligible' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                          <CheckCircle2 className="h-3 w-3" /> Eligible
                        </span>
                      ) : row.status === 'underage' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-bold">
                          <Clock className="h-3 w-3" /> Underage
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-bold">
                          <XCircle className="h-3 w-3" /> Overage
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-[11px] text-gray-500">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="p-4 rounded bg-amber-50 border border-amber-200 text-xs text-amber-800">
          Please enter a valid Date of Birth earlier than the Cut-Off Date.
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
        <WhatsAppShareButton
          title="2026 Govt Exam Age Eligibility Checker - SizeSnap"
          message="Check your exact age & eligibility for SSC CGL, CHSL, UPSC, Agniveer, IBPS & RRB in 1 click:"
          showCopyLink
        />
        <span className="text-[11px] text-gray-500 flex items-center gap-1">
          <Info className="h-3.5 w-3.5 text-gray-400" />
          Always confirm the exact cut-off date from the official exam notification PDF.
        </span>
      </div>
    </div>
  );
}
