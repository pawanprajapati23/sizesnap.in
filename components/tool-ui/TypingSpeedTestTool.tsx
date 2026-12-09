'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, RotateCcw, Award, Timer, CheckCircle2, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

const PASSAGES: Record<string, { label: string; targetWpm: number; text: string }> = {
  ssc: {
    label: 'SSC CGL / CHSL (35 WPM)',
    targetWpm: 35,
    text: 'Digital public infrastructure in India has transformed how citizens access government services, submit examination forms, and verify identity records online. Transparent recruitment portals require accurate data entry, clean scanned photographs, and disciplined time management during computer-based typing tests. Candidates who practice daily with steady rhythm, proper finger placement on the home row, and minimal backspace usage easily cross thirty five words per minute with over ninety five percent accuracy in the final skill test.',
  },
  cpct: {
    label: 'CPCT / Court Clerk (30 WPM)',
    targetWpm: 30,
    text: 'The district administration issued an official circular directing all clerical departments to digitize public grievance registers before the close of the current financial quarter. Every clerk is expected to prepare clear correspondence, maintain chronological file indexes, and verify numeric entries with utmost precision. Consistent touch typing without looking down at the keyboard reduces fatigue and ensures error-free official documentation under strict deadline pressure.',
  },
  general: {
    label: 'Speed Practice (40 WPM)',
    targetWpm: 40,
    text: 'Building lasting financial and professional habits starts with small daily actions repeated over months and years. Whether you are learning fast keyboard typing, preparing for competitive entrance exams, or organizing monthly budgets, measurable feedback keeps your progress steady. Focus on accuracy first and speed will naturally follow as your muscle memory strengthens with every completed session.',
  },
};

export function TypingSpeedTestTool() {
  const [passageKey, setPassageKey] = useState<'ssc' | 'cpct' | 'general'>('ssc');
  const [durationSec, setDurationSec] = useState<number>(60);
  const [typed, setTyped] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [started, setStarted] = useState<boolean>(false);
  const [finished, setFinished] = useState<boolean>(false);
  const [backspaces, setBackspaces] = useState<number>(0);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const passage = PASSAGES[passageKey];

  useEffect(() => {
    if (!started || finished) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setFinished(true);
          setStarted(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [started, finished]);

  const resetTest = (newDuration = durationSec, newKey = passageKey) => {
    setPassageKey(newKey);
    setDurationSec(newDuration);
    setTimeLeft(newDuration);
    setTyped('');
    setStarted(false);
    setFinished(false);
    setBackspaces(0);
    inputRef.current?.focus();
  };

  const handleChange = (val: string) => {
    if (finished) return;
    if (!started && val.length > 0) {
      setStarted(true);
    }
    if (val.length < typed.length) {
      setBackspaces((b) => b + 1);
    }
    setTyped(val);
    if (val.length >= passage.text.length) {
      setFinished(true);
      setStarted(false);
    }
  };

  const stats = useMemo(() => {
    const elapsedSec = Math.max(1, durationSec - timeLeft);
    const elapsedMin = elapsedSec / 60;
    let correctChars = 0;
    let wrongChars = 0;

    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === passage.text[i]) {
        correctChars++;
      } else {
        wrongChars++;
      }
    }

    const grossWpm = Math.round(typed.length / 5 / elapsedMin);
    const netWpm = Math.max(0, Math.round((typed.length / 5 - wrongChars / 5) / elapsedMin));
    const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
    const passed = netWpm >= passage.targetWpm && accuracy >= 90;

    return {
      correctChars,
      wrongChars,
      grossWpm,
      netWpm,
      accuracy,
      passed,
      keystrokes: typed.length,
    };
  }, [typed, durationSec, timeLeft, passage.text, passage.targetWpm]);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-5">
      {/* Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-1.5">
          {(Object.keys(PASSAGES) as Array<'ssc' | 'cpct' | 'general'>).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => resetTest(durationSec, k)}
              className={`px-3 py-1.5 text-xs font-bold rounded-[4px] border cursor-pointer ${
                passageKey === k
                  ? 'bg-[#414FA8] text-white border-[#414FA8]'
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-[#414FA8]'
              }`}
            >
              {PASSAGES[k].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {[60, 120, 300, 600].map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => resetTest(sec, passageKey)}
              className={`px-2.5 py-1 text-xs font-bold rounded border cursor-pointer ${
                durationSec === sec
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-gray-50 text-gray-700 border-gray-200'
              }`}
            >
              {sec / 60}m
            </button>
          ))}
          <button
            type="button"
            onClick={() => resetTest(durationSec, passageKey)}
            className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#414FA8] hover:underline cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restart
          </button>
        </div>
      </div>

      {/* Live Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
        <div className="p-3 rounded-[4px] bg-[#EEF1FB] border border-[#DCE2F8]">
          <div className="text-[10px] font-bold uppercase text-[#414FA8] flex items-center justify-center gap-1">
            <Timer className="h-3 w-3" /> Time Left
          </div>
          <div className="text-xl font-extrabold text-[#414FA8] tabular-nums mt-0.5">
            {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
          </div>
        </div>
        <div className="p-3 rounded-[4px] bg-gray-50 border border-gray-200">
          <div className="text-[10px] font-bold uppercase text-gray-500">Net WPM</div>
          <div className="text-xl font-extrabold text-gray-900 tabular-nums mt-0.5">{stats.netWpm}</div>
        </div>
        <div className="p-3 rounded-[4px] bg-gray-50 border border-gray-200">
          <div className="text-[10px] font-bold uppercase text-gray-500">Accuracy</div>
          <div className="text-xl font-extrabold text-emerald-700 tabular-nums mt-0.5">{stats.accuracy}%</div>
        </div>
        <div className="p-3 rounded-[4px] bg-gray-50 border border-gray-200">
          <div className="text-[10px] font-bold uppercase text-gray-500">Errors</div>
          <div className="text-xl font-extrabold text-rose-600 tabular-nums mt-0.5">{stats.wrongChars}</div>
        </div>
        <div className="p-3 rounded-[4px] bg-gray-50 border border-gray-200 col-span-2 sm:col-span-1">
          <div className="text-[10px] font-bold uppercase text-gray-500">Keystrokes</div>
          <div className="text-xl font-extrabold text-gray-800 tabular-nums mt-0.5">{stats.keystrokes}</div>
        </div>
      </div>

      {/* Passage Highlight Box */}
      <div className="p-4 rounded-[6px] bg-gray-50 border border-gray-200 font-mono text-sm sm:text-base leading-relaxed select-none">
        {passage.text.split('').map((ch, idx) => {
          let cls = 'text-gray-500';
          if (idx < typed.length) {
            cls = typed[idx] === ch ? 'text-emerald-700 bg-emerald-50' : 'text-rose-700 bg-rose-100 underline';
          } else if (idx === typed.length) {
            cls = 'text-gray-900 bg-[#DCE2F8] underline decoration-2 decoration-[#414FA8]';
          }
          return (
            <span key={idx} className={cls}>
              {ch}
            </span>
          );
        })}
      </div>

      {/* Typing Input */}
      <div className="space-y-2">
        <label htmlFor="typing-input" className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
          <Keyboard className="h-4 w-4 text-[#414FA8]" />
          {finished ? 'Test Complete! Click Restart to practice again.' : 'Start typing here (Timer starts on your first keystroke):'}
        </label>
        <textarea
          id="typing-input"
          ref={inputRef}
          rows={4}
          value={typed}
          disabled={finished}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Click here and start typing the passage shown above..."
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          className="w-full border-2 border-gray-300 focus:border-[#414FA8] rounded-[6px] p-3 font-mono text-sm focus:outline-none disabled:bg-gray-100"
        />
      </div>

      {/* Completion Scorecard */}
      {finished && (
        <div
          className={`p-4 rounded-[6px] border flex flex-col sm:flex-row items-center justify-between gap-4 ${
            stats.passed ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'
          }`}
        >
          <div className="space-y-1">
            <div className="text-sm font-extrabold text-gray-900 flex items-center gap-1.5">
              {stats.passed ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              ) : (
                <Award className="h-5 w-5 text-amber-600" />
              )}
              {stats.passed
                ? `Qualified for ${passage.label}!`
                : `Keep Practicing — Target is ${passage.targetWpm} WPM & 90%+ Accuracy`}
            </div>
            <p className="text-xs text-gray-700">
              Gross Speed: <strong>{stats.grossWpm} WPM</strong> • Net Speed: <strong>{stats.netWpm} WPM</strong> • Accuracy: <strong>{stats.accuracy}%</strong> • Backspaces: <strong>{backspaces}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => resetTest(durationSec, passageKey)}
            className="px-4 py-2 rounded-[4px] bg-[#414FA8] text-white text-xs font-bold cursor-pointer shrink-0"
          >
            Take Another Test
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
        <WhatsAppShareButton
          title="SSC & CPCT Typing Speed Test (WPM) - SizeSnap"
          message={`I just scored ${stats.netWpm} Net WPM with ${stats.accuracy}% accuracy on SizeSnap Typing Test! Try yours:`}
          showCopyLink
        />
        <span className="text-[11px] text-gray-500 flex items-center gap-1">
          <Info className="h-3.5 w-3.5 text-gray-400" />
          Standard SSC formula: 5 keystrokes = 1 word. Practice 15 mins daily for 35+ WPM.
        </span>
      </div>
    </div>
  );
}
