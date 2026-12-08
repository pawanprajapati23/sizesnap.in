'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Sun,
  Maximize2,
  Minimize2,
  Sparkles,
  Flashlight,
  Circle,
  Eye,
  EyeOff,
  Lock,
} from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

type LightMode = 'ring' | 'flashlight' | 'softbox';

interface TempPreset {
  id: string;
  label: string;
  kelvin: string;
  hex: string;
}

const TEMP_PRESETS: TempPreset[] = [
  { id: 'warm', label: 'Warm Sunset', kelvin: '2700K', hex: '#FFBE7B' },
  { id: 'cozy', label: 'Soft Golden', kelvin: '3500K', hex: '#FFE0B5' },
  { id: 'natural', label: 'Natural Glow', kelvin: '4500K', hex: '#FFF4E0' },
  { id: 'daylight', label: 'Daylight White', kelvin: '5600K', hex: '#FFFFFF' },
  { id: 'cool', label: 'Cool Studio', kelvin: '6800K', hex: '#DCEBFF' },
  { id: 'rose', label: 'Beauty Pink', kelvin: 'Tint', hex: '#FFD6E7' },
];

interface WakeLockSentinelLike {
  release: () => Promise<void>;
}

export function ScreenRingLightTool() {
  const [lightMode, setLightMode] = useState<LightMode>('ring');
  const [color, setColor] = useState<string>('#FFF4E0');
  const [brightness, setBrightness] = useState<number>(100);
  const [ringThickness, setRingThickness] = useState<number>(48);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [hudVisible, setHudVisible] = useState<boolean>(true);
  const [wakeLockActive, setWakeLockActive] = useState<boolean>(false);

  const wakeLockRef = useRef<WakeLockSentinelLike | null>(null);

  const releaseWakeLock = useCallback(async () => {
    if (wakeLockRef.current) {
      try {
        await wakeLockRef.current.release();
      } catch {
        // Already released
      }
      wakeLockRef.current = null;
      setWakeLockActive(false);
    }
  }, []);

  const requestWakeLock = useCallback(async () => {
    try {
      const nav = navigator as Navigator & {
        wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
      };
      if (nav.wakeLock) {
        wakeLockRef.current = await nav.wakeLock.request('screen');
        setWakeLockActive(true);
      }
    } catch {
      // Wake Lock not available or blocked by iframe policy
    }
  }, []);

  const exitFullscreenLight = useCallback(() => {
    setIsFullscreen(false);
    setHudVisible(true);
    releaseWakeLock();
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }, [releaseWakeLock]);

  const enterFullscreenLight = async () => {
    setIsFullscreen(true);
    setHudVisible(true);
    await requestWakeLock();
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Full-viewport fixed overlay still works cleanly inside iframes/iOS Safari
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        exitFullscreenLight();
      }
    };
    const onFsChange = () => {
      if (!document.fullscreenElement && isFullscreen) {
        // Keep overlay user-controllable, only release lock if user explicitly closes
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [isFullscreen, exitFullscreenLight]);

  useEffect(() => {
    return () => {
      releaseWakeLock();
    };
  }, [releaseWakeLock]);

  const opacity = Math.max(0.15, brightness / 100);

  const renderLightSurface = (fullscreen: boolean) => {
    if (lightMode === 'flashlight') {
      return (
        <div
          className="w-full h-full transition-colors duration-150"
          style={{ backgroundColor: color, opacity }}
        />
      );
    }

    if (lightMode === 'softbox') {
      return (
        <div
          className="w-full h-full transition-all duration-150"
          style={{
            background: `radial-gradient(circle at center, ${color} 0%, ${color} 55%, #0F172A 100%)`,
            opacity,
          }}
        />
      );
    }

    // Ring Light mode
    const ringSize = fullscreen ? 'min(82vw, 82vh)' : '220px';
    const borderPx = fullscreen
      ? Math.round(ringThickness * 1.45)
      : Math.max(14, Math.round(ringThickness * 0.65));

    return (
      <div className="w-full h-full bg-slate-950 flex items-center justify-center p-4">
        <div
          className="rounded-full transition-all duration-150 flex items-center justify-center"
          style={{
            width: ringSize,
            height: ringSize,
            borderStyle: 'solid',
            borderColor: color,
            borderWidth: `${borderPx}px`,
            opacity,
            boxShadow: `0 0 ${fullscreen ? 70 : 32}px ${color}`,
          }}
        >
          {!fullscreen && (
            <span className="text-[11px] font-semibold text-slate-400 select-none text-center px-3">
              Center Mirror Zone
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
        {/* Top Mode Bar */}
        <div className="p-4 bg-slate-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-[6px] bg-gray-200/70 p-1">
            <button
              type="button"
              onClick={() => setLightMode('ring')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                lightMode === 'ring'
                  ? 'bg-white text-[#414FA8] shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Circle className="h-3.5 w-3.5" />
              Ring Light
            </button>
            <button
              type="button"
              onClick={() => setLightMode('flashlight')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                lightMode === 'flashlight'
                  ? 'bg-white text-[#414FA8] shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Flashlight className="h-3.5 w-3.5" />
              Full Flashlight
            </button>
            <button
              type="button"
              onClick={() => setLightMode('softbox')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                lightMode === 'softbox'
                  ? 'bg-white text-[#414FA8] shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Softbox Glow
            </button>
          </div>

          <button
            type="button"
            onClick={enterFullscreenLight}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[6px] bg-[#414FA8] hover:bg-[#35408D] text-white text-xs font-bold shadow-xs cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Launch Fullscreen Light
          </button>
        </div>

        {/* Live Preview Box */}
        <div className="p-5 sm:p-6 space-y-5">
          <div
            onClick={enterFullscreenLight}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') enterFullscreenLight();
            }}
            className="w-full h-64 sm:h-72 rounded-[8px] overflow-hidden border border-gray-300 relative cursor-pointer group"
            title="Click to open Fullscreen Ring Light"
          >
            {renderLightSurface(false)}
            <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded bg-black/65 text-white text-xs font-semibold flex items-center gap-1.5 backdrop-blur-xs group-hover:bg-black/80 transition-colors">
              <Maximize2 className="h-3.5 w-3.5" />
              Tap for Fullscreen
            </div>
          </div>

          {/* Color Temperature Presets */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                <Sun className="h-3.5 w-3.5 text-amber-500" />
                Color Temperature &amp; Tint
              </span>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600 cursor-pointer">
                <span>Custom RGB:</span>
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="h-6 w-8 rounded border border-gray-300 cursor-pointer"
                  aria-label="Choose custom light color"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {TEMP_PRESETS.map((preset) => {
                const active = color.toLowerCase() === preset.hex.toLowerCase();
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setColor(preset.hex)}
                    className={`p-2.5 rounded-[6px] border text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#414FA8] ring-2 ring-[#414FA8]/30 bg-[#EEF1FB]/40'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div
                      className="w-full h-6 rounded border border-gray-200 mb-1.5"
                      style={{ backgroundColor: preset.hex }}
                    />
                    <span className="text-[11px] font-bold text-gray-900 block leading-tight">
                      {preset.label}
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">{preset.kelvin}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Brightness & Ring Thickness Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="light-brightness" className="font-bold text-gray-800">
                  Light Intensity
                </label>
                <span className="font-mono font-bold text-[#414FA8]">{brightness}%</span>
              </div>
              <input
                id="light-brightness"
                type="range"
                min={20}
                max={100}
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-full accent-[#414FA8] cursor-pointer"
              />
              <p className="text-[11px] text-gray-500">
                For maximum glow, turn up your phone or laptop screen brightness too.
              </p>
            </div>

            {lightMode === 'ring' ? (
              <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="ring-thickness" className="font-bold text-gray-800">
                    Ring Band Thickness
                  </label>
                  <span className="font-mono font-bold text-[#414FA8]">{ringThickness}px</span>
                </div>
                <input
                  id="ring-thickness"
                  type="range"
                  min={18}
                  max={90}
                  value={ringThickness}
                  onChange={(e) => setRingThickness(Number(e.target.value))}
                  className="w-full accent-[#414FA8] cursor-pointer"
                />
                <p className="text-[11px] text-gray-500">
                  Wider band gives softer face lighting during Zoom &amp; Google Meet calls.
                </p>
              </div>
            ) : (
              <div className="p-3.5 rounded-[6px] bg-indigo-50/70 border border-indigo-200 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-950">
                  <Lock className="h-3.5 w-3.5 text-[#414FA8]" />
                  Auto Screen Wake Lock
                </div>
                <p className="text-[11px] text-indigo-800 leading-relaxed">
                  Fullscreen mode automatically requests your device to stay awake so your light never dims during calls, makeup, or power cuts.
                </p>
              </div>
            )}
          </div>

          {/* Share Strip */}
          <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-gray-500">
              Need better lighting for Zoom calls or selfies? Share this tool:
            </span>
            <WhatsAppShareButton
              url="https://www.sizesnap.in/tools/screen-ring-light"
              title="Online Screen Ring Light & Flashlight"
              message="Turn your laptop or phone screen into a studio selfie ring light or flashlight for Zoom calls:"
              showCopyLink
            />
          </div>
        </div>
      </div>

      {/* Fullscreen Light Overlay */}
      {isFullscreen && (
        <div
          className="fixed inset-0 z-[100] bg-black"
          onClick={() => setHudVisible((prev) => !prev)}
        >
          {renderLightSurface(true)}

          {/* Floating Control Pill */}
          {hudVisible ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-lg bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white rounded-xl p-4 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold">Ring Light Controls</span>
                  {wakeLockActive && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Screen Awake
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setHudVisible(false)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold cursor-pointer"
                  >
                    <EyeOff className="h-3 w-3" />
                    Hide UI
                  </button>
                  <button
                    type="button"
                    onClick={exitFullscreenLight}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-700 text-[11px] font-bold cursor-pointer"
                  >
                    <Minimize2 className="h-3 w-3" />
                    Exit
                  </button>
                </div>
              </div>

              {/* Quick Swatches */}
              <div className="flex items-center gap-2 flex-wrap">
                {TEMP_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setColor(p.hex)}
                    className={`h-7 w-7 rounded-full border-2 cursor-pointer ${
                      color.toLowerCase() === p.hex.toLowerCase()
                        ? 'border-sky-400 scale-110'
                        : 'border-white/40'
                    }`}
                    style={{ backgroundColor: p.hex }}
                    title={`${p.label} (${p.kelvin})`}
                  />
                ))}
                <div className="flex items-center gap-2 ml-auto">
                  <span className="text-[11px] text-slate-300">Brightness</span>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-24 accent-sky-400 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setHudVisible(true);
              }}
              className="fixed bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/50 text-white/80 hover:text-white text-[11px] font-semibold flex items-center gap-1 backdrop-blur-xs cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              Show Controls
            </button>
          )}
        </div>
      )}
    </>
  );
}
