'use client';

import React, { useState, useRef } from 'react';
import {
  Wifi,
  Play,
  Square,
  ArrowDown,
  ArrowUp,
  Activity,
  Gauge,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

type TestStage = 'idle' | 'ping' | 'download' | 'upload' | 'done';

interface NetworkInfoLike {
  effectiveType?: string;
  downlink?: number;
  rtt?: number;
}

export function InternetSpeedTestTool() {
  const [stage, setStage] = useState<TestStage>('idle');
  const [pingMs, setPingMs] = useState<number | null>(null);
  const [jitterMs, setJitterMs] = useState<number | null>(null);
  const [downloadMbps, setDownloadMbps] = useState<number | null>(null);
  const [uploadMbps, setUploadMbps] = useState<number | null>(null);
  const [liveGaugeMbps, setLiveGaugeMbps] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [speedSamples, setSpeedSamples] = useState<number[]>([]);

  const abortRef = useRef<AbortController | null>(null);

  const stopTest = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setStage('idle');
    setProgress(0);
  };

  const runSpeedTest = async () => {
    stopTest();
    setErrorMsg(null);
    setPingMs(null);
    setJitterMs(null);
    setDownloadMbps(null);
    setUploadMbps(null);
    setLiveGaugeMbps(0);
    setSpeedSamples([]);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      // STAGE 1: Ping & Jitter (8 samples)
      setStage('ping');
      const pings: number[] = [];
      for (let i = 0; i < 8; i++) {
        const t0 = performance.now();
        await fetch(`/api/speed-test?mode=ping&r=${Date.now()}-${i}`, {
          cache: 'no-store',
          signal: controller.signal,
        });
        const rtt = performance.now() - t0;
        if (i > 0) pings.push(rtt); // discard first warmup sample
        setProgress(Math.round(((i + 1) / 8) * 25));
      }

      const avgPing = pings.reduce((a, b) => a + b, 0) / pings.length;
      let jitterSum = 0;
      for (let i = 1; i < pings.length; i++) {
        jitterSum += Math.abs(pings[i] - pings[i - 1]);
      }
      const avgJitter = pings.length > 1 ? jitterSum / (pings.length - 1) : 0;
      setPingMs(Math.round(avgPing));
      setJitterMs(Number(avgJitter.toFixed(1)));

      // STAGE 2: Download Speed (4 progressive chunks)
      setStage('download');
      const dlSizes = [512 * 1024, 1024 * 1024, 2 * 1024 * 1024, 3 * 1024 * 1024];
      const dlReadings: number[] = [];

      for (let i = 0; i < dlSizes.length; i++) {
        const size = dlSizes[i];
        const t0 = performance.now();
        const res = await fetch(`/api/speed-test?mode=download&bytes=${size}&r=${Date.now()}-${i}`, {
          cache: 'no-store',
          signal: controller.signal,
        });
        const buf = await res.arrayBuffer();
        const elapsedSec = Math.max(0.01, (performance.now() - t0) / 1000);
        const mbps = (buf.byteLength * 8) / (elapsedSec * 1_000_000);
        dlReadings.push(mbps);
        setLiveGaugeMbps(Number(mbps.toFixed(1)));
        setSpeedSamples((prev) => [...prev, Number(mbps.toFixed(1))]);
        setProgress(25 + Math.round(((i + 1) / dlSizes.length) * 40));
      }

      // Weighted toward larger steady-state chunks
      const dlSteady = dlReadings.slice(1);
      const finalDl =
        dlSteady.reduce((a, b) => a + b, 0) / Math.max(1, dlSteady.length);
      setDownloadMbps(Number(finalDl.toFixed(2)));

      // STAGE 3: Upload Speed (3 chunks)
      setStage('upload');
      const ulSizes = [256 * 1024, 512 * 1024, 1024 * 1024];
      const ulReadings: number[] = [];

      for (let i = 0; i < ulSizes.length; i++) {
        const payload = new Uint8Array(ulSizes[i]);
        for (let b = 0; b < payload.length; b += 97) {
          payload[b] = (b * 31) & 0xff;
        }
        const t0 = performance.now();
        await fetch(`/api/speed-test?r=${Date.now()}-${i}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/octet-stream' },
          body: payload,
          cache: 'no-store',
          signal: controller.signal,
        });
        const elapsedSec = Math.max(0.01, (performance.now() - t0) / 1000);
        const mbps = (payload.byteLength * 8) / (elapsedSec * 1_000_000);
        ulReadings.push(mbps);
        setLiveGaugeMbps(Number(mbps.toFixed(1)));
        setSpeedSamples((prev) => [...prev, Number(mbps.toFixed(1))]);
        setProgress(65 + Math.round(((i + 1) / ulSizes.length) * 35));
      }

      const finalUl = ulReadings.reduce((a, b) => a + b, 0) / Math.max(1, ulReadings.length);
      setUploadMbps(Number(finalUl.toFixed(2)));
      setLiveGaugeMbps(Number(finalDl.toFixed(1)));
      setProgress(100);
      setStage('done');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setErrorMsg('Speed test interrupted due to network drop. Please check your connection and try again.');
      setStage('idle');
    }
  };

  const navConn =
    typeof navigator !== 'undefined'
      ? (navigator as Navigator & { connection?: NetworkInfoLike }).connection
      : undefined;

  const rating =
    downloadMbps === null
      ? null
      : downloadMbps >= 100
      ? { label: 'Ultra-Fast Fiber / 5G', detail: '4K HDR streaming, cloud gaming & large uploads effortlessly' }
      : downloadMbps >= 30
      ? { label: 'Fast Broadband / 4G+', detail: 'Smooth Full HD / 4K video calls, gaming & multi-device use' }
      : downloadMbps >= 10
      ? { label: 'Good Everyday Speed', detail: 'HD streaming, Zoom/Meet calls & smooth browsing' }
      : { label: 'Basic Connection', detail: 'Suitable for messaging, light web browsing & SD video' };

  const isRunning = stage === 'ping' || stage === 'download' || stage === 'upload';

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      <div className="p-5 sm:p-8 flex flex-col items-center space-y-6">
        {/* Live Speed Readout Hero */}
        <div className="w-full max-w-xl p-6 rounded-[10px] bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
            <Gauge className="h-4 w-4" />
            {stage === 'idle'
              ? 'Ready to Test Internet Speed'
              : stage === 'ping'
              ? 'Measuring Ping & Jitter...'
              : stage === 'download'
              ? 'Testing Download Speed...'
              : stage === 'upload'
              ? 'Testing Upload Speed...'
              : 'Speed Test Complete'}
          </div>

          <div className="flex items-baseline justify-center gap-2">
            <span className="text-5xl sm:text-6xl font-extrabold font-mono">
              {stage === 'ping' ? (pingMs ?? '...') : liveGaugeMbps.toFixed(1)}
            </span>
            <span className="text-lg font-bold text-sky-400">
              {stage === 'ping' ? 'ms' : 'Mbps'}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={isRunning ? stopTest : runSpeedTest}
              className={`inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-bold shadow-lg transition-all cursor-pointer ${
                isRunning
                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                  : 'bg-[#6366F1] hover:bg-[#4F46E5] text-white'
              }`}
            >
              {isRunning ? (
                <>
                  <Square className="h-4 w-4 fill-current" />
                  Stop Test
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  {stage === 'done' ? 'Run Speed Test Again' : 'Start Speed Test'}
                </>
              )}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="w-full max-w-xl p-3.5 rounded bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* 4 Core Metric Cards */}
        <div className="w-full max-w-xl grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 text-center">
            <span className="text-[11px] font-bold text-gray-500 flex items-center justify-center gap-1">
              <ArrowDown className="h-3.5 w-3.5 text-emerald-600" />
              Download
            </span>
            <span className="text-xl font-extrabold font-mono text-gray-900 mt-1 block">
              {downloadMbps !== null ? downloadMbps : '--'}
            </span>
            <span className="text-[10px] text-gray-500">Mbps</span>
          </div>

          <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 text-center">
            <span className="text-[11px] font-bold text-gray-500 flex items-center justify-center gap-1">
              <ArrowUp className="h-3.5 w-3.5 text-indigo-600" />
              Upload
            </span>
            <span className="text-xl font-extrabold font-mono text-gray-900 mt-1 block">
              {uploadMbps !== null ? uploadMbps : '--'}
            </span>
            <span className="text-[10px] text-gray-500">Mbps</span>
          </div>

          <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 text-center">
            <span className="text-[11px] font-bold text-gray-500 flex items-center justify-center gap-1">
              <Activity className="h-3.5 w-3.5 text-sky-600" />
              Ping
            </span>
            <span className="text-xl font-extrabold font-mono text-gray-900 mt-1 block">
              {pingMs !== null ? pingMs : '--'}
            </span>
            <span className="text-[10px] text-gray-500">ms</span>
          </div>

          <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 text-center">
            <span className="text-[11px] font-bold text-gray-500 flex items-center justify-center gap-1">
              <Wifi className="h-3.5 w-3.5 text-amber-600" />
              Jitter
            </span>
            <span className="text-xl font-extrabold font-mono text-gray-900 mt-1 block">
              {jitterMs !== null ? jitterMs : '--'}
            </span>
            <span className="text-[10px] text-gray-500">ms</span>
          </div>
        </div>

        {/* Speed Chart Samples */}
        {speedSamples.length > 0 && (
          <div className="w-full max-w-xl p-4 rounded-[6px] bg-slate-50 border border-gray-200 space-y-2">
            <span className="text-xs font-bold text-gray-700 block">Throughput Probe Samples (Mbps)</span>
            <div className="h-16 flex items-end gap-2">
              {speedSamples.map((val, i) => {
                const maxVal = Math.max(10, ...speedSamples);
                const pct = Math.max(12, Math.round((val / maxVal) * 100));
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[10px] font-mono text-gray-600">{val}</span>
                    <div
                      className={`w-full rounded-t ${i < 4 ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Result Quality Banner */}
        {rating && (
          <div className="w-full max-w-xl p-4 rounded-[6px] bg-emerald-50 border border-emerald-200 flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-emerald-900">{rating.label}</p>
              <p className="text-xs text-emerald-800 mt-0.5">{rating.detail}</p>
              {navConn?.effectiveType && (
                <p className="text-[11px] text-emerald-700 mt-1">
                  Browser Network Type: <strong>{navConn.effectiveType.toUpperCase()}</strong>
                </p>
              )}
            </div>
          </div>
        )}

        <div className="w-full pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Test Wi-Fi, 5G, JioFiber, Airtel Xstream, or gaming ping latency anytime:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/internet-speed-test"
            title="Internet Speed, Ping & Jitter Test Online"
            message="Check your real Wi-Fi / 5G download, upload, ping & jitter speed instantly:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
