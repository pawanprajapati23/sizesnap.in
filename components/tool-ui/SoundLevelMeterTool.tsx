'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Mic,
  Square,
  RotateCcw,
  Sliders,
  AlertCircle,
  ShieldCheck,
  Volume2,
  Activity,
} from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

interface NoiseLevelMeta {
  label: string;
  example: string;
  colorClass: string;
  badgeClass: string;
  strokeColor: string;
}

function getNoiseMeta(db: number): NoiseLevelMeta {
  if (db < 40) {
    return {
      label: 'Very Quiet',
      example: 'Quiet library, bedroom at night, soft whisper',
      colorClass: 'text-emerald-600',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      strokeColor: '#10B981',
    };
  }
  if (db < 60) {
    return {
      label: 'Normal / Calm',
      example: 'Quiet home, office room, normal conversation',
      colorClass: 'text-sky-600',
      badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
      strokeColor: '#0EA5E9',
    };
  }
  if (db < 75) {
    return {
      label: 'Moderate Noise',
      example: 'Busy cafe, TV audio, vacuum cleaner, light traffic',
      colorClass: 'text-indigo-600',
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      strokeColor: '#6366F1',
    };
  }
  if (db < 90) {
    return {
      label: 'Loud Environment',
      example: 'City traffic, honking, loud music, blender',
      colorClass: 'text-amber-600',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      strokeColor: '#F59E0B',
    };
  }
  return {
    label: 'Very Loud — Caution',
    example: 'Concert, horn nearby, power tools — hearing risk over time',
    colorClass: 'text-rose-600',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    strokeColor: '#E11D48',
  };
}

const REFERENCE_CHART = [
  { range: '20–35 dB', env: 'Whisper / Quiet Library', safety: 'Safe' },
  { range: '40–55 dB', env: 'Normal Home / Study Room', safety: 'Safe' },
  { range: '60–70 dB', env: 'Conversation / Classroom', safety: 'Safe' },
  { range: '75–85 dB', env: 'Indian City Traffic / Mixer', safety: 'Moderate' },
  { range: '90–105 dB', env: 'DJ Speaker / Loud Horn / Train', safety: 'Caution' },
  { range: '110+ dB', env: 'Firecrackers / Concert Front Row', safety: 'Hearing Risk' },
];

export function SoundLevelMeterTool() {
  const [isListening, setIsListening] = useState(false);
  const [currentDb, setCurrentDb] = useState<number>(0);
  const [minDb, setMinDb] = useState<number | null>(null);
  const [maxDb, setMaxDb] = useState<number | null>(null);
  const [avgDb, setAvgDb] = useState<number | null>(null);
  const [calibrationOffset, setCalibrationOffset] = useState<number>(0);
  const [bars, setBars] = useState<number[]>(() => Array(36).fill(18));
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const offsetRef = useRef<number>(0);
  const sumDbRef = useRef<number>(0);
  const countRef = useRef<number>(0);
  const smoothedDbRef = useRef<number>(35);
  const lastUiTickRef = useRef<number>(0);

  useEffect(() => {
    offsetRef.current = calibrationOffset;
  }, [calibrationOffset]);

  const stopMeter = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
    setIsListening(false);
  }, []);

  useEffect(() => {
    return () => {
      stopMeter();
    };
  }, [stopMeter]);

  const resetStats = () => {
    sumDbRef.current = 0;
    countRef.current = 0;
    setMinDb(null);
    setMaxDb(null);
    setAvgDb(null);
    setBars(Array(36).fill(18));
  };

  const startMeter = async () => {
    stopMeter();
    setErrorMsg(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg('Microphone API is not supported in this browser. Please use Chrome, Safari, or Edge.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
        video: false,
      });

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.5;
      source.connect(analyser);

      streamRef.current = stream;
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      sumDbRef.current = 0;
      countRef.current = 0;
      smoothedDbRef.current = 35;
      setMinDb(null);
      setMaxDb(null);
      setAvgDb(null);
      setIsListening(true);

      const timeData = new Float32Array(analyser.fftSize);

      const tick = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getFloatTimeDomainData(timeData);

        let sumSquares = 0;
        for (let i = 0; i < timeData.length; i++) {
          sumSquares += timeData[i] * timeData[i];
        }
        const rms = Math.sqrt(sumSquares / timeData.length);
        // Map normalized browser mic RMS (typical floor ~0.0002 to clip 1.0) to approximate dB SPL
        const dbfs = rms > 0.00001 ? 20 * Math.log10(rms) : -100;
        const rawSpl = Math.max(20, Math.min(120, dbfs + 98 + offsetRef.current));

        // Exponential smoothing for readable meter response
        smoothedDbRef.current = smoothedDbRef.current * 0.78 + rawSpl * 0.22;

        const now = Date.now();
        if (now - lastUiTickRef.current >= 95) {
          lastUiTickRef.current = now;
          const rounded = Math.round(smoothedDbRef.current);
          setCurrentDb(rounded);

          sumDbRef.current += rounded;
          countRef.current += 1;
          setAvgDb(Math.round(sumDbRef.current / countRef.current));
          setMinDb((prev) => (prev === null ? rounded : Math.min(prev, rounded)));
          setMaxDb((prev) => (prev === null ? rounded : Math.max(prev, rounded)));
          setBars((prev) => [...prev.slice(1), rounded]);
        }

        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setErrorMsg(
        'Microphone access was denied or no microphone was found. Please allow microphone permission to measure live sound levels.'
      );
      stopMeter();
    }
  };

  const displayDb = isListening ? currentDb : 0;
  const meta = getNoiseMeta(displayDb);
  const clampedGauge = Math.max(0, Math.min(120, displayDb));
  // Semicircle arc length = pi * r (r = 90 => ~282.7)
  const arcTotal = 282.7;
  const arcOffset = arcTotal - (clampedGauge / 120) * arcTotal;

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      {/* Main Gauge & Live Controls */}
      <div className="p-5 sm:p-8 flex flex-col items-center space-y-6">
        {/* Semicircle Decibel Gauge */}
        <div className="relative w-full max-w-[280px] flex flex-col items-center">
          <svg viewBox="0 0 220 125" className="w-full h-auto overflow-visible" aria-hidden="true">
            {/* Background Track */}
            <path
              d="M 20 110 A 90 90 0 0 1 200 110"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* Active Decibel Arc */}
            <path
              d="M 20 110 A 90 90 0 0 1 200 110"
              fill="none"
              stroke={isListening ? meta.strokeColor : '#94A3B8'}
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={arcTotal}
              strokeDashoffset={arcOffset}
              style={{ transition: 'stroke-dashoffset 120ms ease-out, stroke 200ms ease' }}
            />
          </svg>

          <div className="-mt-16 text-center">
            <div className="flex items-baseline justify-center gap-1">
              <span className={`text-4xl sm:text-5xl font-extrabold font-mono ${isListening ? meta.colorClass : 'text-gray-400'}`}>
                {displayDb}
              </span>
              <span className="text-sm font-bold text-gray-500">dB</span>
            </div>
            <div className="mt-2">
              <span
                className={`inline-block px-2.5 py-0.5 rounded border text-xs font-bold ${
                  isListening ? meta.badgeClass : 'bg-gray-100 text-gray-600 border-gray-200'
                }`}
              >
                {isListening ? meta.label : 'Meter Paused'}
              </span>
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-500 text-center max-w-md">
          {isListening
            ? `Similar to: ${meta.example}`
            : 'Click Start Decibel Meter below to measure ambient room, classroom, AC, or traffic noise locally.'}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={isListening ? stopMeter : startMeter}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-[6px] text-sm font-bold shadow cursor-pointer transition-colors ${
              isListening
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-[#414FA8] hover:bg-[#35408D] text-white'
            }`}
          >
            {isListening ? (
              <>
                <Square className="h-4 w-4 fill-current" />
                Stop Meter
              </>
            ) : (
              <>
                <Mic className="h-4 w-4" />
                Start Decibel Meter
              </>
            )}
          </button>

          <button
            type="button"
            onClick={resetStats}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[6px] bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Min/Max
          </button>
        </div>

        {errorMsg && (
          <div className="w-full max-w-xl p-3.5 rounded-[6px] bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Live Stats Row */}
        <div className="w-full max-w-xl grid grid-cols-3 gap-3">
          <div className="p-3 rounded-[6px] bg-gray-50 border border-gray-200 text-center">
            <span className="text-[11px] font-semibold text-gray-500 uppercase block">Minimum</span>
            <span className="text-lg sm:text-xl font-extrabold font-mono text-emerald-700">
              {minDb !== null ? `${minDb} dB` : '--'}
            </span>
          </div>
          <div className="p-3 rounded-[6px] bg-gray-50 border border-gray-200 text-center">
            <span className="text-[11px] font-semibold text-gray-500 uppercase block">Average</span>
            <span className="text-lg sm:text-xl font-extrabold font-mono text-indigo-700">
              {avgDb !== null ? `${avgDb} dB` : '--'}
            </span>
          </div>
          <div className="p-3 rounded-[6px] bg-gray-50 border border-gray-200 text-center">
            <span className="text-[11px] font-semibold text-gray-500 uppercase block">Peak (Max)</span>
            <span className="text-lg sm:text-xl font-extrabold font-mono text-rose-600">
              {maxDb !== null ? `${maxDb} dB` : '--'}
            </span>
          </div>
        </div>

        {/* Live Rolling Sound History Bar Graph */}
        <div className="w-full max-w-xl p-4 rounded-[6px] bg-slate-950 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5 font-semibold">
              <Activity className="h-3.5 w-3.5 text-sky-400" />
              Live Sound Level Timeline
            </span>
            <span className="font-mono">0 – 120 dB</span>
          </div>
          <div className="h-24 flex items-end gap-1">
            {bars.map((val, idx) => {
              const pct = Math.max(8, Math.min(100, (val / 115) * 100));
              const barMeta = getNoiseMeta(val);
              return (
                <div
                  key={idx}
                  className="flex-1 rounded-t transition-all duration-100"
                  style={{
                    height: `${pct}%`,
                    backgroundColor: isListening ? barMeta.strokeColor : '#334155',
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Calibration & Privacy Strip */}
        <div className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="db-offset"
                className="text-xs font-bold text-gray-800 flex items-center gap-1.5"
              >
                <Sliders className="h-3.5 w-3.5 text-[#414FA8]" />
                Mic Calibration Offset
              </label>
              <span className="text-xs font-mono font-bold text-[#414FA8]">
                {calibrationOffset > 0 ? `+${calibrationOffset}` : calibrationOffset} dB
              </span>
            </div>
            <input
              id="db-offset"
              type="range"
              min={-20}
              max={20}
              step={1}
              value={calibrationOffset}
              onChange={(e) => setCalibrationOffset(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
            <p className="text-[11px] text-gray-500">
              Fine-tune if your device microphone reads higher or lower than a reference SPL meter.
            </p>
          </div>

          <div className="p-3.5 rounded-[6px] bg-emerald-50 border border-emerald-200 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Zero Audio Recording
            </div>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              Your microphone audio is analyzed mathematically in real time inside your browser memory. No audio is ever recorded, saved, or sent to any server.
            </p>
          </div>
        </div>

        {/* Noise Reference Table */}
        <div className="w-full max-w-xl rounded-[6px] border border-gray-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-slate-50 border-b border-gray-200 flex items-center gap-1.5 text-xs font-bold text-gray-800">
            <Volume2 className="h-3.5 w-3.5 text-[#414FA8]" />
            Decibel (dB) Reference Chart
          </div>
          <div className="divide-y divide-gray-100 text-xs">
            {REFERENCE_CHART.map((row) => (
              <div key={row.range} className="px-4 py-2 flex items-center justify-between gap-2">
                <span className="font-mono font-bold text-gray-900 w-24 shrink-0">{row.range}</span>
                <span className="text-gray-600 flex-1">{row.env}</span>
                <span className="text-[11px] font-semibold text-gray-700 shrink-0">{row.safety}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Share Strip */}
        <div className="w-full pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Check classroom, office, AC, or neighborhood noise instantly:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/sound-level-meter"
            title="Online Sound Level / Decibel (dB) Meter"
            message="Measure room or traffic noise in dB right from your phone or laptop browser (no app needed):"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
