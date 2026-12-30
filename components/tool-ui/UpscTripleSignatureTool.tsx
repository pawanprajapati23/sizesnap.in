'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Upload,
  Download,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Sliders,
  PenTool,
  Layers,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { formatBytes } from '@/lib/format-utils';
import { padJpegBlob } from '@/lib/image-padding';
import { trackProcessingSuccess, trackDownload } from '@/lib/firebase';

type InputMode = 'repeat-one' | 'three-slots' | 'draw';
type DimensionPreset = 'upsc-450' | 'upsc-400' | 'upsc-500' | 'custom';

interface PresetOption {
  id: DimensionPreset;
  label: string;
  width: number;
  height: number;
  hint: string;
}

const PRESETS: Record<DimensionPreset, PresetOption> = {
  'upsc-450': {
    id: 'upsc-450',
    label: '450 × 450 px (Recommended)',
    width: 450,
    height: 450,
    hint: 'Safely inside UPSC 350–500 px limit',
  },
  'upsc-400': {
    id: 'upsc-400',
    label: '400 × 400 px',
    width: 400,
    height: 400,
    hint: 'Compact square UPSC OTR frame',
  },
  'upsc-500': {
    id: 'upsc-500',
    label: '500 × 500 px (Max Sharpness)',
    width: 500,
    height: 500,
    hint: 'Upper UPSC pixel bound for crisp strokes',
  },
  custom: {
    id: 'custom',
    label: 'Custom Size',
    width: 450,
    height: 450,
    hint: 'Between 350 and 1000 px',
  },
};

interface OutputState {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  size: number;
  withinLimit: boolean;
}

function clampDim(val: number, fallback: number): number {
  if (!Number.isFinite(val)) return fallback;
  return Math.max(200, Math.min(1200, Math.round(val)));
}

export function UpscTripleSignatureTool() {
  const [mode, setMode] = useState<InputMode>('repeat-one');
  const [preset, setPreset] = useState<DimensionPreset>('upsc-450');
  const [customW, setCustomW] = useState<number>(450);
  const [customH, setCustomH] = useState<number>(450);
  const [targetKb, setTargetKb] = useState<number>(55);
  const [rowGap, setRowGap] = useState<number>(18);
  const [outerPad, setOuterPad] = useState<number>(24);
  const [cleanPaper, setCleanPaper] = useState<boolean>(true);
  const [showDividers, setShowDividers] = useState<boolean>(false);

  const [singleSrc, setSingleSrc] = useState<string | null>(null);
  const [slotSrcs, setSlotSrcs] = useState<[string | null, string | null, string | null]>([
    null,
    null,
    null,
  ]);
  const [drawDataUrl, setDrawDataUrl] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  const [processing, setProcessing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [output, setOutput] = useState<OutputState | null>(null);

  const drawCanvasRef = useRef<HTMLCanvasElement>(null);
  const outputUrlRef = useRef<string | null>(null);
  const lastActivityIdRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (outputUrlRef.current) {
        URL.revokeObjectURL(outputUrlRef.current);
        outputUrlRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, [mode]);

  const readImageFile = (file: File, onLoad: (dataUrl: string) => void) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a valid image file (JPG, JPEG, PNG, or WebP).');
      return;
    }
    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        onLoad(ev.target.result);
      }
    };
    reader.onerror = () => {
      setErrorMsg('Could not read the selected image. Please try another file.');
    };
    reader.readAsDataURL(file);
  };

  const getPointerPos = (
    canvas: HTMLCanvasElement,
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ('touches' in e && e.touches[0]) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    const me = e as React.MouseEvent<HTMLCanvasElement>;
    return {
      x: (me.clientX - rect.left) * scaleX,
      y: (me.clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pos = getPointerPos(canvas, e);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    setIsDrawing(true);
  };

  const moveDraw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (!isDrawing) return;
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pos = getPointerPos(canvas, e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const endDraw = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = drawCanvasRef.current;
    if (canvas) {
      setDrawDataUrl(canvas.toDataURL('image/png'));
    }
  };

  const clearPad = () => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setDrawDataUrl(null);
    if (outputUrlRef.current) {
      URL.revokeObjectURL(outputUrlRef.current);
      outputUrlRef.current = null;
    }
    setOutput(null);
  };

  const loadImageEl = (src: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new window.Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Image failed to decode'));
      img.src = src;
    });

  const generateTripleSignature = useCallback(async () => {
    const sources: string[] = [];
    if (mode === 'repeat-one') {
      if (!singleSrc) return;
      sources.push(singleSrc, singleSrc, singleSrc);
    } else if (mode === 'draw') {
      if (!drawDataUrl) return;
      sources.push(drawDataUrl, drawDataUrl, drawDataUrl);
    } else {
      const fallback = slotSrcs.find(Boolean);
      if (!fallback) return;
      sources.push(
        slotSrcs[0] || fallback,
        slotSrcs[1] || fallback,
        slotSrcs[2] || fallback
      );
    }

    setProcessing(true);
    setErrorMsg(null);

    try {
      const images = await Promise.all(sources.map(loadImageEl));
      const targetW =
        preset === 'custom' ? clampDim(customW, 450) : PRESETS[preset].width;
      const targetH =
        preset === 'custom' ? clampDim(customH, 450) : PRESETS[preset].height;

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) throw new Error('Canvas context unavailable');

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetW, targetH);

      const pad = Math.max(8, Math.min(60, outerPad));
      const gap = Math.max(4, Math.min(48, rowGap));
      const innerW = targetW - pad * 2;
      const innerH = targetH - pad * 2 - gap * 2;
      const rowH = Math.max(40, Math.floor(innerH / 3));

      // Draw each of the 3 vertically stacked signature rows
      images.forEach((img, idx) => {
        const boxY = pad + idx * (rowH + gap);
        const scale = Math.min(innerW / img.width, rowH / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const drawX = pad + (innerW - drawW) / 2;
        const drawY = boxY + (rowH - drawH) / 2;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, drawX, drawY, drawW, drawH);

        if (showDividers && idx < 2) {
          const lineY = boxY + rowH + Math.floor(gap / 2);
          ctx.save();
          ctx.strokeStyle = '#E5E7EB';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(pad, lineY);
          ctx.lineTo(targetW - pad, lineY);
          ctx.stroke();
          ctx.restore();
        }
      });

      // Clean paper background shadows and darken pen strokes
      if (cleanPaper) {
        const imgData = ctx.getImageData(0, 0, targetW, targetH);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          if (lum > 176) {
            d[i] = 255;
            d[i + 1] = 255;
            d[i + 2] = 255;
          } else {
            d[i] = Math.max(0, Math.round(d[i] * 0.72));
            d[i + 1] = Math.max(0, Math.round(d[i + 1] * 0.72));
            d[i + 2] = Math.max(0, Math.round(d[i + 2] * 0.72));
          }
        }
        ctx.putImageData(imgData, 0, 0);
      }

      // Compress to target KB strictly within UPSC 20KB - 100KB
      const targetBytes = Math.max(20, Math.min(100, targetKb)) * 1024;
      let minQ = 0.15;
      let maxQ = 0.98;
      let bestBlob: Blob | null = null;

      for (let step = 0; step < 7; step++) {
        const q = (minQ + maxQ) / 2;
        const b = await new Promise<Blob | null>((res) =>
          canvas.toBlob((blob) => res(blob), 'image/jpeg', q)
        );
        if (!b) break;
        bestBlob = b;
        if (b.size > targetBytes) {
          maxQ = q;
        } else {
          minQ = q;
        }
      }

      if (!bestBlob) throw new Error('JPEG encoding failed');

      if (bestBlob.size < targetBytes && bestBlob.size < 20 * 1024) {
        bestBlob = await padJpegBlob(bestBlob, Math.max(targetBytes, 24 * 1024));
      } else if (bestBlob.size < targetBytes) {
        bestBlob = await padJpegBlob(bestBlob, targetBytes);
      }

      const url = URL.createObjectURL(bestBlob);
      if (outputUrlRef.current) {
        URL.revokeObjectURL(outputUrlRef.current);
      }
      outputUrlRef.current = url;

      const withinLimit =
        bestBlob.size >= 20 * 1024 && bestBlob.size <= 100 * 1024;

      setOutput({
        blob: bestBlob,
        url,
        width: targetW,
        height: targetH,
        size: bestBlob.size,
        withinLimit,
      });

      trackProcessingSuccess({
        tool: 'upsc-triple-signature-maker',
        toolName: 'UPSC Triple Signature Maker',
        fileType: 'image',
        inputKb: 0,
        outputKb: Math.round(bestBlob.size / 1024),
        targetKb,
      })
        .then((id) => {
          if (id) lastActivityIdRef.current = id;
        })
        .catch(() => {});
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to generate triple signature.'
      );
    } finally {
      setProcessing(false);
    }
  }, [
    mode,
    singleSrc,
    drawDataUrl,
    slotSrcs,
    preset,
    customW,
    customH,
    outerPad,
    rowGap,
    showDividers,
    cleanPaper,
    targetKb,
  ]);

  useEffect(() => {
    const hasInput =
      (mode === 'repeat-one' && Boolean(singleSrc)) ||
      (mode === 'draw' && Boolean(drawDataUrl)) ||
      (mode === 'three-slots' && slotSrcs.some(Boolean));
    if (hasInput) {
      const timer = window.setTimeout(() => {
        void generateTripleSignature();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [
    mode,
    singleSrc,
    drawDataUrl,
    slotSrcs,
    generateTripleSignature,
  ]);

  const handleDownload = () => {
    if (!output) return;
    const link = document.createElement('a');
    link.href = output.url;
    link.download = `upsc_triple_signature_${output.width}x${output.height}.jpg`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    trackDownload(
      'upsc-triple-signature-maker',
      lastActivityIdRef.current || undefined
    ).catch(() => {});
  };

  const resetAll = () => {
    setSingleSrc(null);
    setSlotSrcs([null, null, null]);
    clearPad();
    setErrorMsg(null);
  };

  return (
    <div className="space-y-6">
      {/* Input Mode Segmented Switch */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1 bg-gray-100 rounded-[4px] border border-gray-200">
        <button
          type="button"
          onClick={() => {
            setMode('repeat-one');
            setErrorMsg(null);
          }}
          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-[3px] text-xs font-semibold transition-colors whitespace-nowrap ${
            mode === 'repeat-one'
              ? 'bg-white text-[#414FA8] shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>1 Sign → Stack 3× Auto</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMode('three-slots');
            setErrorMsg(null);
          }}
          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-[3px] text-xs font-semibold transition-colors whitespace-nowrap ${
            mode === 'three-slots'
              ? 'bg-white text-[#414FA8] shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Layers className="w-4 h-4 shrink-0" />
          <span>Upload 3 Separate Signs</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMode('draw');
            setErrorMsg(null);
          }}
          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-[3px] text-xs font-semibold transition-colors whitespace-nowrap ${
            mode === 'draw'
              ? 'bg-white text-[#414FA8] shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <PenTool className="w-4 h-4 shrink-0" />
          <span>Draw Signature Live</span>
        </button>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3 rounded-[4px] bg-red-50 border border-red-200 text-xs text-red-800"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Input + Controls */}
        <div className="lg:col-span-7 space-y-5">
          {mode === 'repeat-one' && (
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#9AA3C8] hover:border-[#414FA8] bg-[#F8F9FE] rounded-[4px] p-6 text-center cursor-pointer transition-colors">
              <Upload className="w-8 h-8 text-[#414FA8] mb-2" />
              <span className="text-sm font-semibold text-gray-900">
                {singleSrc ? 'Change Signature Photo' : 'Upload Single Signature Photo'}
              </span>
              <span className="text-xs text-gray-500 mt-1">
                SizeSnap automatically places your signature 3 times vertically with clean spacing
              </span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) readImageFile(file, setSingleSrc);
                }}
              />
            </label>
          )}

          {mode === 'three-slots' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[0, 1, 2].map((slotIdx) => (
                <label
                  key={slotIdx}
                  className="flex flex-col items-center justify-center border border-dashed border-[#9AA3C8] hover:border-[#414FA8] bg-[#F8F9FE] rounded-[4px] p-4 text-center cursor-pointer transition-colors min-h-[112px]"
                >
                  <Upload className="w-5 h-5 text-[#414FA8] mb-1.5" />
                  <span className="text-xs font-semibold text-gray-900">
                    {slotSrcs[slotIdx] ? `Replace Sign #${slotIdx + 1}` : `Upload Sign #${slotIdx + 1}`}
                  </span>
                  <span className="text-[11px] text-gray-500 mt-0.5">
                    {slotSrcs[slotIdx] ? 'Loaded' : slotIdx === 0 ? 'Required' : 'Optional'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      readImageFile(file, (url) => {
                        setSlotSrcs((prev) => {
                          const next: [string | null, string | null, string | null] = [...prev];
                          next[slotIdx] = url;
                          return next;
                        });
                      });
                    }}
                  />
                </label>
              ))}
            </div>
          )}

          {mode === 'draw' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span>Sign cleanly once below using finger, stylus, or mouse:</span>
                <button
                  type="button"
                  onClick={clearPad}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 font-medium"
                >
                  <RefreshCw className="w-3 h-3" /> Clear Pad
                </button>
              </div>
              <canvas
                ref={drawCanvasRef}
                width={520}
                height={150}
                onMouseDown={startDraw}
                onMouseMove={moveDraw}
                onMouseUp={endDraw}
                onMouseLeave={endDraw}
                onTouchStart={(e) => {
                  e.preventDefault();
                  startDraw(e);
                }}
                onTouchMove={(e) => {
                  e.preventDefault();
                  moveDraw(e);
                }}
                onTouchEnd={endDraw}
                className="w-full h-36 border border-gray-300 rounded-[4px] bg-white touch-none cursor-crosshair"
              />
            </div>
          )}

          {/* UPSC Controls */}
          <div className="bg-[#F8F9FA] p-4 rounded-[4px] border border-gray-200 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-800 uppercase tracking-wider">
              <Sliders className="w-3.5 h-3.5 text-[#414FA8]" />
              <span>UPSC OTR Format Settings</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="upsc-dim-preset"
                  className="block text-xs font-semibold text-gray-700 mb-1"
                >
                  Output Dimensions
                </label>
                <select
                  id="upsc-dim-preset"
                  value={preset}
                  onChange={(e) => setPreset(e.target.value as DimensionPreset)}
                  className="w-full rounded-[4px] border border-gray-300 bg-white px-2.5 py-2 text-xs text-gray-900 focus:border-[#414FA8] focus:outline-none"
                >
                  {Object.values(PRESETS).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="upsc-target-kb"
                  className="flex items-center justify-between text-xs font-semibold text-gray-700 mb-1"
                >
                  <span>Target File Size</span>
                  <span className="font-mono tabular-nums text-[#414FA8]">{targetKb} KB</span>
                </label>
                <input
                  id="upsc-target-kb"
                  type="range"
                  min={25}
                  max={95}
                  step={1}
                  value={targetKb}
                  onChange={(e) => setTargetKb(Number(e.target.value))}
                  className="w-full accent-[#414FA8]"
                />
                <div className="flex justify-between text-[11px] text-gray-500 font-mono tabular-nums">
                  <span>25 KB</span>
                  <span>UPSC Limit: 20–100 KB</span>
                  <span>95 KB</span>
                </div>
              </div>
            </div>

            {preset === 'custom' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="custom-w" className="block text-xs font-medium text-gray-700 mb-1">
                    Width (px)
                  </label>
                  <input
                    id="custom-w"
                    type="number"
                    min={200}
                    max={1200}
                    value={customW}
                    onChange={(e) => setCustomW(Number(e.target.value))}
                    className="w-full rounded-[4px] border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="custom-h" className="block text-xs font-medium text-gray-700 mb-1">
                    Height (px)
                  </label>
                  <input
                    id="custom-h"
                    type="number"
                    min={200}
                    max={1200}
                    value={customH}
                    onChange={(e) => setCustomH(Number(e.target.value))}
                    className="w-full rounded-[4px] border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-mono tabular-nums"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="row-gap-range"
                  className="flex items-center justify-between text-xs font-medium text-gray-700 mb-1"
                >
                  <span>Vertical Gap Between Signs</span>
                  <span className="font-mono tabular-nums">{rowGap} px</span>
                </label>
                <input
                  id="row-gap-range"
                  type="range"
                  min={6}
                  max={40}
                  value={rowGap}
                  onChange={(e) => setRowGap(Number(e.target.value))}
                  className="w-full accent-[#414FA8]"
                />
              </div>

              <div>
                <label
                  htmlFor="outer-pad-range"
                  className="flex items-center justify-between text-xs font-medium text-gray-700 mb-1"
                >
                  <span>Outer White Margin</span>
                  <span className="font-mono tabular-nums">{outerPad} px</span>
                </label>
                <input
                  id="outer-pad-range"
                  type="range"
                  min={8}
                  max={50}
                  value={outerPad}
                  onChange={(e) => setOuterPad(Number(e.target.value))}
                  className="w-full accent-[#414FA8]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <label className="inline-flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cleanPaper}
                  onChange={(e) => setCleanPaper(e.target.checked)}
                  className="rounded border-gray-300 text-[#414FA8] focus:ring-[#414FA8]"
                />
                <span>Auto Whiten Paper &amp; Darken Black Ink</span>
              </label>

              <label className="inline-flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showDividers}
                  onChange={(e) => setShowDividers(e.target.checked)}
                  className="rounded border-gray-300 text-[#414FA8] focus:ring-[#414FA8]"
                />
                <span>Subtle Guide Lines</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Output Preview */}
        <div className="lg:col-span-5 bg-[#F8F9FA] p-4 rounded-[4px] border border-gray-200 flex flex-col items-center justify-between space-y-4">
          <div className="w-full flex items-center justify-between border-b border-gray-200 pb-2">
            <span className="text-xs font-bold text-gray-800">Triple Signature Preview</span>
            {output && (
              <span className="text-xs font-mono tabular-nums text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {formatBytes(output.size)}
              </span>
            )}
          </div>

          <div className="w-full aspect-square max-w-[300px] bg-white border border-gray-300 rounded-[4px] flex items-center justify-center overflow-hidden p-2">
            {output ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={output.url}
                  alt="Formatted UPSC triple vertical signature preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </>
            ) : (
              <div className="text-center px-4 text-xs text-gray-500">
                {processing
                  ? 'Formatting triple signature...'
                  : 'Upload or draw a signature on the left to generate your 3-row UPSC sheet'}
              </div>
            )}
          </div>

          {output && (
            <div className="w-full space-y-3">
              <div className="grid grid-cols-2 gap-2 text-xs bg-white p-2.5 rounded border border-gray-200 font-mono tabular-nums">
                <div>
                  <span className="block text-[11px] text-gray-500 font-sans">Dimensions</span>
                  <span className="font-semibold text-gray-900">
                    {output.width} × {output.height} px
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-gray-500 font-sans">UPSC Rule Check</span>
                  <span
                    className={`font-semibold ${
                      output.withinLimit ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {output.withinLimit ? 'PASS (20–100 KB)' : 'Adjust KB Slider'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[4px] bg-[#414FA8] hover:bg-[#34408D] text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download UPSC JPG
                </button>
                <button
                  type="button"
                  onClick={resetAll}
                  aria-label="Clear triple signature"
                  className="p-2.5 rounded-[4px] border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
