'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Compass,
  RotateCcw,
  Lock,
  Unlock,
  CheckCircle2,
  Smartphone,
  Sliders,
} from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

interface IOSDeviceOrientationEvent {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

export function BubbleLevelTool() {
  const [sensorActive, setSensorActive] = useState(false);
  const [sensorDetected, setSensorDetected] = useState(false);
  const [rawBeta, setRawBeta] = useState(0); // front-back tilt (-180 to 180)
  const [rawGamma, setRawGamma] = useState(0); // left-right tilt (-90 to 90)
  const [zeroBeta, setZeroBeta] = useState(0);
  const [zeroGamma, setZeroGamma] = useState(0);
  const [locked, setLocked] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const lockedRef = useRef(false);
  useEffect(() => {
    lockedRef.current = locked;
  }, [locked]);

  const handleOrientation = useCallback((event: DeviceOrientationEvent) => {
    if (lockedRef.current) return;
    if (event.beta === null && event.gamma === null) return;
    setSensorDetected(true);
    setRawBeta(Number((event.beta ?? 0).toFixed(1)));
    setRawGamma(Number((event.gamma ?? 0).toFixed(1)));
  }, []);

  useEffect(() => {
    if (!sensorActive) return;
    window.addEventListener('deviceorientation', handleOrientation);
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [sensorActive, handleOrientation]);

  const startSensor = async () => {
    setStatusMsg(null);
    const DOE = window.DeviceOrientationEvent as unknown as IOSDeviceOrientationEvent | undefined;
    if (DOE && typeof DOE.requestPermission === 'function') {
      try {
        const res = await DOE.requestPermission();
        if (res !== 'granted') {
          setStatusMsg('Motion sensor permission was denied. Enable Motion & Orientation access in Safari settings.');
          return;
        }
      } catch {
        setStatusMsg('Unable to request motion sensor permission on this browser.');
        return;
      }
    }
    setSensorActive(true);
  };

  const beta = Number((rawBeta - zeroBeta).toFixed(1));
  const gamma = Number((rawGamma - zeroGamma).toFixed(1));
  const clampedX = Math.max(-45, Math.min(45, gamma));
  const clampedY = Math.max(-45, Math.min(45, beta));
  const isLevel = Math.abs(beta) <= 1.0 && Math.abs(gamma) <= 1.0;

  // Map -45..45 degrees to -82..82 px inside 200px bullseye circle
  const bubbleX = (clampedX / 45) * 76;
  const bubbleY = (clampedY / 45) * 76;

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      {/* Top Action Bar */}
      <div className="p-4 bg-slate-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={startSensor}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold cursor-pointer transition-colors ${
              sensorActive
                ? 'bg-emerald-600 text-white'
                : 'bg-[#414FA8] hover:bg-[#35408D] text-white'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            {sensorActive ? (sensorDetected ? 'Live Gyro Active' : 'Listening for Sensor...') : 'Enable Phone Tilt Sensor'}
          </button>

          <button
            type="button"
            onClick={() => {
              setZeroBeta(rawBeta);
              setZeroGamma(rawGamma);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-white border border-gray-300 hover:bg-gray-50 text-xs font-semibold text-gray-800 cursor-pointer"
          >
            <Compass className="h-3.5 w-3.5 text-[#414FA8]" />
            Set Zero (Calibrate)
          </button>

          <button
            type="button"
            onClick={() => {
              setZeroBeta(0);
              setZeroGamma(0);
              setRawBeta(0);
              setRawGamma(0);
            }}
            className="inline-flex items-center gap-1 px-3 py-2 rounded bg-white border border-gray-300 hover:bg-gray-50 text-xs font-semibold text-gray-700 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <button
          type="button"
          onClick={() => setLocked((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-bold border cursor-pointer ${
            locked
              ? 'bg-amber-100 border-amber-300 text-amber-900'
              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          {locked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
          {locked ? 'Angle Locked' : 'Hold Angle'}
        </button>
      </div>

      {/* Main Spirit Level Display */}
      <div className="p-5 sm:p-8 flex flex-col items-center space-y-6">
        {statusMsg && (
          <div className="w-full max-w-lg p-3 rounded bg-amber-50 border border-amber-200 text-xs text-amber-900">
            {statusMsg}
          </div>
        )}

        {/* Status Pill */}
        <div
          className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${
            isLevel
              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
              : 'bg-slate-100 text-slate-700 border-slate-200'
          }`}
        >
          <CheckCircle2 className={`h-4 w-4 ${isLevel ? 'text-emerald-600' : 'text-slate-400'}`} />
          {isLevel ? 'PERFECTLY LEVEL (0.0°)' : 'Adjust Surface Until Bubble Centers'}
        </div>

        {/* Horizontal Spirit Vial (X Axis) */}
        <div className="w-full max-w-md space-y-1">
          <div className="flex justify-between text-[11px] font-bold text-gray-600">
            <span>Horizontal Tilt (X)</span>
            <span className="font-mono text-gray-900">{gamma.toFixed(1)}°</span>
          </div>
          <div className="relative h-10 rounded-full bg-gradient-to-b from-lime-200 via-lime-300 to-lime-200 border-2 border-slate-700 overflow-hidden shadow-inner">
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-12 border-x-2 border-slate-800/70 pointer-events-none" />
            <div
              className="absolute top-1/2 -translate-y-1/2 h-7 w-11 rounded-full bg-gradient-to-b from-white via-emerald-100 to-emerald-300 border border-emerald-700/40 shadow-md transition-transform duration-75"
              style={{
                left: 'calc(50% - 22px)',
                transform: `translateX(${(clampedX / 45) * 140}px)`,
              }}
            />
          </div>
        </div>

        {/* 2D Circular Bullseye Spirit Level */}
        <div className="relative h-56 w-56 sm:h-64 sm:w-64 rounded-full bg-gradient-to-br from-lime-200 via-emerald-200 to-lime-300 border-4 border-slate-800 shadow-inner flex items-center justify-center">
          {/* Concentric Target Rings */}
          <div className="absolute h-40 w-40 rounded-full border border-slate-700/35 pointer-events-none" />
          <div className="absolute h-24 w-24 rounded-full border border-slate-700/45 pointer-events-none" />
          <div className="absolute h-12 w-12 rounded-full border-2 border-slate-900/70 pointer-events-none" />
          {/* Crosshairs */}
          <div className="absolute inset-x-0 top-1/2 h-px bg-slate-700/35 pointer-events-none" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-slate-700/35 pointer-events-none" />

          {/* Floating Air Bubble */}
          <div
            className={`h-11 w-11 rounded-full shadow-lg border transition-transform duration-75 ${
              isLevel
                ? 'bg-gradient-to-br from-white via-emerald-200 to-emerald-400 border-emerald-700'
                : 'bg-gradient-to-br from-white via-lime-100 to-emerald-300 border-slate-600/50'
            }`}
            style={{
              transform: `translate(${bubbleX}px, ${bubbleY}px)`,
            }}
          />
        </div>

        {/* Readout Cards */}
        <div className="w-full max-w-md grid grid-cols-2 gap-3">
          <div className="p-3 rounded-[6px] bg-gray-50 border border-gray-200 text-center">
            <span className="text-[11px] font-semibold text-gray-500 uppercase block">
              Left / Right (X)
            </span>
            <span className="text-xl font-extrabold font-mono text-gray-900">{gamma.toFixed(1)}°</span>
          </div>
          <div className="p-3 rounded-[6px] bg-gray-50 border border-gray-200 text-center">
            <span className="text-[11px] font-semibold text-gray-500 uppercase block">
              Front / Back (Y)
            </span>
            <span className="text-xl font-extrabold font-mono text-gray-900">{beta.toFixed(1)}°</span>
          </div>
        </div>

        {/* Desktop / Preview Simulation Sliders (when no hardware gyro detected yet) */}
        {!sensorDetected && (
          <div className="w-full max-w-md p-4 rounded-[6px] bg-indigo-50/70 border border-indigo-200 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-950">
              <Sliders className="h-3.5 w-3.5 text-[#414FA8]" />
              On a Laptop/Desktop? Test Tilt Simulation or Open on Mobile
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold text-indigo-900">Simulate X: {rawGamma}°</span>
                <input
                  type="range"
                  min={-45}
                  max={45}
                  step={0.5}
                  value={rawGamma}
                  onChange={(e) => setRawGamma(Number(e.target.value))}
                  className="w-full accent-[#414FA8] cursor-pointer"
                />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold text-indigo-900">Simulate Y: {rawBeta}°</span>
                <input
                  type="range"
                  min={-45}
                  max={45}
                  step={0.5}
                  value={rawBeta}
                  onChange={(e) => setRawBeta(Number(e.target.value))}
                  className="w-full accent-[#414FA8] cursor-pointer"
                />
              </label>
            </div>
          </div>
        )}

        <div className="w-full pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">Hang frames, align furniture, or level cameras effortlessly:</span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/bubble-level"
            title="Online Bubble / Spirit Level (Surface Leveler)"
            message="Need a spirit level on your phone? Check table, wall frame, or shelf balance right in your browser:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
