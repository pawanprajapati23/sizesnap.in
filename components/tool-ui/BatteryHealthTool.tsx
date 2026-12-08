'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  BatteryCharging,
  BatteryFull,
  BatteryMedium,
  Zap,
  Clock,
  Calculator,
  Info,
} from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

interface BatteryManagerLike extends EventTarget {
  charging: boolean;
  chargingTime: number;
  dischargingTime: number;
  level: number;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return 'Calculating...';
  const hrs = Math.floor(sec / 3600);
  const mins = Math.round((sec % 3600) / 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  return `${mins} min`;
}

export function BatteryHealthTool() {
  const [apiSupported, setApiSupported] = useState<boolean | null>(null);
  const [levelPct, setLevelPct] = useState<number>(0);
  const [charging, setCharging] = useState<boolean>(false);
  const [chargingTime, setChargingTime] = useState<number>(Infinity);
  const [dischargingTime, setDischargingTime] = useState<number>(Infinity);
  const [measuredRatePctHr, setMeasuredRatePctHr] = useState<number | null>(null);

  // Interactive Charging Speed & Health Estimator (works on ALL devices including iOS/Firefox)
  const [batteryMah, setBatteryMah] = useState<number>(5000);
  const [chargerWatts, setChargerWatts] = useState<number>(33);
  const [currentPctInput, setCurrentPctInput] = useState<number>(20);
  const [targetPctInput, setTargetPctInput] = useState<number>(100);
  const [phoneAgeMonths, setPhoneAgeMonths] = useState<number>(12);

  const firstSampleRef = useRef<{ level: number; ts: number } | null>(null);

  useEffect(() => {
    const nav = navigator as Navigator & {
      getBattery?: () => Promise<BatteryManagerLike>;
    };

    if (!nav.getBattery) {
      queueMicrotask(() => setApiSupported(false));
      return;
    }

    let batteryObj: BatteryManagerLike | null = null;
    let active = true;

    const updateBattery = (bat: BatteryManagerLike) => {
      if (!active) return;
      const pct = Math.round(bat.level * 100);
      setLevelPct(pct);
      setCharging(bat.charging);
      setChargingTime(bat.chargingTime);
      setDischargingTime(bat.dischargingTime);

      const now = Date.now();
      if (!firstSampleRef.current) {
        firstSampleRef.current = { level: pct, ts: now };
      } else {
        const dtHrs = (now - firstSampleRef.current.ts) / 3_600_000;
        const dPct = pct - firstSampleRef.current.level;
        if (dtHrs > 0.005 && Math.abs(dPct) >= 1) {
          setMeasuredRatePctHr(Number((dPct / dtHrs).toFixed(1)));
        }
      }
    };

    const handler = () => {
      if (batteryObj) updateBattery(batteryObj);
    };

    nav
      .getBattery()
      .then((bat) => {
        if (!active) return;
        batteryObj = bat;
        setApiSupported(true);
        updateBattery(bat);
        bat.addEventListener('levelchange', handler);
        bat.addEventListener('chargingchange', handler);
        bat.addEventListener('chargingtimechange', handler);
        bat.addEventListener('dischargingtimechange', handler);
      })
      .catch(() => {
        if (active) setApiSupported(false);
      });

    return () => {
      active = false;
      if (batteryObj) {
        batteryObj.removeEventListener('levelchange', handler);
        batteryObj.removeEventListener('chargingchange', handler);
        batteryObj.removeEventListener('chargingtimechange', handler);
        batteryObj.removeEventListener('dischargingtimechange', handler);
      }
    };
  }, []);

  // Estimator calculations (Nominal Li-Ion voltage ~3.85V, ~82% average thermal/CC-CV efficiency)
  const capacityWh = (batteryMah * 3.85) / 1000;
  const pctNeeded = Math.max(0, targetPctInput - currentPctInput);
  const whNeeded = capacityWh * (pctNeeded / 100);
  const effectiveWatts = Math.max(2, chargerWatts * 0.78);
  const estChargeMins = Math.round((whNeeded / effectiveWatts) * 60);
  // Typical Li-Ion degradation ~0.65% per month (~7.8% per year)
  const estHealthPct = Math.max(62, Math.round(100 - phoneAgeMonths * 0.65));
  const estRemainingMah = Math.round((batteryMah * estHealthPct) / 100);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      <div className="p-5 sm:p-7 space-y-6">
        {/* Live Hardware Battery Sensor Panel */}
        {apiSupported === true ? (
          <div className="p-5 sm:p-6 rounded-[8px] bg-gradient-to-br from-slate-900 to-emerald-950 text-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                  {charging ? (
                    <BatteryCharging className="h-7 w-7" />
                  ) : levelPct > 70 ? (
                    <BatteryFull className="h-7 w-7" />
                  ) : (
                    <BatteryMedium className="h-7 w-7" />
                  )}
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 block">
                    Live Device Battery Status
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold font-mono">{levelPct}%</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white/10">
                      {charging ? 'Plugged In & Charging' : 'On Battery Power'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-left sm:text-right text-xs space-y-1">
                <p className="text-slate-300 flex items-center gap-1.5 sm:justify-end">
                  <Clock className="h-3.5 w-3.5 text-emerald-300" />
                  {charging
                    ? `Est. Full: ${formatSeconds(chargingTime)}`
                    : `Est. Remaining: ${formatSeconds(dischargingTime)}`}
                </p>
                <p className="text-slate-300 flex items-center gap-1.5 sm:justify-end">
                  <Zap className="h-3.5 w-3.5 text-amber-300" />
                  {measuredRatePctHr !== null
                    ? `Live Rate: ${measuredRatePctHr > 0 ? '+' : ''}${measuredRatePctHr}% / hr`
                    : 'Keep tab open ~1-2 min to measure live %/hr rate'}
                </p>
              </div>
            </div>

            <div className="w-full h-3 bg-white/15 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  levelPct <= 20 ? 'bg-rose-500' : levelPct <= 50 ? 'bg-amber-400' : 'bg-emerald-400'
                }`}
                style={{ width: `${levelPct}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-[6px] bg-indigo-50 border border-indigo-200 flex items-start gap-2.5 text-xs text-indigo-900">
            <Info className="h-4 w-4 text-[#414FA8] shrink-0 mt-0.5" />
            <div>
              <strong>Note for Safari / iOS / Firefox:</strong> Your browser hides live hardware battery telemetry for privacy. Use the interactive <strong>Charging Speed &amp; Battery Health Estimator</strong> below—or open this page in Chrome/Edge on Android/Windows for live sensor readings.
            </div>
          </div>
        )}

        {/* Charging Speed & Battery Health Calculator */}
        <div className="p-5 rounded-[8px] bg-slate-50 border border-gray-200 space-y-5">
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-[#414FA8]" />
            <h2 className="text-sm font-bold text-gray-900">
              Charging Speed &amp; Battery Health Estimator
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <label className="space-y-1.5 block">
              <span className="font-bold text-gray-700 flex justify-between">
                <span>Battery Capacity</span>
                <span className="font-mono text-[#414FA8]">{batteryMah} mAh</span>
              </span>
              <input
                type="range"
                min={2000}
                max={7000}
                step={100}
                value={batteryMah}
                onChange={(e) => setBatteryMah(Number(e.target.value))}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="font-bold text-gray-700 flex justify-between">
                <span>Charger Wattage</span>
                <span className="font-mono text-[#414FA8]">{chargerWatts} W</span>
              </span>
              <input
                type="range"
                min={5}
                max={120}
                step={1}
                value={chargerWatts}
                onChange={(e) => setChargerWatts(Number(e.target.value))}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
              <div className="flex flex-wrap gap-1 pt-0.5">
                {[10, 18, 25, 33, 67, 100].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setChargerWatts(w)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border cursor-pointer ${
                      chargerWatts === w
                        ? 'bg-[#414FA8] text-white border-[#414FA8]'
                        : 'bg-white text-gray-700 border-gray-200'
                    }`}
                  >
                    {w}W
                  </button>
                ))}
              </div>
            </label>

            <label className="space-y-1.5 block">
              <span className="font-bold text-gray-700 flex justify-between">
                <span>Device Age</span>
                <span className="font-mono text-[#414FA8]">{phoneAgeMonths} months</span>
              </span>
              <input
                type="range"
                min={1}
                max={60}
                value={phoneAgeMonths}
                onChange={(e) => setPhoneAgeMonths(Number(e.target.value))}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="font-bold text-gray-700 flex justify-between">
                <span>Start Charge %</span>
                <span className="font-mono text-[#414FA8]">{currentPctInput}%</span>
              </span>
              <input
                type="range"
                min={0}
                max={95}
                value={currentPctInput}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setCurrentPctInput(v);
                  if (v >= targetPctInput) setTargetPctInput(Math.min(100, v + 5));
                }}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="font-bold text-gray-700 flex justify-between">
                <span>Target Charge %</span>
                <span className="font-mono text-[#414FA8]">{targetPctInput}%</span>
              </span>
              <input
                type="range"
                min={5}
                max={100}
                value={targetPctInput}
                onChange={(e) => setTargetPctInput(Math.max(currentPctInput + 1, Number(e.target.value)))}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
            </label>
          </div>

          {/* Output Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded bg-white border border-gray-200 text-center">
              <span className="text-[11px] font-semibold text-gray-500 uppercase block">
                Est. Charge Time ({currentPctInput}%→{targetPctInput}%)
              </span>
              <span className="text-2xl font-extrabold font-mono text-[#414FA8] mt-1 block">
                {estChargeMins >= 60
                  ? `${Math.floor(estChargeMins / 60)}h ${estChargeMins % 60}m`
                  : `${estChargeMins} min`}
              </span>
            </div>

            <div className="p-3.5 rounded bg-white border border-gray-200 text-center">
              <span className="text-[11px] font-semibold text-gray-500 uppercase block">
                Est. Battery Health
              </span>
              <span
                className={`text-2xl font-extrabold font-mono mt-1 block ${
                  estHealthPct >= 85
                    ? 'text-emerald-600'
                    : estHealthPct >= 75
                    ? 'text-amber-600'
                    : 'text-rose-600'
                }`}
              >
                ~{estHealthPct}%
              </span>
            </div>

            <div className="p-3.5 rounded bg-white border border-gray-200 text-center">
              <span className="text-[11px] font-semibold text-gray-500 uppercase block">
                Usable Capacity
              </span>
              <span className="text-2xl font-extrabold font-mono text-gray-900 mt-1 block">
                {estRemainingMah} <span className="text-xs font-semibold text-gray-500">mAh</span>
              </span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">Check live battery charge status &amp; fast-charging times:</span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/battery-health-estimator"
            title="Battery Health & Charging Speed Estimator"
            message="Check live battery charging speed, estimated full time & battery health in your browser:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
