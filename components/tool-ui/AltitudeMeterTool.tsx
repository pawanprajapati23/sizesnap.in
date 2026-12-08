'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Mountain, Play, Square, MapPin, Gauge, AlertCircle } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

const HILL_STATIONS = [
  { name: 'Mumbai / Chennai (Sea Level)', m: 14 },
  { name: 'New Delhi', m: 216 },
  { name: 'Bengaluru', m: 920 },
  { name: 'Manali, Himachal Pradesh', m: 2050 },
  { name: 'Ooty / Shimla', m: 2240 },
  { name: 'Leh, Ladakh', m: 3500 },
];

// International Standard Atmosphere (ISA) pressure estimate in hPa
function estimatePressureHpa(altitudeMeters: number): number {
  const pressure = 1013.25 * Math.pow(1 - 0.0000225577 * altitudeMeters, 5.25588);
  return Math.round(pressure);
}

export function AltitudeMeterTool() {
  const [tracking, setTracking] = useState(false);
  const [unit, setUnit] = useState<'m' | 'ft'>('m');
  const [altitudeM, setAltitudeM] = useState<number | null>(null);
  const [accuracyM, setAccuracyM] = useState<number | null>(null);
  const [minAltM, setMinAltM] = useState<number | null>(null);
  const [maxAltM, setMaxAltM] = useState<number | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const watchIdRef = useRef<number | null>(null);

  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setTracking(false);
  }, []);

  useEffect(() => {
    return () => {
      stopTracking();
    };
  }, [stopTracking]);

  const startTracking = () => {
    stopTracking();
    setErrorMsg(null);

    if (!navigator.geolocation) {
      setErrorMsg('GPS Geolocation is not supported in this browser.');
      return;
    }

    setTracking(true);
    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
        });

        if (typeof pos.coords.altitude === 'number' && !Number.isNaN(pos.coords.altitude)) {
          const alt = Math.round(pos.coords.altitude);
          setAltitudeM(alt);
          setAccuracyM(
            typeof pos.coords.altitudeAccuracy === 'number'
              ? Math.round(pos.coords.altitudeAccuracy)
              : null
          );
          setMinAltM((prev) => (prev === null ? alt : Math.min(prev, alt)));
          setMaxAltM((prev) => (prev === null ? alt : Math.max(prev, alt)));
          setErrorMsg(null);
        } else {
          setErrorMsg(
            'GPS coordinates received, but this device/browser did not report vertical altitude (common on desktop Wi-Fi). Try outdoors on a smartphone with GPS enabled.'
          );
        }
      },
      (err) => {
        setErrorMsg(
          err.code === 1
            ? 'Location permission was denied. Please allow GPS access to read live elevation.'
            : 'Unable to lock GPS signal. Step near a window or outdoors for best altitude accuracy.'
        );
        stopTracking();
      },
      {
        enableHighAccuracy: true,
        maximumAge: 2000,
        timeout: 15000,
      }
    );
  };

  const formatAlt = (m: number | null) => {
    if (m === null) return '--';
    return unit === 'm' ? `${m} m` : `${Math.round(m * 3.28084)} ft`;
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      <div className="p-4 bg-slate-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={tracking ? stopTracking : startTracking}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded text-xs font-bold cursor-pointer ${
            tracking
              ? 'bg-rose-600 hover:bg-rose-700 text-white'
              : 'bg-[#414FA8] hover:bg-[#35408D] text-white'
          }`}
        >
          {tracking ? (
            <>
              <Square className="h-3.5 w-3.5 fill-current" />
              Stop GPS Altimeter
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              Measure Live Altitude
            </>
          )}
        </button>

        <div className="inline-flex rounded bg-gray-200/70 p-0.5 text-xs font-bold">
          <button
            type="button"
            onClick={() => setUnit('m')}
            className={`px-3 py-1 rounded cursor-pointer ${
              unit === 'm' ? 'bg-white text-[#414FA8] shadow-xs' : 'text-gray-600'
            }`}
          >
            Meters (m)
          </button>
          <button
            type="button"
            onClick={() => setUnit('ft')}
            className={`px-3 py-1 rounded cursor-pointer ${
              unit === 'ft' ? 'bg-white text-[#414FA8] shadow-xs' : 'text-gray-600'
            }`}
          >
            Feet (ft)
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-8 flex flex-col items-center space-y-6">
        {/* Main Altimeter Hero */}
        <div className="w-full max-w-xl p-6 rounded-[8px] bg-gradient-to-br from-slate-900 to-sky-950 text-white text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
            <Mountain className="h-4 w-4" />
            Elevation Above Sea Level
          </span>
          <div className="text-5xl sm:text-6xl font-extrabold font-mono">
            {formatAlt(altitudeM)}
          </div>
          <p className="text-xs text-slate-300">
            {altitudeM !== null
              ? `≈ ${
                  unit === 'm'
                    ? `${Math.round(altitudeM * 3.28084)} feet`
                    : `${altitudeM} meters`
                }${accuracyM !== null ? ` • Accuracy ±${accuracyM} m` : ''}`
              : 'Tap "Measure Live Altitude" outdoors for real-time GPS elevation'}
          </p>
        </div>

        {errorMsg && (
          <div className="w-full max-w-xl p-3.5 rounded bg-amber-50 border border-amber-200 flex items-start gap-2 text-xs text-amber-900">
            <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Secondary Metrics */}
        <div className="w-full max-w-xl grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 rounded bg-gray-50 border border-gray-200">
            <span className="text-[10px] uppercase font-bold text-gray-500 block">Min Elevation</span>
            <span className="text-base font-extrabold font-mono text-gray-900">{formatAlt(minAltM)}</span>
          </div>
          <div className="p-3 rounded bg-gray-50 border border-gray-200">
            <span className="text-[10px] uppercase font-bold text-gray-500 block">Max Elevation</span>
            <span className="text-base font-extrabold font-mono text-gray-900">{formatAlt(maxAltM)}</span>
          </div>
          <div className="p-3 rounded bg-gray-50 border border-gray-200">
            <span className="text-[10px] uppercase font-bold text-gray-500 flex items-center justify-center gap-1">
              <Gauge className="h-3 w-3 text-[#414FA8]" />
              Est. Pressure
            </span>
            <span className="text-base font-extrabold font-mono text-gray-900">
              {altitudeM !== null ? `${estimatePressureHpa(altitudeM)} hPa` : '--'}
            </span>
          </div>
          <div className="p-3 rounded bg-gray-50 border border-gray-200">
            <span className="text-[10px] uppercase font-bold text-gray-500 flex items-center justify-center gap-1">
              <MapPin className="h-3 w-3 text-[#414FA8]" />
              GPS Lock
            </span>
            <span className="text-[11px] font-bold font-mono text-emerald-700 block mt-1">
              {coords ? `${coords.lat}, ${coords.lng}` : 'Waiting'}
            </span>
          </div>
        </div>

        {/* Indian City & Hill Station Elevation Reference */}
        <div className="w-full max-w-xl rounded-[6px] border border-gray-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-slate-50 border-b border-gray-200 text-xs font-bold text-gray-800">
            Elevation Comparison (Famous Indian Locations)
          </div>
          <div className="divide-y divide-gray-100 text-xs">
            {HILL_STATIONS.map((place) => (
              <div key={place.name} className="px-4 py-2 flex items-center justify-between">
                <span className="text-gray-700 font-medium">{place.name}</span>
                <span className="font-mono font-bold text-gray-900">
                  {place.m.toLocaleString()} m ({Math.round(place.m * 3.28084).toLocaleString()} ft)
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Great for trekking, Himachal/Ladakh road trips, and hiking elevation checks:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/altitude-meter"
            title="Live GPS Altitude & Elevation Meter Online"
            message="Check your live height above sea level (meters & feet) using phone GPS in browser:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
