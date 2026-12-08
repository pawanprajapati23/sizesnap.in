'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Monitor, RotateCcw, Gauge, Zap } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

function snapStandardHz(measured: number): number {
  const standards = [30, 60, 75, 90, 120, 144, 165, 180, 240, 300, 360];
  let best = Math.round(measured);
  let minDiff = Infinity;
  for (const s of standards) {
    const diff = Math.abs(measured - s);
    if (diff < minDiff && diff <= 3.5) {
      minDiff = diff;
      best = s;
    }
  }
  return best;
}

export function RefreshRateTestTool() {
  const [liveHz, setLiveHz] = useState<number>(60);
  const [avgHz, setAvgHz] = useState<number>(60);
  const [minHz, setMinHz] = useState<number | null>(null);
  const [maxHz, setMaxHz] = useState<number | null>(null);
  const [frameMs, setFrameMs] = useState<number>(16.67);
  const [samples, setSamples] = useState<number>(0);
  const [history, setHistory] = useState<number[]>(() => Array(30).fill(60));
  const [speedPx, setSpeedPx] = useState<number>(480);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const resetCounterRef = useRef<number>(0);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();
    let frameTimes: number[] = [];
    let allHzSum = 0;
    let allHzCount = 0;
    let lastUiUpdate = performance.now();
    let ufoXFull = 0;
    let ufoXHalf = 0;
    let ufoXQuarter = 0;
    let frameIdx = 0;

    const loop = (now: number) => {
      const dt = now - lastTs;
      lastTs = now;
      frameIdx += 1;

      if (dt > 1 && dt < 250) {
        frameTimes.push(dt);
        if (frameTimes.length > 45) frameTimes.shift();
      }

      // Draw Motion Clarity comparison strip
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { width, height } = canvas;
          const dtSec = Math.min(0.05, dt / 1000);
          ufoXFull = (ufoXFull + speedPx * dtSec) % (width + 60);
          if (frameIdx % 2 === 0) {
            ufoXHalf = ufoXFull;
          }
          if (frameIdx % 4 === 0) {
            ufoXQuarter = ufoXFull;
          }

          ctx.fillStyle = '#0F172A';
          ctx.fillRect(0, 0, width, height);

          // Lane dividers
          const laneH = height / 3;
          ctx.strokeStyle = '#1E293B';
          ctx.lineWidth = 1;
          for (let l = 1; l < 3; l++) {
            ctx.beginPath();
            ctx.moveTo(0, l * laneH);
            ctx.lineTo(width, l * laneH);
            ctx.stroke();
          }

          const lanes = [
            { x: ufoXFull, color: '#38BDF8', label: 'Full Hz (Native)' },
            { x: ufoXHalf, color: '#A78BFA', label: 'Half FPS (1/2 Hz)' },
            { x: ufoXQuarter, color: '#FB7185', label: 'Quarter FPS (1/4 Hz)' },
          ];

          lanes.forEach((lane, idx) => {
            const cy = idx * laneH + laneH / 2;
            ctx.fillStyle = '#94A3B8';
            ctx.font = 'bold 11px monospace';
            ctx.fillText(lane.label, 12, idx * laneH + 17);

            // Crisp moving UFO/glider block
            const xPos = lane.x - 30;
            ctx.fillStyle = lane.color;
            ctx.beginPath();
            ctx.roundRect(xPos, cy - 11, 46, 22, 11);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(xPos + 14, cy, 4, 0, Math.PI * 2);
            ctx.arc(xPos + 32, cy, 4, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      }

      if (now - lastUiUpdate >= 220 && frameTimes.length >= 5) {
        lastUiUpdate = now;
        const avgDt = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
        const instHz = 1000 / avgDt;
        allHzSum += instHz;
        allHzCount += 1;

        setLiveHz(Number(instHz.toFixed(1)));
        setAvgHz(Number((allHzSum / allHzCount).toFixed(1)));
        setFrameMs(Number(avgDt.toFixed(2)));
        setSamples(allHzCount);
        setMinHz((prev) => (prev === null ? Number(instHz.toFixed(1)) : Math.min(prev, Number(instHz.toFixed(1)))));
        setMaxHz((prev) => (prev === null ? Number(instHz.toFixed(1)) : Math.max(prev, Number(instHz.toFixed(1)))));
        setHistory((prev) => [...prev.slice(1), Math.round(instHz)]);
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [speedPx]);

  const handleReset = () => {
    resetCounterRef.current += 1;
    setMinHz(null);
    setMaxHz(null);
    setSamples(0);
    setHistory(Array(30).fill(Math.round(liveHz)));
  };

  const detectedStandard = snapStandardHz(avgHz);
  const tierLabel =
    detectedStandard >= 144
      ? 'Pro Gaming Display (144Hz+)'
      : detectedStandard >= 115
      ? 'Smooth High Refresh (120Hz)'
      : detectedStandard >= 85
      ? 'Fluid Display (90Hz)'
      : 'Standard Display (60Hz)';

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      <div className="p-5 sm:p-7 space-y-6">
        {/* Big Live Hz Readout */}
        <div className="p-6 rounded-[8px] bg-gradient-to-br from-slate-900 to-indigo-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
              <Monitor className="h-3.5 w-3.5" />
              Detected Display Refresh Rate
            </span>
            <div className="flex items-baseline justify-center sm:justify-start gap-2">
              <span className="text-5xl sm:text-6xl font-extrabold font-mono text-white">
                {detectedStandard}
              </span>
              <span className="text-xl font-bold text-sky-400">Hz</span>
            </div>
            <p className="text-xs text-slate-300 font-medium">{tierLabel}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full sm:w-auto">
            <div className="p-3 rounded bg-white/10 border border-white/15 text-center">
              <span className="text-[10px] uppercase text-slate-300 block">Live FPS</span>
              <span className="text-lg font-extrabold font-mono text-emerald-300">{liveHz}</span>
            </div>
            <div className="p-3 rounded bg-white/10 border border-white/15 text-center">
              <span className="text-[10px] uppercase text-slate-300 block">Frame Time</span>
              <span className="text-lg font-extrabold font-mono text-sky-300">{frameMs} ms</span>
            </div>
            <div className="p-3 rounded bg-white/10 border border-white/15 text-center">
              <span className="text-[10px] uppercase text-slate-300 block">Min / Max</span>
              <span className="text-xs font-bold font-mono text-white">
                {minHz ?? '--'} / {maxHz ?? '--'}
              </span>
            </div>
            <div className="p-3 rounded bg-white/10 border border-white/15 text-center">
              <span className="text-[10px] uppercase text-slate-300 block">Samples</span>
              <span className="text-xs font-bold font-mono text-white">{samples}</span>
            </div>
          </div>
        </div>

        {/* Motion Clarity UFO Comparison Strip */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-[#414FA8]" />
              Live Motion Clarity Strip (Compare Smoothness Visually)
            </span>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-gray-500 font-medium">Speed:</span>
              {[320, 480, 720].map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setSpeedPx(spd)}
                  className={`px-2 py-0.5 rounded border text-[11px] font-bold cursor-pointer ${
                    speedPx === spd
                      ? 'bg-[#414FA8] text-white border-[#414FA8]'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {spd === 320 ? 'Slow' : spd === 480 ? 'Medium' : 'Fast'}
                </button>
              ))}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-semibold text-gray-700 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>
          </div>

          <div className="w-full rounded-[6px] overflow-hidden border border-slate-800">
            <canvas ref={canvasRef} width={720} height={195} className="w-full h-auto block" />
          </div>
        </div>

        {/* FPS Stability History Bars */}
        <div className="p-4 rounded-[6px] bg-gray-50 border border-gray-200 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-gray-700">
            <span className="flex items-center gap-1.5">
              <Gauge className="h-3.5 w-3.5 text-[#414FA8]" />
              Frame Rate Stability Timeline
            </span>
            <span className="font-mono text-[#414FA8]">Avg {avgHz} FPS</span>
          </div>
          <div className="h-14 flex items-end gap-1">
            {history.map((val, idx) => {
              const pct = Math.max(12, Math.min(100, (val / Math.max(144, detectedStandard)) * 100));
              return (
                <div
                  key={idx}
                  className="flex-1 rounded-t bg-[#414FA8]/80"
                  style={{ height: `${pct}%` }}
                />
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Check if your 90Hz, 120Hz, or 144Hz screen is really running at full speed:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/refresh-rate-test"
            title="Screen Refresh Rate (Hz) & FPS Tester Online"
            message="Check your phone or monitor's true refresh rate (60Hz / 90Hz / 120Hz / 144Hz) online:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
