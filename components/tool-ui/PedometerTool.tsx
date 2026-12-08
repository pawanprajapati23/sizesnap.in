'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Footprints, Play, Square, RotateCcw, Flame, Route, Plus } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

interface IOSMotionPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

const STORAGE_KEY = 'sizesnap_pedometer_steps_v1';

function loadSavedSteps(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    const today = new Date().toISOString().slice(0, 10);
    return parsed?.date === today && typeof parsed.steps === 'number' ? parsed.steps : 0;
  } catch {
    return 0;
  }
}

export function PedometerTool() {
  const [active, setActive] = useState(false);
  const [steps, setSteps] = useState<number>(loadSavedSteps);
  const [dailyGoal, setDailyGoal] = useState<number>(6000);
  const [strideCm, setStrideCm] = useState<number>(74);
  const [sensitivity, setSensitivity] = useState<number>(1.8);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const lastStepTsRef = useRef<number>(0);
  const baselineMagRef = useRef<number>(9.81);
  const sensitivityRef = useRef<number>(1.8);

  useEffect(() => {
    sensitivityRef.current = sensitivity;
  }, [sensitivity]);

  useEffect(() => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: today, steps }));
    } catch {
      // Ignore storage error
    }
  }, [steps]);

  useEffect(() => {
    if (!active) return;

    const handleMotion = (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc || acc.x === null || acc.y === null || acc.z === null) return;
      const mag = Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
      // Low-pass filter for gravity baseline
      baselineMagRef.current = baselineMagRef.current * 0.9 + mag * 0.1;
      const delta = mag - baselineMagRef.current;

      const now = Date.now();
      if (delta > sensitivityRef.current && now - lastStepTsRef.current > 330) {
        lastStepTsRef.current = now;
        setSteps((prev) => prev + 1);
      }
    };

    window.addEventListener('devicemotion', handleMotion);
    return () => {
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, [active]);

  const toggleTracking = async () => {
    if (active) {
      setActive(false);
      return;
    }
    setStatusMsg(null);
    const DME = window.DeviceMotionEvent as unknown as IOSMotionPermission | undefined;
    if (DME && typeof DME.requestPermission === 'function') {
      try {
        const res = await DME.requestPermission();
        if (res !== 'granted') {
          setStatusMsg('Motion sensor permission was denied. Enable Motion & Fitness access in browser settings.');
          return;
        }
      } catch {
        setStatusMsg('Unable to access motion sensor on this device.');
        return;
      }
    }
    setActive(true);
  };

  const distanceMeters = (steps * strideCm) / 100;
  const distanceKm = (distanceMeters / 1000).toFixed(2);
  const caloriesKcal = Math.round(steps * 0.042);
  const goalPct = Math.min(100, Math.round((steps / Math.max(1, dailyGoal)) * 100));

  // Circle ring circumference (r = 74 => ~465)
  const circumference = 2 * Math.PI * 74;
  const strokeDashoffset = circumference - (goalPct / 100) * circumference;

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      <div className="p-5 sm:p-8 flex flex-col items-center space-y-6">
        {/* Progress Ring & Live Step Count */}
        <div className="relative h-48 w-48 flex items-center justify-center">
          <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
            <circle cx="90" cy="90" r="74" fill="none" stroke="#E5E7EB" strokeWidth="14" />
            <circle
              cx="90"
              cy="90"
              r="74"
              fill="none"
              stroke={goalPct >= 100 ? '#10B981' : '#414FA8'}
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: 'stroke-dashoffset 220ms ease' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <Footprints className={`h-5 w-5 mb-1 ${active ? 'text-emerald-600 animate-bounce' : 'text-[#414FA8]'}`} />
            <span className="text-3xl font-extrabold font-mono text-gray-900">
              {steps.toLocaleString()}
            </span>
            <span className="text-[11px] font-bold text-gray-500">
              {goalPct}% of {dailyGoal.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Main Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={toggleTracking}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-[6px] text-sm font-bold shadow cursor-pointer ${
              active
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-[#414FA8] hover:bg-[#35408D] text-white'
            }`}
          >
            {active ? (
              <>
                <Square className="h-4 w-4 fill-current" />
                Pause Step Counter
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                Start Walking Tracker
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setSteps((s) => s + 1)}
            className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-[6px] bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold cursor-pointer"
            title="Manually add 1 step"
          >
            <Plus className="h-3.5 w-3.5" />
            +1 Step
          </button>

          <button
            type="button"
            onClick={() => setSteps(0)}
            className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-[6px] bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Today
          </button>
        </div>

        {statusMsg && (
          <div className="w-full max-w-lg p-3 rounded bg-amber-50 border border-amber-200 text-xs text-amber-900">
            {statusMsg}
          </div>
        )}

        {/* Stats Cards */}
        <div className="w-full max-w-xl grid grid-cols-3 gap-3 text-center">
          <div className="p-3.5 rounded-[6px] bg-indigo-50/70 border border-indigo-100">
            <span className="text-[11px] font-bold text-indigo-700 flex items-center justify-center gap-1">
              <Route className="h-3.5 w-3.5" />
              Distance
            </span>
            <span className="text-xl font-extrabold font-mono text-gray-900 mt-1 block">
              {distanceKm} <span className="text-xs font-semibold text-gray-500">km</span>
            </span>
          </div>

          <div className="p-3.5 rounded-[6px] bg-amber-50/70 border border-amber-100">
            <span className="text-[11px] font-bold text-amber-700 flex items-center justify-center gap-1">
              <Flame className="h-3.5 w-3.5" />
              Calories
            </span>
            <span className="text-xl font-extrabold font-mono text-gray-900 mt-1 block">
              {caloriesKcal} <span className="text-xs font-semibold text-gray-500">kcal</span>
            </span>
          </div>

          <div className="p-3.5 rounded-[6px] bg-emerald-50/70 border border-emerald-100">
            <span className="text-[11px] font-bold text-emerald-700 block">Est. Walk Time</span>
            <span className="text-xl font-extrabold font-mono text-gray-900 mt-1 block">
              {Math.round(steps / 100)} <span className="text-xs font-semibold text-gray-500">min</span>
            </span>
          </div>
        </div>

        {/* Settings Panel */}
        <div className="w-full max-w-xl p-4 rounded-[6px] bg-gray-50 border border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <label className="space-y-1 block">
            <span className="font-bold text-gray-700 flex justify-between">
              <span>Daily Goal</span>
              <span className="font-mono text-[#414FA8]">{dailyGoal}</span>
            </span>
            <input
              type="range"
              min={1000}
              max={15000}
              step={500}
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
          </label>

          <label className="space-y-1 block">
            <span className="font-bold text-gray-700 flex justify-between">
              <span>Stride Length</span>
              <span className="font-mono text-[#414FA8]">{strideCm} cm</span>
            </span>
            <input
              type="range"
              min={50}
              max={100}
              value={strideCm}
              onChange={(e) => setStrideCm(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
          </label>

          <label className="space-y-1 block">
            <span className="font-bold text-gray-700 flex justify-between">
              <span>Sensor Threshold</span>
              <span className="font-mono text-[#414FA8]">{sensitivity}</span>
            </span>
            <input
              type="range"
              min={1.0}
              max={3.5}
              step={0.1}
              value={sensitivity}
              onChange={(e) => setSensitivity(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
          </label>
        </div>

        <div className="w-full pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Track morning walks &amp; daily steps without installing heavy fitness apps:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/pedometer-step-counter"
            title="Online Pedometer & Walking Step Counter"
            message="Count your daily walking steps, km distance & calories directly in your phone browser:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
