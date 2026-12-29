'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Ruler,
  CreditCard,
  RotateCw,
  RotateCcw,
  CheckCircle2,
  Minus,
  Plus,
  Image as ImageIcon,
  ArrowRight,
} from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

const STORAGE_KEY = 'sizesnap_ruler_px_per_mm_v1';
const STANDARD_CSS_PX_PER_MM = 96 / 25.4; // ~3.7795
const CREDIT_CARD_WIDTH_MM = 85.6; // ISO/IEC 7810 ID-1 (Credit/Debit/PAN/Aadhaar PVC card)

interface ReferencePreset {
  id: string;
  label: string;
  widthMm: number;
  heightMm: number;
  desc: string;
  href?: string;
}

const REFERENCE_PRESETS: ReferencePreset[] = [
  {
    id: 'none',
    label: 'Hide Overlay',
    widthMm: 0,
    heightMm: 0,
    desc: '',
  },
  {
    id: 'passport-in',
    label: '3.5 × 4.5 cm (SSC/UPSC)',
    widthMm: 35,
    heightMm: 45,
    desc: 'Standard Indian Govt Exam & Passport size (35 × 45 mm)',
    href: '/tools/resize-image-3-5cm-4-5cm',
  },
  {
    id: 'passport-us',
    label: '5.1 × 5.1 cm (2×2" Visa)',
    widthMm: 51,
    heightMm: 51,
    desc: 'US Visa, OCI & Indian Passport 2×2 inch square photo',
    href: '/tools/passport-photo-maker',
  },
  {
    id: 'signature',
    label: '4.0 × 2.0 cm (Signature)',
    widthMm: 40,
    heightMm: 20,
    desc: 'Standard SSC / IBPS / RRB signature box size',
    href: '/tools/signature-resizer-10kb-to-20kb',
  },
  {
    id: 'card',
    label: '8.56 × 5.4 cm (PAN/Card)',
    widthMm: 85.6,
    heightMm: 53.98,
    desc: 'ISO ID-1 standard Debit, Credit, PAN & Aadhaar PVC Card',
  },
];

function getInitialPxPerMm(): number {
  if (typeof window === 'undefined') return STANDARD_CSS_PX_PER_MM;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = parseFloat(saved);
      if (!Number.isNaN(parsed) && parsed >= 2 && parsed <= 10) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read error
  }
  return STANDARD_CSS_PX_PER_MM;
}

export function OnlineRulerTool() {
  const [pxPerMm, setPxPerMm] = useState<number>(getInitialPxPerMm);
  const [showCalibrator, setShowCalibrator] = useState(false);
  const [calibratedBadge, setCalibratedBadge] = useState(false);
  const [vertical, setVertical] = useState(false);
  const [measuredMm, setMeasuredMm] = useState<number>(50);
  const [activeRef, setActiveRef] = useState<string>('none');
  const rulerTrackRef = useRef<HTMLDivElement | null>(null);

  const updateCalibration = (nextVal: number) => {
    const clamped = Math.min(8.5, Math.max(2.2, Number(nextVal.toFixed(4))));
    setPxPerMm(clamped);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(clamped));
    } catch {
      // Ignore storage write error
    }
  };

  const handleSaveCalibration = () => {
    updateCalibration(pxPerMm);
    setCalibratedBadge(true);
    setShowCalibrator(false);
    window.setTimeout(() => setCalibratedBadge(false), 3000);
  };

  const handleResetCalibration = () => {
    updateCalibration(STANDARD_CSS_PX_PER_MM);
  };

  const pxPerCm = pxPerMm * 10;
  const pxPerInch = pxPerMm * 25.4;
  const ppi = Math.round(pxPerInch);

  const totalCm = vertical ? 15 : 22;
  const totalMm = totalCm * 10;
  const totalInches = Math.floor(totalMm / 25.4);
  const rulerLengthPx = Math.round(totalMm * pxPerMm);

  const handlePointerMeasure = (clientX: number, clientY: number) => {
    const rect = rulerTrackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const offsetPx = vertical ? clientY - rect.top : clientX - rect.left;
    const mm = Math.max(0, Math.min(totalMm, offsetPx / pxPerMm));
    setMeasuredMm(Number(mm.toFixed(1)));
  };

  const measuredCm = (measuredMm / 10).toFixed(2);
  const measuredInches = (measuredMm / 25.4).toFixed(2);
  const selectedRefPreset = REFERENCE_PRESETS.find((r) => r.id === activeRef);

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      {/* Toolbar Header */}
      <div className="p-4 sm:p-5 bg-slate-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCalibrator((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold border transition-colors cursor-pointer ${
              showCalibrator
                ? 'bg-[#414FA8] text-white border-[#414FA8]'
                : 'bg-white text-gray-800 border-gray-300 hover:border-[#414FA8]'
            }`}
          >
            <CreditCard className="h-3.5 w-3.5" />
            {showCalibrator ? 'Close Calibration' : 'Calibrate with Card (Recommended)'}
          </button>

          <button
            type="button"
            onClick={() => setVertical((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 cursor-pointer"
          >
            <RotateCw className="h-3.5 w-3.5 text-[#414FA8]" />
            {vertical ? 'Switch to Horizontal' : 'Switch to Vertical'}
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded bg-white border border-gray-200 font-mono text-gray-700">
            Scale: <strong>{ppi} PPI</strong>
          </span>
          {calibratedBadge && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Saved!
            </span>
          )}
        </div>
      </div>

      {/* True-Size Card Calibrator Drawer */}
      {showCalibrator && (
        <div className="p-4 sm:p-6 bg-indigo-50/70 border-b border-indigo-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-indigo-950 flex items-center gap-1.5">
                <CreditCard className="h-4 w-4 text-[#414FA8]" />
                10-Second Physical Card Calibration (85.6 mm Standard)
              </h2>
              <p className="text-xs text-indigo-800 mt-0.5">
                Hold any standard <strong>ATM/Credit Card, PAN Card, or Aadhaar PVC Card</strong> flat against the blue outline below and adjust the slider until the width matches edge-to-edge.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetCalibration}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-indigo-200 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 self-start cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset Default (96 PPI)
            </button>
          </div>

          {/* Live Card Reference Outline */}
          <div className="overflow-x-auto pb-2">
            <div
              className="rounded-xl bg-gradient-to-br from-[#414FA8] to-indigo-700 text-white shadow-md border-2 border-white/60 flex flex-col justify-between p-4 select-none transition-all"
              style={{
                width: `${Math.round(CREDIT_CARD_WIDTH_MM * pxPerMm)}px`,
                height: `${Math.round(53.98 * pxPerMm)}px`,
                minWidth: '180px',
              }}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold opacity-90">
                <span>PLACE CARD HERE</span>
                <span className="font-mono">85.6 mm</span>
              </div>
              <div className="w-9 h-7 rounded bg-amber-300/90 border border-amber-200" />
              <div className="flex items-center justify-between text-[11px] font-mono opacity-90">
                <span>•••• •••• •••• 7810</span>
                <span>3.37 in</span>
              </div>
            </div>
          </div>

          {/* Calibration Slider & Fine Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center gap-2 flex-1">
              <button
                type="button"
                onClick={() => updateCalibration(pxPerMm - 0.05)}
                className="p-2 rounded bg-white border border-indigo-200 hover:bg-indigo-100 text-indigo-900 cursor-pointer"
                aria-label="Decrease scale"
              >
                <Minus className="h-4 w-4" />
              </button>
              <input
                type="range"
                min={2.5}
                max={7.5}
                step={0.01}
                value={pxPerMm}
                onChange={(e) => updateCalibration(Number(e.target.value))}
                className="flex-1 accent-[#414FA8] cursor-pointer"
                aria-label="Pixels per millimeter calibration"
              />
              <button
                type="button"
                onClick={() => updateCalibration(pxPerMm + 0.05)}
                className="p-2 rounded bg-white border border-indigo-200 hover:bg-indigo-100 text-indigo-900 cursor-pointer"
                aria-label="Increase scale"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleSaveCalibration}
              className="px-4 py-2 rounded bg-[#414FA8] hover:bg-[#35408D] text-white text-xs font-bold cursor-pointer"
            >
              Save Calibration ({ppi} PPI)
            </button>
          </div>
        </div>
      )}

      {/* Live Measurement Readout Bar */}
      <div className="p-4 sm:p-5 border-b border-gray-100 grid grid-cols-3 gap-3 bg-white">
        <div className="p-3 rounded-[6px] bg-indigo-50/70 border border-indigo-100 text-center">
          <span className="text-[11px] font-semibold text-indigo-700 uppercase block">Centimeters</span>
          <span className="text-lg sm:text-2xl font-extrabold font-mono text-gray-900">
            {measuredCm} <span className="text-xs font-semibold text-gray-500">cm</span>
          </span>
        </div>
        <div className="p-3 rounded-[6px] bg-sky-50/70 border border-sky-100 text-center">
          <span className="text-[11px] font-semibold text-sky-700 uppercase block">Millimeters</span>
          <span className="text-lg sm:text-2xl font-extrabold font-mono text-gray-900">
            {measuredMm.toFixed(1)} <span className="text-xs font-semibold text-gray-500">mm</span>
          </span>
        </div>
        <div className="p-3 rounded-[6px] bg-amber-50/70 border border-amber-100 text-center">
          <span className="text-[11px] font-semibold text-amber-700 uppercase block">Inches</span>
          <span className="text-lg sm:text-2xl font-extrabold font-mono text-gray-900">
            {measuredInches} <span className="text-xs font-semibold text-gray-500">in</span>
          </span>
        </div>
      </div>

      {/* Interactive Ruler Canvas */}
      <div className="p-4 sm:p-6 space-y-4">
        <p className="text-xs text-gray-500 flex items-center gap-1.5">
          <Ruler className="h-3.5 w-3.5 text-[#414FA8]" />
          Tap or drag anywhere on the ruler below to move the red measurement line.
        </p>

        <div className="overflow-x-auto pb-2">
          {!vertical ? (
            /* Horizontal Dual-Scale Ruler */
            <div
              ref={rulerTrackRef}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                handlePointerMeasure(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (e.buttons === 1) {
                  handlePointerMeasure(e.clientX, e.clientY);
                }
              }}
              className="relative bg-amber-50 border-2 border-amber-300 rounded-[6px] select-none touch-none cursor-crosshair shadow-inner"
              style={{ width: `${rulerLengthPx}px`, height: '148px' }}
            >
              {/* Active Measured Shaded Region */}
              <div
                className="absolute top-0 bottom-0 left-0 bg-[#414FA8]/12 border-r-2 border-rose-600 pointer-events-none"
                style={{ width: `${measuredMm * pxPerMm}px` }}
              >
                <span className="absolute -right-7 top-1/2 -translate-y-1/2 bg-rose-600 text-white text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shadow-xs whitespace-nowrap">
                  {measuredCm}cm
                </span>
              </div>

              {/* TOP SCALE: Centimeters & Millimeters */}
              <div className="absolute top-0 left-0 right-0 h-16 pointer-events-none">
                {Array.from({ length: totalMm + 1 }).map((_, mm) => {
                  const isCm = mm % 10 === 0;
                  const isHalfCm = mm % 5 === 0 && !isCm;
                  const tickH = isCm ? 28 : isHalfCm ? 18 : 10;
                  return (
                    <div
                      key={`mm-${mm}`}
                      className="absolute top-0 bg-gray-800"
                      style={{
                        left: `${mm * pxPerMm}px`,
                        width: isCm ? '1.5px' : '1px',
                        height: `${tickH}px`,
                      }}
                    >
                      {isCm && (
                        <span className="absolute top-7 -left-2 text-[11px] font-bold font-mono text-gray-900">
                          {mm / 10}
                        </span>
                      )}
                    </div>
                  );
                })}
                <span className="absolute top-12 left-2 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                  cm / mm
                </span>
              </div>

              {/* BOTTOM SCALE: Inches (1/16ths) */}
              <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none">
                {Array.from({ length: totalInches * 16 + 1 }).map((_, sixteenth) => {
                  const isInch = sixteenth % 16 === 0;
                  const isHalf = sixteenth % 8 === 0 && !isInch;
                  const isQuarter = sixteenth % 4 === 0 && !isInch && !isHalf;
                  const tickH = isInch ? 28 : isHalf ? 20 : isQuarter ? 14 : 8;
                  const leftPx = (sixteenth / 16) * pxPerInch;
                  if (leftPx > rulerLengthPx) return null;
                  return (
                    <div
                      key={`in-${sixteenth}`}
                      className="absolute bottom-0 bg-gray-800"
                      style={{
                        left: `${leftPx}px`,
                        width: isInch ? '1.5px' : '1px',
                        height: `${tickH}px`,
                      }}
                    >
                      {isInch && (
                        <span className="absolute bottom-7 -left-1.5 text-[11px] font-bold font-mono text-gray-900">
                          {sixteenth / 16}
                        </span>
                      )}
                    </div>
                  );
                })}
                <span className="absolute bottom-12 left-2 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                  inches (1/16&quot;)
                </span>
              </div>
            </div>
          ) : (
            /* Vertical Dual-Scale Ruler */
            <div className="flex justify-center">
              <div
                ref={rulerTrackRef}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  handlePointerMeasure(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (e.buttons === 1) {
                    handlePointerMeasure(e.clientX, e.clientY);
                  }
                }}
                className="relative bg-amber-50 border-2 border-amber-300 rounded-[6px] select-none touch-none cursor-crosshair shadow-inner"
                style={{ width: '156px', height: `${rulerLengthPx}px` }}
              >
                <div
                  className="absolute left-0 right-0 top-0 bg-[#414FA8]/12 border-b-2 border-rose-600 pointer-events-none"
                  style={{ height: `${measuredMm * pxPerMm}px` }}
                >
                  <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-rose-600 text-white text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shadow-xs whitespace-nowrap">
                    {measuredCm} cm
                  </span>
                </div>

                {/* LEFT SCALE: cm/mm */}
                {Array.from({ length: totalMm + 1 }).map((_, mm) => {
                  const isCm = mm % 10 === 0;
                  const isHalfCm = mm % 5 === 0 && !isCm;
                  const tickW = isCm ? 28 : isHalfCm ? 18 : 10;
                  return (
                    <div
                      key={`vmm-${mm}`}
                      className="absolute left-0 bg-gray-800 pointer-events-none"
                      style={{
                        top: `${mm * pxPerMm}px`,
                        height: isCm ? '1.5px' : '1px',
                        width: `${tickW}px`,
                      }}
                    >
                      {isCm && (
                        <span className="absolute left-8 -top-2 text-[11px] font-bold font-mono text-gray-900">
                          {mm / 10}
                        </span>
                      )}
                    </div>
                  );
                })}

                {/* RIGHT SCALE: inches */}
                {Array.from({ length: totalInches * 16 + 1 }).map((_, sixteenth) => {
                  const isInch = sixteenth % 16 === 0;
                  const isHalf = sixteenth % 8 === 0 && !isInch;
                  const isQuarter = sixteenth % 4 === 0 && !isInch && !isHalf;
                  const tickW = isInch ? 28 : isHalf ? 20 : isQuarter ? 14 : 8;
                  const topPx = (sixteenth / 16) * pxPerInch;
                  if (topPx > rulerLengthPx) return null;
                  return (
                    <div
                      key={`vin-${sixteenth}`}
                      className="absolute right-0 bg-gray-800 pointer-events-none"
                      style={{
                        top: `${topPx}px`,
                        height: isInch ? '1.5px' : '1px',
                        width: `${tickW}px`,
                      }}
                    >
                      {isInch && (
                        <span className="absolute right-8 -top-2 text-[11px] font-bold font-mono text-gray-900">
                          {sixteenth / 16}&quot;
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Fine Measurement Slider for Mobile Precision */}
        <div className="p-3.5 bg-gray-50 rounded-[6px] border border-gray-200 flex flex-col sm:flex-row sm:items-center gap-3">
          <label htmlFor="measure-slider" className="text-xs font-bold text-gray-700 whitespace-nowrap">
            Fine Marker Position:
          </label>
          <input
            id="measure-slider"
            type="range"
            min={0}
            max={totalMm}
            step={0.5}
            value={measuredMm}
            onChange={(e) => setMeasuredMm(Number(e.target.value))}
            className="flex-1 accent-rose-600 cursor-pointer"
          />
          <span className="text-xs font-mono text-gray-700 whitespace-nowrap">
            {Math.round(pxPerCm)} px = 1 cm
          </span>
        </div>

        {/* True-Scale Exam Photo & Card Size Reference Overlay */}
        <div className="p-4 rounded-[6px] bg-slate-50 border border-gray-200 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
              <ImageIcon className="h-3.5 w-3.5 text-[#414FA8]" />
              True-Scale Passport Photo &amp; Document Size Check
            </h3>
            <span className="text-[11px] text-gray-500">Hold a physical photo over the box to verify size</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {REFERENCE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setActiveRef(preset.id)}
                className={`px-2.5 py-1.5 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                  activeRef === preset.id
                    ? 'bg-[#414FA8] text-white border-[#414FA8]'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {selectedRefPreset && selectedRefPreset.widthMm > 0 && (
            <div className="pt-2 space-y-3">
              <div className="overflow-x-auto">
                <div
                  className="border-2 border-dashed border-[#414FA8] bg-[#EEF1FB]/60 rounded flex flex-col items-center justify-center text-center p-2"
                  style={{
                    width: `${Math.round(selectedRefPreset.widthMm * pxPerMm)}px`,
                    height: `${Math.round(selectedRefPreset.heightMm * pxPerMm)}px`,
                  }}
                >
                  <span className="text-[11px] font-bold text-[#414FA8]">
                    {(selectedRefPreset.widthMm / 10).toFixed(1)} × {(selectedRefPreset.heightMm / 10).toFixed(1)} cm
                  </span>
                  <span className="text-[10px] font-mono text-gray-600">
                    {selectedRefPreset.widthMm}×{selectedRefPreset.heightMm} mm
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
                <span>{selectedRefPreset.desc}</span>
                {selectedRefPreset.href && (
                  <Link
                    prefetch={false}
                    href={selectedRefPreset.href}
                    className="inline-flex items-center gap-1 font-bold text-[#414FA8] hover:underline"
                  >
                    Resize Photo to This Exact Size
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Share Strip */}
        <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Bookmark or share this calibrated online cm &amp; inch ruler:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/online-ruler"
            title="Online Digital Ruler (Actual Size cm & inch)"
            message="Need a quick ruler on your phone or laptop? Use this free actual-size online cm & inch ruler:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
