'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Compass, MapPin, Sliders, RotateCcw, Navigation } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

interface ExtendedOrientationEvent extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface IOSOrientationPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

const DIRECTIONS = [
  { label: 'N', full: 'North', vastu: 'Uttar (Wealth / Kuber)' },
  { label: 'NE', full: 'North-East', vastu: 'Ishan Kon (Puja / Purity)' },
  { label: 'E', full: 'East', vastu: 'Purva (Sunrise / Health)' },
  { label: 'SE', full: 'South-East', vastu: 'Agneya Kon (Kitchen / Fire)' },
  { label: 'S', full: 'South', vastu: 'Dakshin (Stability)' },
  { label: 'SW', full: 'South-West', vastu: 'Nairitya Kon (Master Bedroom)' },
  { label: 'W', full: 'West', vastu: 'Paschim (Sunset / Gains)' },
  { label: 'NW', full: 'North-West', vastu: 'Vayavya Kon (Air / Guest)' },
];

function getDirectionInfo(deg: number) {
  const normalized = ((deg % 360) + 360) % 360;
  const idx = Math.round(normalized / 45) % 8;
  return DIRECTIONS[idx];
}

export function DigitalCompassTool() {
  const [sensorActive, setSensorActive] = useState(false);
  const [sensorDetected, setSensorDetected] = useState(false);
  const [rawHeading, setRawHeading] = useState(0);
  const [declination, setDeclination] = useState(0);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleOrientation = useCallback((event: DeviceOrientationEvent) => {
    const ext = event as ExtendedOrientationEvent;
    let heading: number | null = null;
    if (typeof ext.webkitCompassHeading === 'number' && !Number.isNaN(ext.webkitCompassHeading)) {
      heading = ext.webkitCompassHeading;
    } else if (typeof event.alpha === 'number' && !Number.isNaN(event.alpha)) {
      heading = (360 - event.alpha) % 360;
    }
    if (heading !== null) {
      setSensorDetected(true);
      setRawHeading(Math.round(((heading % 360) + 360) % 360));
    }
  }, []);

  useEffect(() => {
    if (!sensorActive) return;
    window.addEventListener('deviceorientationabsolute', handleOrientation as EventListener);
    window.addEventListener('deviceorientation', handleOrientation);
    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation as EventListener);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [sensorActive, handleOrientation]);

  const startCompass = async () => {
    setStatusMsg(null);
    const DOE = window.DeviceOrientationEvent as unknown as IOSOrientationPermission | undefined;
    if (DOE && typeof DOE.requestPermission === 'function') {
      try {
        const res = await DOE.requestPermission();
        if (res !== 'granted') {
          setStatusMsg('Compass permission was denied. Please enable Motion & Orientation in Safari Settings.');
          return;
        }
      } catch {
        setStatusMsg('Unable to request compass sensor permission on this browser.');
        return;
      }
    }
    setSensorActive(true);
  };

  const fetchGpsLocation = () => {
    if (!navigator.geolocation) {
      setStatusMsg('GPS Geolocation is not supported in this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
        });
      },
      () => {
        setStatusMsg('Location permission denied. Compass still works without GPS.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const adjustedHeading = Math.round((((rawHeading + declination) % 360) + 360) % 360);
  const dir = getDirectionInfo(adjustedHeading);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      <div className="p-4 bg-slate-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={startCompass}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold cursor-pointer transition-colors ${
              sensorActive
                ? 'bg-emerald-600 text-white'
                : 'bg-[#414FA8] hover:bg-[#35408D] text-white'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            {sensorActive ? (sensorDetected ? 'Live Magnetometer Active' : 'Move Phone in Figure-8...') : 'Start Live Compass'}
          </button>

          <button
            type="button"
            onClick={fetchGpsLocation}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-white border border-gray-300 hover:bg-gray-50 text-xs font-semibold text-gray-800 cursor-pointer"
          >
            <MapPin className="h-3.5 w-3.5 text-[#414FA8]" />
            Show GPS Coordinates
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setDeclination(0);
            if (!sensorDetected) setRawHeading(0);
          }}
          className="inline-flex items-center gap-1 px-3 py-2 rounded bg-white border border-gray-300 hover:bg-gray-50 text-xs font-semibold text-gray-700 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Offset
        </button>
      </div>

      <div className="p-5 sm:p-8 flex flex-col items-center space-y-6">
        {statusMsg && (
          <div className="w-full max-w-lg p-3 rounded bg-amber-50 border border-amber-200 text-xs text-amber-900">
            {statusMsg}
          </div>
        )}

        {/* Heading Readout */}
        <div className="text-center space-y-1">
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-4xl sm:text-5xl font-extrabold font-mono text-gray-900">
              {adjustedHeading}°
            </span>
            <span className="text-2xl font-extrabold text-rose-600">{dir.label}</span>
          </div>
          <p className="text-sm font-bold text-gray-800">{dir.full}</p>
          <p className="text-xs font-medium text-[#414FA8] bg-[#EEF1FB] inline-block px-3 py-1 rounded-full">
            Vastu Direction: {dir.vastu}
          </p>
        </div>

        {/* Fixed Top Lubber Triangle + Rotating Compass Dial */}
        <div className="relative flex flex-col items-center">
          <Navigation className="h-5 w-5 text-rose-600 fill-rose-600 mb-1" />

          <div className="relative h-64 w-64 sm:h-72 sm:w-72 rounded-full bg-slate-950 border-4 border-slate-700 shadow-xl flex items-center justify-center">
            <svg
              viewBox="0 0 240 240"
              className="w-full h-full transition-transform duration-100 ease-out"
              style={{ transform: `rotate(${-adjustedHeading}deg)` }}
            >
              {/* Outer degree ring */}
              <circle cx="120" cy="120" r="108" fill="none" stroke="#334155" strokeWidth="1.5" />
              {Array.from({ length: 72 }).map((_, i) => {
                const angle = i * 5;
                const major = angle % 30 === 0;
                const rad = (angle * Math.PI) / 180;
                const r1 = major ? 94 : 101;
                const r2 = 108;
                return (
                  <line
                    key={angle}
                    x1={120 + r1 * Math.sin(rad)}
                    y1={120 - r1 * Math.cos(rad)}
                    x2={120 + r2 * Math.sin(rad)}
                    y2={120 - r2 * Math.cos(rad)}
                    stroke={angle === 0 ? '#F43F5E' : major ? '#E2E8F0' : '#64748B'}
                    strokeWidth={major ? 2 : 1}
                  />
                );
              })}

              {/* Cardinal Letters */}
              <text x="120" y="42" textAnchor="middle" fill="#F43F5E" fontSize="20" fontWeight="800">
                N
              </text>
              <text x="198" y="126" textAnchor="middle" fill="#F8FAFC" fontSize="18" fontWeight="700">
                E
              </text>
              <text x="120" y="210" textAnchor="middle" fill="#F8FAFC" fontSize="18" fontWeight="700">
                S
              </text>
              <text x="42" y="126" textAnchor="middle" fill="#F8FAFC" fontSize="18" fontWeight="700">
                W
              </text>

              {/* Intercardinals */}
              <text x="172" y="68" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700">
                NE
              </text>
              <text x="172" y="180" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700">
                SE
              </text>
              <text x="68" y="180" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700">
                SW
              </text>
              <text x="68" y="68" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700">
                NW
              </text>

              {/* Compass Needle */}
              <polygon points="120,56 128,120 112,120" fill="#F43F5E" />
              <polygon points="120,184 128,120 112,120" fill="#E2E8F0" />
              <circle cx="120" cy="120" r="7" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2.5" />
            </svg>
          </div>
        </div>

        {/* Optional Coordinates + Declination Offset */}
        <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-gray-800">
              <span className="flex items-center gap-1">
                <Sliders className="h-3.5 w-3.5 text-[#414FA8]" />
                True North Offset
              </span>
              <span className="font-mono text-[#414FA8]">
                {declination > 0 ? `+${declination}°` : `${declination}°`}
              </span>
            </div>
            <input
              type="range"
              min={-25}
              max={25}
              value={declination}
              onChange={(e) => setDeclination(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 space-y-1">
            <span className="text-xs font-bold text-gray-800 block">GPS Coordinates</span>
            {coords ? (
              <p className="text-xs font-mono text-emerald-700 font-bold">
                {coords.lat}° N, {coords.lng}° E
              </p>
            ) : (
              <p className="text-[11px] text-gray-500">
                Tap &ldquo;Show GPS Coordinates&rdquo; above for exact latitude &amp; longitude.
              </p>
            )}
          </div>
        </div>

        {!sensorDetected && (
          <div className="w-full max-w-md p-3.5 rounded-[6px] bg-indigo-50/70 border border-indigo-200 space-y-2">
            <span className="text-xs font-bold text-indigo-950 block">
              Desktop Preview Slider (Rotate Dial to Check Vastu Directions)
            </span>
            <input
              type="range"
              min={0}
              max={359}
              value={rawHeading}
              onChange={(e) => setRawHeading(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
          </div>
        )}

        <div className="w-full pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">Check North/East, travel heading, or home Vastu directions:</span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/digital-compass"
            title="Online Digital Compass & Vastu Direction Finder"
            message="Check North, East, South, West & Vastu directions directly on your phone browser:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
