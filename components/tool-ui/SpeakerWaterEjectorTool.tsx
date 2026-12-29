'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Droplets,
  Play,
  Square,
  Volume2,
  Wind,
  Sliders,
  Waves,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

type EjectMode = 'pulse-165' | 'dust-sweep' | 'deep-bass' | 'manual';

interface ModeConfig {
  id: EjectMode;
  label: string;
  badge: string;
  desc: string;
  defaultHz: number;
  durationSec: number;
}

const MODES: ModeConfig[] = [
  {
    id: 'pulse-165',
    label: 'Water Eject Pulse',
    badge: '165 Hz Recommended',
    desc: 'Apple Watch-style rhythmic 165 Hz acoustic pulses that push water droplets out of phone speaker grilles.',
    defaultHz: 165,
    durationSec: 30,
  },
  {
    id: 'dust-sweep',
    label: 'Dust & Lint Sweep',
    badge: '100–250 Hz Sweep',
    desc: 'Continuous low-to-mid acoustic frequency sweep designed to vibrate fine pocket dust off speaker mesh.',
    defaultHz: 140,
    durationSec: 30,
  },
  {
    id: 'deep-bass',
    label: 'Deep Bass Shake',
    badge: '120 Hz Heavy',
    desc: 'Strong continuous 120 Hz membrane excursion for stubborn trapped moisture after rain or splashes.',
    defaultHz: 120,
    durationSec: 25,
  },
  {
    id: 'manual',
    label: 'Custom Frequency',
    badge: '80–500 Hz',
    desc: 'Manually tune frequency and waveform to find the strongest acoustic resonance for your device speaker.',
    defaultHz: 165,
    durationSec: 30,
  },
];

export function SpeakerWaterEjectorTool() {
  const [mode, setMode] = useState<EjectMode>('pulse-165');
  const [isPlaying, setIsPlaying] = useState(false);
  const [completedCycle, setCompletedCycle] = useState(false);
  const [volume, setVolume] = useState(85);
  const [manualFreq, setManualFreq] = useState(165);
  const [waveform, setWaveform] = useState<OscillatorType>('sine');
  const [liveFreq, setLiveFreq] = useState(165);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [progress, setProgress] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);
  const pulseTimerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const activeConfig = MODES.find((m) => m.id === mode) ?? MODES[0];

  const stopEjection = useCallback((markComplete = false) => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (pulseTimerRef.current !== null) {
      window.clearInterval(pulseTimerRef.current);
      pulseTimerRef.current = null;
    }

    if (gainRef.current && audioCtxRef.current) {
      try {
        const now = audioCtxRef.current.currentTime;
        gainRef.current.gain.cancelScheduledValues(now);
        gainRef.current.gain.setTargetAtTime(0.0001, now, 0.03);
      } catch {
        // Ignore teardown error
      }
    }

    const oldOsc = oscRef.current;
    oscRef.current = null;
    if (oldOsc) {
      window.setTimeout(() => {
        try {
          oldOsc.stop();
          oldOsc.disconnect();
        } catch {
          // Already stopped
        }
      }, 60);
    }

    setIsPlaying(false);
    if (markComplete) {
      setCompletedCycle(true);
      setProgress(100);
      setSecondsLeft(0);
    }
  }, []);

  useEffect(() => {
    return () => {
      stopEjection(false);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [stopEjection]);

  // Live volume update while running
  useEffect(() => {
    if (isPlaying && gainRef.current && audioCtxRef.current && mode !== 'pulse-165') {
      const targetGain = (volume / 100) * 0.9;
      gainRef.current.gain.setTargetAtTime(targetGain, audioCtxRef.current.currentTime, 0.05);
    }
  }, [volume, isPlaying, mode]);

  // Live manual frequency / waveform update while running
  useEffect(() => {
    if (isPlaying && mode === 'manual' && oscRef.current && audioCtxRef.current) {
      oscRef.current.frequency.setTargetAtTime(manualFreq, audioCtxRef.current.currentTime, 0.04);
      oscRef.current.type = waveform;
    }
  }, [manualFreq, waveform, isPlaying, mode]);

  const drawVisualizer = useCallback(() => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      analyser.getByteTimeDomainData(dataArray);
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      // Subtle background grid line
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      // Acoustic wave
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#0EA5E9';
      ctx.beginPath();

      const sliceWidth = width / bufferLength;
      let x = 0;
      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * height) / 2;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
        x += sliceWidth;
      }
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();
  }, []);

  const startEjection = () => {
    stopEjection(false);
    setCompletedCycle(false);

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;

    const targetVol = (volume / 100) * 0.9;
    const startHz = mode === 'manual' ? manualFreq : activeConfig.defaultHz;

    osc.type = mode === 'manual' ? waveform : mode === 'deep-bass' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(startHz, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(targetVol, ctx.currentTime + 0.12);

    osc.connect(gain);
    gain.connect(analyser);
    analyser.connect(ctx.destination);
    osc.start();

    oscRef.current = osc;
    gainRef.current = gain;
    analyserRef.current = analyser;

    const totalMs = activeConfig.durationSec * 1000;
    startTimeRef.current = Date.now();
    setLiveFreq(startHz);
    setSecondsLeft(activeConfig.durationSec);
    setProgress(0);
    setIsPlaying(true);

    // Pulse or sweep modulation
    if (mode === 'pulse-165') {
      let pulseOn = true;
      pulseTimerRef.current = window.setInterval(() => {
        if (!gainRef.current || !audioCtxRef.current || !oscRef.current) return;
        const now = audioCtxRef.current.currentTime;
        pulseOn = !pulseOn;
        const volLevel = (volume / 100) * 0.9;
        if (pulseOn) {
          // Slight 160-170Hz wobble improves droplet release
          const wobbleHz = 165 + Math.round((Math.random() - 0.5) * 8);
          oscRef.current.frequency.setTargetAtTime(wobbleHz, now, 0.03);
          setLiveFreq(wobbleHz);
          gainRef.current.gain.setTargetAtTime(volLevel, now, 0.025);
        } else {
          gainRef.current.gain.setTargetAtTime(0.02, now, 0.025);
        }
      }, 450);
    } else if (mode === 'dust-sweep') {
      let step = 0;
      pulseTimerRef.current = window.setInterval(() => {
        if (!oscRef.current || !audioCtxRef.current) return;
        step += 1;
        // Smooth sawtooth sweep between 100 Hz and 250 Hz every 3 seconds
        const ratio = (step % 30) / 30;
        const freq = Math.round(100 + ratio * 150);
        oscRef.current.frequency.setTargetAtTime(freq, audioCtxRef.current.currentTime, 0.05);
        setLiveFreq(freq);
      }, 100);
    }

    // Countdown & auto-stop timer
    intervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      const rem = Math.max(0, Math.ceil((totalMs - elapsed) / 1000));
      setProgress(pct);
      setSecondsLeft(rem);
      if (elapsed >= totalMs) {
        stopEjection(true);
      }
    }, 150);

    drawVisualizer();
  };

  const handleModeChange = (nextMode: EjectMode) => {
    if (isPlaying) {
      stopEjection(false);
    }
    setMode(nextMode);
    setCompletedCycle(false);
    const cfg = MODES.find((m) => m.id === nextMode) ?? MODES[0];
    setLiveFreq(nextMode === 'manual' ? manualFreq : cfg.defaultHz);
    setSecondsLeft(cfg.durationSec);
    setProgress(0);
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      {/* Top Mode Bar */}
      <div className="p-4 sm:p-5 bg-slate-50 border-b border-gray-200">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModeChange(m.id)}
                className={`text-left p-3 rounded-[6px] border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#EEF1FB] border-[#414FA8] ring-1 ring-[#414FA8]/30'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className={`text-xs font-bold ${active ? 'text-[#414FA8]' : 'text-gray-900'}`}>
                    {m.label}
                  </span>
                </div>
                <span className="inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                  {m.badge}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-gray-600 mt-3 leading-relaxed">{activeConfig.desc}</p>
      </div>

      {/* Main Ejector Stage */}
      <div className="p-5 sm:p-8 flex flex-col items-center text-center space-y-6">
        {/* Big Acoustic Pulse Button */}
        <div className="relative flex flex-col items-center">
          <button
            type="button"
            onClick={isPlaying ? () => stopEjection(false) : startEjection}
            className={`relative h-40 w-40 sm:h-44 sm:w-44 rounded-full flex flex-col items-center justify-center gap-2 font-bold shadow-lg transition-all cursor-pointer select-none ${
              isPlaying
                ? 'bg-gradient-to-br from-sky-500 to-indigo-600 text-white ring-8 ring-sky-200/70 animate-pulse'
                : 'bg-gradient-to-br from-[#414FA8] to-sky-600 hover:from-[#34408F] hover:to-sky-700 text-white ring-4 ring-indigo-100 hover:scale-[1.02]'
            }`}
            aria-label={isPlaying ? 'Stop Speaker Water Ejector' : 'Start Speaker Water Ejector'}
          >
            {isPlaying ? (
              <>
                <Square className="h-9 w-9 fill-current" />
                <span className="text-sm tracking-wide uppercase">Stop ({secondsLeft}s)</span>
                <span className="text-xs font-mono bg-black/20 px-2 py-0.5 rounded">
                  {liveFreq} Hz
                </span>
              </>
            ) : (
              <>
                <Droplets className="h-10 w-10" />
                <span className="text-sm sm:text-base tracking-wide uppercase">Eject Water</span>
                <span className="text-[11px] text-sky-100 font-medium flex items-center gap-1">
                  <Play className="h-3 w-3 fill-current" />
                  Tap to Start
                </span>
              </>
            )}
          </button>
        </div>

        {/* Live Progress Bar & Waveform */}
        <div className="w-full max-w-xl space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
            <span className="flex items-center gap-1.5">
              <Waves className="h-3.5 w-3.5 text-sky-600" />
              {isPlaying ? `Active Acoustic Vibration (${liveFreq} Hz)` : 'Acoustic Wave Visualizer'}
            </span>
            <span className="font-mono text-gray-900">
              {isPlaying ? `${progress}% • ${secondsLeft}s left` : `${activeConfig.durationSec}s cycle`}
            </span>
          </div>

          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
            <div
              className="h-full bg-gradient-to-r from-sky-500 to-[#414FA8] transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="w-full h-20 bg-slate-950 rounded-[6px] border border-slate-800 overflow-hidden relative flex items-center justify-center">
            <canvas ref={canvasRef} width={560} height={80} className="w-full h-full" />
            {!isPlaying && (
              <span className="absolute text-xs text-slate-400 font-medium flex items-center gap-1.5">
                <Wind className="h-3.5 w-3.5 text-sky-400" />
                Press &ldquo;Eject Water&rdquo; to generate cleaning sound waves
              </span>
            )}
          </div>
        </div>

        {/* Completed Cycle Banner */}
        {completedCycle && (
          <div className="w-full max-w-xl p-4 rounded-[6px] bg-emerald-50 border border-emerald-200 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs sm:text-sm font-bold text-emerald-900">
                  Cleaning Cycle Complete!
                </p>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Gently pat your speaker grille on a dry microfiber cloth. Run 1–2 more cycles if audio still sounds muffled.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={startEjection}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Run Again
              </button>
              <Link
                prefetch={false}
                href="/tools/speaker-test"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#414FA8] text-white text-xs font-semibold hover:bg-[#35408D]"
              >
                Test Speaker
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Controls Panel */}
        <div className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-2">
          {/* Volume Control */}
          <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="eject-volume"
                className="text-xs font-bold text-gray-800 flex items-center gap-1.5"
              >
                <Volume2 className="h-3.5 w-3.5 text-[#414FA8]" />
                Output Intensity
              </label>
              <span className="text-xs font-mono font-bold text-[#414FA8]">{volume}%</span>
            </div>
            <input
              id="eject-volume"
              type="range"
              min={20}
              max={100}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
            <p className="text-[11px] text-gray-500">
              Turn your phone&apos;s physical volume to 90–100% and point the speaker downward.
            </p>
          </div>

          {/* Manual Frequency or Quick Tips */}
          {mode === 'manual' ? (
            <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="manual-hz"
                  className="text-xs font-bold text-gray-800 flex items-center gap-1.5"
                >
                  <Sliders className="h-3.5 w-3.5 text-[#414FA8]" />
                  Frequency
                </label>
                <span className="text-xs font-mono font-bold text-[#414FA8]">{manualFreq} Hz</span>
              </div>
              <input
                id="manual-hz"
                type="range"
                min={80}
                max={500}
                step={5}
                value={manualFreq}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setManualFreq(val);
                  setLiveFreq(val);
                }}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
              <div className="flex items-center gap-1.5 pt-1">
                {(['sine', 'triangle', 'sawtooth'] as OscillatorType[]).map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWaveform(w)}
                    className={`flex-1 py-1 text-[11px] font-semibold rounded border capitalize cursor-pointer ${
                      waveform === w
                        ? 'bg-[#414FA8] text-white border-[#414FA8]'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-3.5 rounded-[6px] bg-amber-50 border border-amber-200 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                Best Results Tip
              </div>
              <ul className="text-[11px] text-amber-800 space-y-1 list-disc pl-4">
                <li>Disconnect Bluetooth earphones or AirPods first.</li>
                <li>Place phone face-down or tilt speaker grille downward.</li>
                <li>Keep earphones away from ears while playing high-volume tones.</li>
              </ul>
            </div>
          )}
        </div>

        {/* Share Strip */}
        <div className="w-full pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Phone fell in water? Share this instant fix with friends:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/speaker-water-ejector"
            title="Speaker Water & Dust Ejector (165 Hz Sound Tool)"
            message="Phone speaker sounding muffled after water splash? Use this free 165 Hz Speaker Water Ejector online:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
