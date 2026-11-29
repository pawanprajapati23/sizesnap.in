'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Gauge,
  Play,
  Square,
  RotateCcw,
  Train,
  Car,
  Bike,
  Footprints,
  Navigation,
  MapPin,
  Clock,
  Activity,
  ShieldCheck,
  AlertTriangle,
  FlipHorizontal2,
  Bell,
  BellOff,
  Compass,
  Mountain,
  Sun,
} from 'lucide-react';

type SpeedUnit = 'kmh' | 'mph' | 'ms' | 'knots';
type TravelMode = 'train' | 'car' | 'bike' | 'run';

interface ModeConfig {
  id: TravelMode;
  label: string;
  maxKmh: number;
  defaultLimitKmh: number;
  hint: string;
}

const MODE_CONFIGS: Record<TravelMode, ModeConfig> = {
  train: {
    id: 'train',
    label: 'Train (Railways)',
    maxKmh: 200,
    defaultLimitKmh: 160,
    hint: 'Sit near a train window for strongest GPS satellite signal.',
  },
  car: {
    id: 'car',
    label: 'Car / Highway',
    maxKmh: 180,
    defaultLimitKmh: 100,
    hint: 'Enable HUD Mirror mode to reflect speed onto your windshield at night.',
  },
  bike: {
    id: 'bike',
    label: 'Bike / Cycle',
    maxKmh: 120,
    defaultLimitKmh: 60,
    hint: 'Tracks live speed, max speed, distance, and elevation on rides.',
  },
  run: {
    id: 'run',
    label: 'Running / Walk',
    maxKmh: 30,
    defaultLimitKmh: 20,
    hint: 'Shows real-time running pace (min/km), distance covered, and moving average.',
  },
};

const UNIT_LABELS: Record<SpeedUnit, string> = {
  kmh: 'km/h',
  mph: 'mph',
  ms: 'm/s',
  knots: 'knots',
};

function convertSpeedFromMs(ms: number, unit: SpeedUnit): number {
  switch (unit) {
    case 'kmh':
      return ms * 3.6;
    case 'mph':
      return ms * 2.236936;
    case 'knots':
      return ms * 1.943844;
    case 'ms':
    default:
      return ms;
  }
}

function convertKmhToUnit(kmh: number, unit: SpeedUnit): number {
  return convertSpeedFromMs(kmh / 3.6, unit);
}

function haversineMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function headingToCompass(heading: number | null): string {
  if (heading === null || Number.isNaN(heading)) return '--';
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(heading / 45) % 8];
}

function formatDuration(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatPace(speedMs: number): string {
  if (speedMs < 0.4) return '--:--';
  const minsPerKm = 1000 / (speedMs * 60);
  if (minsPerKm > 60) return '--:--';
  const mins = Math.floor(minsPerKm);
  const secs = Math.round((minsPerKm - mins) * 60);
  return `${mins}:${String(secs === 60 ? 59 : secs).padStart(2, '0')}`;
}

export function SpeedometerTool() {
  const [tracking, setTracking] = useState(false);
  const [mode, setMode] = useState<TravelMode>('train');
  const [unit, setUnit] = useState<SpeedUnit>('kmh');
  const [hudMirror, setHudMirror] = useState(false);
  const [alertEnabled, setAlertEnabled] = useState(false);
  const [speedLimitKmh, setSpeedLimitKmh] = useState(120);
  const [wakeLockActive, setWakeLockActive] = useState(false);

  // Live telemetry (stored in SI units: m/s & meters)
  const [currentSpeedMs, setCurrentSpeedMs] = useState(0);
  const [maxSpeedMs, setMaxSpeedMs] = useState(0);
  const [distanceMeters, setDistanceMeters] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [accuracyMeters, setAccuracyMeters] = useState<number | null>(null);
  const [altitudeMeters, setAltitudeMeters] = useState<number | null>(null);
  const [headingDeg, setHeadingDeg] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [signalStatus, setSignalStatus] = useState<'idle' | 'searching' | 'locked' | 'weak'>('idle');

  const watchIdRef = useRef<number | null>(null);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const lastFixRef = useRef<{ lat: number; lng: number; time: number } | null>(null);
  const lastAlertTimeRef = useRef<number>(0);
  const movingSamplesRef = useRef<{ sum: number; count: number }>({ sum: 0, count: 0 });
  const [avgSpeedMs, setAvgSpeedMs] = useState(0);

  const modeConfig = MODE_CONFIGS[mode];

  // Beep sound via Web Audio API when exceeding speed limit
  const playSpeedBeep = useCallback(() => {
    const now = Date.now();
    if (now - lastAlertTimeRef.current < 2500) return;
    lastAlertTimeRef.current = now;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch {
      // Audio playback blocked or unavailable
    }
  }, []);

  const releaseWakeLock = useCallback(async () => {
    try {
      if (wakeLockRef.current) {
        await wakeLockRef.current.release();
        wakeLockRef.current = null;
      }
    } catch {
      // Ignore release errors
    } finally {
      setWakeLockActive(false);
    }
  }, []);

  const requestWakeLock = useCallback(async () => {
    try {
      if ('wakeLock' in navigator) {
        wakeLockRef.current = await navigator.wakeLock.request('screen');
        setWakeLockActive(true);
        wakeLockRef.current.addEventListener('release', () => {
          setWakeLockActive(false);
        });
      }
    } catch {
      setWakeLockActive(false);
    }
  }, []);

  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setTracking(false);
    setCurrentSpeedMs(0);
    setSignalStatus('idle');
    releaseWakeLock();
  }, [releaseWakeLock]);

  const startTracking = useCallback(() => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      setErrorMsg('Your browser or device does not support GPS Geolocation.');
      return;
    }

    setErrorMsg(null);
    setSignalStatus('searching');
    setTracking(true);
    requestWakeLock();

    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, accuracy, speed, altitude, heading } = pos.coords;
        const timestamp = pos.timestamp || Date.now();

        setAccuracyMeters(Math.round(accuracy));
        if (altitude !== null && !Number.isNaN(altitude)) {
          setAltitudeMeters(Math.round(altitude));
        }
        if (heading !== null && !Number.isNaN(heading)) {
          setHeadingDeg(Math.round(heading));
        }

        // Flag weak signal (>65m uncertainty, common deep inside train coach or indoors)
        if (accuracy > 65) {
          setSignalStatus('weak');
        } else {
          setSignalStatus('locked');
        }

        let computedSpeedMs = typeof speed === 'number' && !Number.isNaN(speed) && speed >= 0 ? speed : 0;

        if (lastFixRef.current) {
          const dist = haversineMeters(
            lastFixRef.current.lat,
            lastFixRef.current.lng,
            latitude,
            longitude
          );
          const dtSeconds = (timestamp - lastFixRef.current.time) / 1000;

          // Filter out static GPS drift when accuracy is poor or movement is smaller than noise floor
          const noiseThreshold = Math.max(3, accuracy * 0.35);
          if (dtSeconds > 0.3 && dist > noiseThreshold && accuracy <= 80) {
            setDistanceMeters((prev) => prev + dist);

            // Fallback Haversine speed if browser returns null/0 while device actually moved
            if (speed === null || Number.isNaN(speed)) {
              const haversineSpeed = dist / dtSeconds;
              if (haversineSpeed < 120) {
                computedSpeedMs = haversineSpeed;
              }
            }
            lastFixRef.current = { lat: latitude, lng: longitude, time: timestamp };
          } else if (dtSeconds > 5 && accuracy <= 80) {
            lastFixRef.current = { lat: latitude, lng: longitude, time: timestamp };
          }
        } else {
          lastFixRef.current = { lat: latitude, lng: longitude, time: timestamp };
        }

        // Clamp noise below 0.35 m/s (~1.2 km/h) to 0 for clean stationary readout
        const cleanSpeedMs = computedSpeedMs < 0.35 ? 0 : computedSpeedMs;
        setCurrentSpeedMs(cleanSpeedMs);

        if (cleanSpeedMs > 0) {
          setMaxSpeedMs((prev) => (cleanSpeedMs > prev ? cleanSpeedMs : prev));
          movingSamplesRef.current.sum += cleanSpeedMs;
          movingSamplesRef.current.count += 1;
          setAvgSpeedMs(movingSamplesRef.current.sum / movingSamplesRef.current.count);
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setErrorMsg('Location permission denied. Please allow Location access in your browser settings and tap Start again.');
          stopTracking();
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          setSignalStatus('weak');
          setErrorMsg('GPS signal unavailable right now. Move closer to a window or open sky.');
        } else if (err.code === err.TIMEOUT) {
          setSignalStatus('weak');
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 10000,
      }
    );
  }, [requestWakeLock, stopTracking]);

  const resetTrip = () => {
    lastFixRef.current = null;
    movingSamplesRef.current = { sum: 0, count: 0 };
    setCurrentSpeedMs(0);
    setMaxSpeedMs(0);
    setAvgSpeedMs(0);
    setDistanceMeters(0);
    setElapsedSeconds(0);
    setErrorMsg(null);
  };

  // Elapsed timer while tracking
  useEffect(() => {
    if (!tracking) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [tracking]);

  // Speed limit alert trigger
  useEffect(() => {
    if (tracking && alertEnabled && currentSpeedMs * 3.6 >= speedLimitKmh) {
      playSpeedBeep();
    }
  }, [tracking, alertEnabled, currentSpeedMs, speedLimitKmh, playSpeedBeep]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      releaseWakeLock();
    };
  }, [releaseWakeLock]);

  const handleModeChange = (newMode: TravelMode) => {
    setMode(newMode);
    setSpeedLimitKmh(MODE_CONFIGS[newMode].defaultLimitKmh);
  };

  // Gauge calculation (240 degree arc: from -210 deg to +30 deg)
  const displaySpeed = convertSpeedFromMs(currentSpeedMs, unit);
  const maxDialUnit = convertKmhToUnit(modeConfig.maxKmh, unit);
  const ratio = Math.min(1, Math.max(0, displaySpeed / maxDialUnit));

  // SVG gauge geometry (semi-circle 240 deg sweep)
  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const arcFraction = 240 / 360;
  const arcLength = circumference * arcFraction;
  const dashOffset = arcLength * (1 - ratio);

  const isOverLimit = alertEnabled && currentSpeedMs * 3.6 >= speedLimitKmh;

  const gaugeColor = isOverLimit
    ? '#EF4444'
    : ratio > 0.75
    ? '#F59E0B'
    : ratio > 0.45
    ? '#414FA8'
    : '#10B981';

  const unitLabel = UNIT_LABELS[unit];
  const formattedDistance =
    distanceMeters >= 1000
      ? `${(distanceMeters / 1000).toFixed(2)} km`
      : `${Math.round(distanceMeters)} m`;

  return (
    <div className="space-y-5">
      {/* Travel Mode Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(Object.keys(MODE_CONFIGS) as TravelMode[]).map((mKey) => {
          const cfg = MODE_CONFIGS[mKey];
          const active = mode === mKey;
          const Icon =
            mKey === 'train'
              ? Train
              : mKey === 'car'
              ? Car
              : mKey === 'bike'
              ? Bike
              : Footprints;
          return (
            <button
              key={mKey}
              type="button"
              onClick={() => handleModeChange(mKey)}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-[4px] border text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-[#414FA8] text-white border-[#414FA8] shadow-xs'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-[#414FA8] hover:bg-[#F2F4FC]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{cfg.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Digital + Analog Gauge Console */}
      <div
        className={`relative rounded-xl border p-5 sm:p-8 transition-all ${
          hudMirror
            ? 'bg-[#0B0F19] border-gray-800 text-white'
            : 'bg-gradient-to-b from-slate-50 to-white border-gray-200 text-gray-900'
        }`}
      >
        {/* Top Bar: Signal Pill & Unit Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                signalStatus === 'locked'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : signalStatus === 'searching'
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : signalStatus === 'weak'
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : hudMirror
                  ? 'bg-gray-800 text-gray-300 border-gray-700'
                  : 'bg-gray-100 text-gray-600 border-gray-200'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  signalStatus === 'locked'
                    ? 'bg-emerald-500 animate-pulse'
                    : signalStatus === 'searching'
                    ? 'bg-amber-500 animate-ping'
                    : signalStatus === 'weak'
                    ? 'bg-rose-500'
                    : 'bg-gray-400'
                }`}
              />
              {signalStatus === 'locked' && `GPS Locked (±${accuracyMeters ?? 0}m)`}
              {signalStatus === 'searching' && 'Searching GPS Satellites...'}
              {signalStatus === 'weak' && `Weak GPS (±${accuracyMeters ?? '--'}m) · Move near window`}
              {signalStatus === 'idle' && 'GPS Standby · Ready'}
            </span>

            {wakeLockActive && (
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium bg-indigo-50 text-[#414FA8] border border-indigo-200">
                <Sun className="w-3 h-3" /> Screen Awake
              </span>
            )}
          </div>

          {/* Unit Toggle */}
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-[4px] border border-gray-200">
            {(['kmh', 'mph', 'ms', 'knots'] as SpeedUnit[]).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`px-2.5 py-1 rounded-[3px] text-[11px] font-bold transition-colors cursor-pointer ${
                  unit === u
                    ? 'bg-[#414FA8] text-white shadow-2xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {UNIT_LABELS[u]}
              </button>
            ))}
          </div>
        </div>

        {/* SVG Analog Gauge + Center Readout */}
        <div
          className={`flex flex-col items-center justify-center py-2 transition-transform ${
            hudMirror ? 'scale-x-[-1]' : ''
          }`}
        >
          <div className="relative w-64 h-56 sm:w-72 sm:h-60 flex items-center justify-center">
            <svg viewBox="0 0 260 230" className="w-full h-full overflow-visible">
              {/* Background Track Arc */}
              <circle
                cx="130"
                cy="130"
                r={radius}
                fill="none"
                stroke={hudMirror ? '#1E293B' : '#E5E7EB'}
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={`${arcLength} ${circumference}`}
                transform="rotate(150 130 130)"
              />
              {/* Active Speed Arc */}
              <circle
                cx="130"
                cy="130"
                r={radius}
                fill="none"
                stroke={gaugeColor}
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={`${arcLength} ${circumference}`}
                strokeDashoffset={dashOffset}
                transform="rotate(150 130 130)"
                style={{ transition: 'stroke-dashoffset 350ms ease-out, stroke 250ms ease' }}
              />
            </svg>

            {/* Center Digital Numbers */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
              <span
                className={`text-6xl sm:text-7xl font-black tabular-nums tracking-tight leading-none ${
                  isOverLimit
                    ? 'text-red-500 animate-pulse'
                    : hudMirror
                    ? 'text-emerald-400'
                    : 'text-gray-900'
                }`}
              >
                {displaySpeed >= 10 ? Math.round(displaySpeed) : displaySpeed.toFixed(1)}
              </span>
              <span
                className={`text-sm font-bold uppercase tracking-widest mt-1 ${
                  hudMirror ? 'text-gray-400' : 'text-[#414FA8]'
                }`}
              >
                {unitLabel}
              </span>
              <span className={`text-[11px] mt-1.5 ${hudMirror ? 'text-gray-400' : 'text-gray-500'}`}>
                Dial Max: {Math.round(maxDialUnit)} {unitLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Mode Tip */}
        <p className={`text-center text-xs mb-5 ${hudMirror ? 'text-gray-400' : 'text-gray-500'}`}>
          {modeConfig.hint}
        </p>

        {/* Error Alert if GPS Permission Denied */}
        {errorMsg && (
          <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Primary Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {!tracking ? (
            <button
              type="button"
              onClick={startTracking}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-[#414FA8] hover:bg-[#34408A] text-white text-sm font-bold shadow-sm transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start GPS Speedometer</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopTracking}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold shadow-sm transition-all cursor-pointer"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>Stop Tracking</span>
            </button>
          )}

          <button
            type="button"
            onClick={resetTrip}
            className={`inline-flex items-center gap-1.5 px-4 py-3 rounded-[4px] border text-xs font-semibold transition-colors cursor-pointer ${
              hudMirror
                ? 'border-gray-700 bg-gray-800 text-gray-200 hover:bg-gray-700'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Trip</span>
          </button>

          <button
            type="button"
            onClick={() => setHudMirror((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-4 py-3 rounded-[4px] border text-xs font-semibold transition-colors cursor-pointer ${
              hudMirror
                ? 'border-indigo-500 bg-indigo-600 text-white'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
            }`}
            title="Mirror display horizontally for car windshield night HUD"
          >
            <FlipHorizontal2 className="w-3.5 h-3.5" />
            <span>{hudMirror ? 'HUD On' : 'HUD Mirror'}</span>
          </button>

          <button
            type="button"
            onClick={() => setAlertEnabled((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-4 py-3 rounded-[4px] border text-xs font-semibold transition-colors cursor-pointer ${
              alertEnabled
                ? 'border-amber-400 bg-amber-50 text-amber-800'
                : hudMirror
                ? 'border-gray-700 bg-gray-800 text-gray-200 hover:bg-gray-700'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            {alertEnabled ? <Bell className="w-3.5 h-3.5 text-amber-600" /> : <BellOff className="w-3.5 h-3.5" />}
            <span>{alertEnabled ? `Alert: ${speedLimitKmh} km/h` : 'Speed Alert'}</span>
          </button>
        </div>

        {/* Speed Alert Slider when enabled */}
        {alertEnabled && (
          <div className="mt-4 max-w-sm mx-auto flex items-center gap-3 text-xs">
            <span className={hudMirror ? 'text-gray-300' : 'text-gray-600'}>Limit:</span>
            <input
              type="range"
              min={10}
              max={200}
              step={5}
              value={speedLimitKmh}
              onChange={(e) => setSpeedLimitKmh(Number(e.target.value))}
              className="flex-1 accent-[#414FA8]"
            />
            <span className="font-bold tabular-nums w-16 text-right">{speedLimitKmh} km/h</span>
          </div>
        )}
      </div>

      {/* Live Trip Telemetry Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-white p-3.5 rounded-[4px] border border-gray-200">
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500 font-medium mb-1">
            <Gauge className="w-3.5 h-3.5 text-[#414FA8]" />
            <span>Top Speed</span>
          </div>
          <p className="text-lg font-bold text-gray-900 tabular-nums">
            {convertSpeedFromMs(maxSpeedMs, unit).toFixed(1)}{' '}
            <span className="text-xs font-medium text-gray-500">{unitLabel}</span>
          </p>
        </div>

        <div className="bg-white p-3.5 rounded-[4px] border border-gray-200">
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500 font-medium mb-1">
            <Activity className="w-3.5 h-3.5 text-emerald-600" />
            <span>Avg Speed</span>
          </div>
          <p className="text-lg font-bold text-gray-900 tabular-nums">
            {convertSpeedFromMs(avgSpeedMs, unit).toFixed(1)}{' '}
            <span className="text-xs font-medium text-gray-500">{unitLabel}</span>
          </p>
        </div>

        <div className="bg-white p-3.5 rounded-[4px] border border-gray-200">
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500 font-medium mb-1">
            <MapPin className="w-3.5 h-3.5 text-rose-500" />
            <span>Distance</span>
          </div>
          <p className="text-lg font-bold text-gray-900 tabular-nums">{formattedDistance}</p>
        </div>

        <div className="bg-white p-3.5 rounded-[4px] border border-gray-200">
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500 font-medium mb-1">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>Trip Time</span>
          </div>
          <p className="text-lg font-bold text-gray-900 tabular-nums">{formatDuration(elapsedSeconds)}</p>
        </div>

        <div className="bg-white p-3.5 rounded-[4px] border border-gray-200">
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500 font-medium mb-1">
            {mode === 'run' ? (
              <Footprints className="w-3.5 h-3.5 text-indigo-600" />
            ) : (
              <Compass className="w-3.5 h-3.5 text-indigo-600" />
            )}
            <span>{mode === 'run' ? 'Pace' : 'Direction'}</span>
          </div>
          <p className="text-lg font-bold text-gray-900 tabular-nums">
            {mode === 'run'
              ? `${formatPace(currentSpeedMs)} /km`
              : `${headingToCompass(headingDeg)}${headingDeg !== null ? ` (${headingDeg}°)` : ''}`}
          </p>
        </div>

        <div className="bg-white p-3.5 rounded-[4px] border border-gray-200">
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500 font-medium mb-1">
            <Mountain className="w-3.5 h-3.5 text-teal-600" />
            <span>Altitude</span>
          </div>
          <p className="text-lg font-bold text-gray-900 tabular-nums">
            {altitudeMeters !== null ? `${altitudeMeters} m` : '--'}
          </p>
        </div>
      </div>

      {/* Privacy Notice Strip */}
      <div className="flex items-center justify-between flex-wrap gap-2 px-4 py-2.5 rounded-[4px] bg-[#EEF1FB] border border-[#9AA3C8]/40 text-xs text-gray-700">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#414FA8]">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          100% Browser-Side GPS Processing — Your coordinates and location history never leave your device.
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-gray-500">
          <Navigation className="w-3 h-3" /> Works offline once loaded
        </span>
      </div>
    </div>
  );
}
