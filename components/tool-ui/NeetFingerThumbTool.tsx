'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Upload,
  Download,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Sliders,
  Fingerprint,
  Columns2,
  FileImage,
} from 'lucide-react';
import { formatBytes } from '@/lib/format-utils';
import { padJpegBlob } from '@/lib/image-padding';
import { trackProcessingSuccess, trackDownload } from '@/lib/firebase';

type Mode = 'single-sheet' | 'join-two-hands';
type JoinLayout = 'side-by-side' | 'stacked';

interface ProcessedOutput {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  size: number;
  withinLimit: boolean;
}

export function NeetFingerThumbTool() {
  const [mode, setMode] = useState<Mode>('single-sheet');
  const [joinLayout, setJoinLayout] = useState<JoinLayout>('side-by-side');
  const [addLabels, setAddLabels] = useState<boolean>(true);
  const [enhanceInk, setEnhanceInk] = useState<boolean>(true);
  const [targetKb, setTargetKb] = useState<number>(95);

  const [singleSrc, setSingleSrc] = useState<string | null>(null);
  const [leftSrc, setLeftSrc] = useState<string | null>(null);
  const [rightSrc, setRightSrc] = useState<string | null>(null);

  const [processing, setProcessing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [output, setOutput] = useState<ProcessedOutput | null>(null);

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

  const readFileAsDataUrl = (file: File, onReady: (dataUrl: string) => void) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPG, JPEG, PNG, or WebP).');
      return;
    }
    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        onReady(ev.target.result);
      }
    };
    reader.onerror = () => {
      setErrorMsg('Could not read the selected image file.');
    };
    reader.readAsDataURL(file);
  };

  const loadImg = (src: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new window.Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = src;
    });

  const generateSheet = useCallback(async () => {
    if (mode === 'single-sheet' && !singleSrc) return;
    if (mode === 'join-two-hands' && !leftSrc && !rightSrc) return;

    setProcessing(true);
    setErrorMsg(null);

    try {
      let outW = 1000;
      let outH = 700;

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) throw new Error('Canvas unavailable');

      if (mode === 'single-sheet' && singleSrc) {
        const img = await loadImg(singleSrc);
        const maxSide = 1200;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        outW = Math.max(400, Math.round(img.width * scale));
        outH = Math.max(280, Math.round(img.height * scale));
        canvas.width = outW;
        canvas.height = outH;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, outW, outH);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, outW, outH);
      } else {
        const loadedLeft = leftSrc ? await loadImg(leftSrc) : null;
        const loadedRight = rightSrc ? await loadImg(rightSrc) : null;

        outW = joinLayout === 'side-by-side' ? 1100 : 750;
        outH = joinLayout === 'side-by-side' ? 680 : 1040;
        canvas.width = outW;
        canvas.height = outH;

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, outW, outH);

        const pad = 24;
        const gap = 20;
        const labelH = addLabels ? 30 : 0;

        const drawSlot = (
          img: HTMLImageElement | null,
          title: string,
          x: number,
          y: number,
          w: number,
          h: number
        ) => {
          if (addLabels) {
            ctx.fillStyle = '#1F2937';
            ctx.font = 'bold 16px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(title, x + w / 2, y + 20);
          }
          const imgAreaY = y + labelH;
          const imgAreaH = Math.max(60, h - labelH);
          if (img) {
            const s = Math.min(w / img.width, imgAreaH / img.height);
            const dw = img.width * s;
            const dh = img.height * s;
            const dx = x + (w - dw) / 2;
            const dy = imgAreaY + (imgAreaH - dh) / 2;
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, dx, dy, dw, dh);
          } else {
            ctx.strokeStyle = '#D1D5DB';
            ctx.setLineDash([6, 4]);
            ctx.strokeRect(x + 4, imgAreaY + 4, w - 8, imgAreaH - 8);
            ctx.setLineDash([]);
            ctx.fillStyle = '#6B7280';
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`Upload ${title}`, x + w / 2, imgAreaY + imgAreaH / 2);
          }
        };

        if (joinLayout === 'side-by-side') {
          const slotW = (outW - pad * 2 - gap) / 2;
          const slotH = outH - pad * 2;
          drawSlot(loadedLeft, 'LEFT HAND (THUMB + 4 FINGERS)', pad, pad, slotW, slotH);
          drawSlot(
            loadedRight,
            'RIGHT HAND (THUMB + 4 FINGERS)',
            pad + slotW + gap,
            pad,
            slotW,
            slotH
          );
        } else {
          const slotW = outW - pad * 2;
          const slotH = (outH - pad * 2 - gap) / 2;
          drawSlot(loadedLeft, 'LEFT HAND (THUMB + 4 FINGERS)', pad, pad, slotW, slotH);
          drawSlot(
            loadedRight,
            'RIGHT HAND (THUMB + 4 FINGERS)',
            pad,
            pad + slotH + gap,
            slotW,
            slotH
          );
        }
      }

      if (enhanceInk) {
        const imgData = ctx.getImageData(0, 0, outW, outH);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          if (lum > 184) {
            d[i] = Math.min(255, d[i] + 45);
            d[i + 1] = Math.min(255, d[i + 1] + 45);
            d[i + 2] = Math.min(255, d[i + 2] + 45);
          } else {
            d[i] = Math.max(0, Math.round(d[i] * 0.84));
            d[i + 1] = Math.max(0, Math.round(d[i + 1] * 0.84));
            d[i + 2] = Math.max(0, Math.round(d[i + 2] * 0.84));
          }
        }
        ctx.putImageData(imgData, 0, 0);
      }

      const targetBytes = Math.max(15, Math.min(195, targetKb)) * 1024;
      let minQ = 0.15;
      let maxQ = 0.96;
      let bestBlob: Blob | null = null;

      for (let i = 0; i < 7; i++) {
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

      if (bestBlob.size < 12 * 1024) {
        bestBlob = await padJpegBlob(bestBlob, Math.max(targetBytes, 18 * 1024));
      } else if (bestBlob.size < targetBytes) {
        bestBlob = await padJpegBlob(bestBlob, targetBytes);
      }

      const url = URL.createObjectURL(bestBlob);
      if (outputUrlRef.current) {
        URL.revokeObjectURL(outputUrlRef.current);
      }
      outputUrlRef.current = url;

      setOutput({
        blob: bestBlob,
        url,
        width: outW,
        height: outH,
        size: bestBlob.size,
        withinLimit: bestBlob.size >= 10 * 1024 && bestBlob.size <= 200 * 1024,
      });

      trackProcessingSuccess({
        tool: 'neet-finger-thumb-impression-maker',
        toolName: 'NEET Fingers & Thumb Impression Maker',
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
        err instanceof Error ? err.message : 'Unable to process finger impression image.'
      );
    } finally {
      setProcessing(false);
    }
  }, [mode, singleSrc, leftSrc, rightSrc, joinLayout, addLabels, enhanceInk, targetKb]);

  useEffect(() => {
    if (
      (mode === 'single-sheet' && singleSrc) ||
      (mode === 'join-two-hands' && (leftSrc || rightSrc))
    ) {
      const timer = window.setTimeout(() => {
        void generateSheet();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [mode, singleSrc, leftSrc, rightSrc, generateSheet]);

  const handleDownload = () => {
    if (!output) return;
    const a = document.createElement('a');
    a.href = output.url;
    a.download = `neet_left_right_fingers_thumb_${output.width}x${output.height}.jpg`;
    document.body.appendChild(a);
    a.click();
    a.remove();

    trackDownload(
      'neet-finger-thumb-impression-maker',
      lastActivityIdRef.current || undefined
    ).catch(() => {});
  };

  const resetAll = () => {
    setSingleSrc(null);
    setLeftSrc(null);
    setRightSrc(null);
    if (outputUrlRef.current) {
      URL.revokeObjectURL(outputUrlRef.current);
      outputUrlRef.current = null;
    }
    setOutput(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-6">
      {/* Mode Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1 bg-gray-100 rounded-[4px] border border-gray-200">
        <button
          type="button"
          onClick={() => {
            setMode('single-sheet');
            setErrorMsg(null);
          }}
          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-[3px] text-xs font-semibold transition-colors ${
            mode === 'single-sheet'
              ? 'bg-white text-[#414FA8] shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <FileImage className="w-4 h-4 shrink-0" />
          <span>Full 10-Finger Sheet (Clean &amp; Compress)</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMode('join-two-hands');
            setErrorMsg(null);
          }}
          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-[3px] text-xs font-semibold transition-colors ${
            mode === 'join-two-hands'
              ? 'bg-white text-[#414FA8] shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Columns2 className="w-4 h-4 shrink-0" />
          <span>Join Left Hand + Right Hand Photos</span>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Upload + Controls */}
        <div className="lg:col-span-7 space-y-5">
          {mode === 'single-sheet' ? (
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#9AA3C8] hover:border-[#414FA8] bg-[#F8F9FE] rounded-[4px] p-6 text-center cursor-pointer transition-colors">
              <Fingerprint className="w-8 h-8 text-[#414FA8] mb-2" />
              <span className="text-sm font-semibold text-gray-900">
                {singleSrc ? 'Replace Full Finger Impression Sheet' : 'Upload Full 10-Finger Sheet Photo'}
              </span>
              <span className="text-xs text-gray-500 mt-1">
                Cleans paper shadows, sharpens blue/black ink ridges, and converts to 10–200 KB JPG
              </span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) readFileAsDataUrl(f, setSingleSrc);
                }}
              />
            </label>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#9AA3C8] hover:border-[#414FA8] bg-[#F8F9FE] rounded-[4px] p-5 text-center cursor-pointer transition-colors">
                <Upload className="w-6 h-6 text-[#414FA8] mb-1.5" />
                <span className="text-xs font-bold text-gray-900">
                  {leftSrc ? 'Replace Left Hand Photo' : '1. Upload Left Hand Fingers'}
                </span>
                <span className="text-[11px] text-gray-500 mt-0.5">
                  {leftSrc ? 'Loaded' : 'Thumb + 4 fingers on white paper'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) readFileAsDataUrl(f, setLeftSrc);
                  }}
                />
              </label>

              <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#9AA3C8] hover:border-[#414FA8] bg-[#F8F9FE] rounded-[4px] p-5 text-center cursor-pointer transition-colors">
                <Upload className="w-6 h-6 text-[#414FA8] mb-1.5" />
                <span className="text-xs font-bold text-gray-900">
                  {rightSrc ? 'Replace Right Hand Photo' : '2. Upload Right Hand Fingers'}
                </span>
                <span className="text-[11px] text-gray-500 mt-0.5">
                  {rightSrc ? 'Loaded' : 'Thumb + 4 fingers on white paper'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) readFileAsDataUrl(f, setRightSrc);
                  }}
                />
              </label>
            </div>
          )}

          {/* Controls */}
          <div className="bg-[#F8F9FA] p-4 rounded-[4px] border border-gray-200 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-800 uppercase tracking-wider">
              <Sliders className="w-3.5 h-3.5 text-[#414FA8]" />
              <span>NTA NEET / CUET Settings</span>
            </div>

            <div>
              <label
                htmlFor="neet-kb-slider"
                className="flex items-center justify-between text-xs font-semibold text-gray-700 mb-1"
              >
                <span>Target File Size (NTA Limit: 10–200 KB)</span>
                <span className="font-mono tabular-nums text-[#414FA8]">{targetKb} KB</span>
              </label>
              <input
                id="neet-kb-slider"
                type="range"
                min={20}
                max={185}
                step={5}
                value={targetKb}
                onChange={(e) => setTargetKb(Number(e.target.value))}
                className="w-full accent-[#414FA8]"
              />
              <div className="flex justify-between text-[11px] text-gray-500 font-mono tabular-nums">
                <span>20 KB</span>
                <span>Recommended: 80–120 KB</span>
                <span>185 KB</span>
              </div>
            </div>

            {mode === 'join-two-hands' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="neet-join-layout"
                    className="block text-xs font-semibold text-gray-700 mb-1"
                  >
                    Sheet Arrangement
                  </label>
                  <select
                    id="neet-join-layout"
                    value={joinLayout}
                    onChange={(e) => setJoinLayout(e.target.value as JoinLayout)}
                    className="w-full rounded-[4px] border border-gray-300 bg-white px-2.5 py-2 text-xs text-gray-900"
                  >
                    <option value="side-by-side">Side by Side (Left | Right)</option>
                    <option value="stacked">Top &amp; Bottom (Stacked)</option>
                  </select>
                </div>

                <div className="flex items-end pb-1.5">
                  <label className="inline-flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={addLabels}
                      onChange={(e) => setAddLabels(e.target.checked)}
                      className="rounded border-gray-300 text-[#414FA8]"
                    />
                    <span>Print LEFT / RIGHT HAND Titles</span>
                  </label>
                </div>
              </div>
            )}

            <label className="inline-flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={enhanceInk}
                onChange={(e) => setEnhanceInk(e.target.checked)}
                className="rounded border-gray-300 text-[#414FA8]"
              />
              <span>Auto Whiten Paper &amp; Sharpen Stamp Ink Ridges</span>
            </label>
          </div>
        </div>

        {/* Right: Preview */}
        <div className="lg:col-span-5 bg-[#F8F9FA] p-4 rounded-[4px] border border-gray-200 flex flex-col items-center space-y-4">
          <div className="w-full flex items-center justify-between border-b border-gray-200 pb-2">
            <span className="text-xs font-bold text-gray-800">Formatted Sheet Preview</span>
            {output && (
              <span className="text-xs font-mono tabular-nums text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {formatBytes(output.size)}
              </span>
            )}
          </div>

          <div className="w-full min-h-[240px] max-h-[320px] bg-white border border-gray-300 rounded-[4px] flex items-center justify-center overflow-hidden p-2">
            {output ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={output.url}
                  alt="Formatted NEET left and right hand finger impression preview"
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[300px] object-contain"
                />
              </>
            ) : (
              <div className="text-center px-4 text-xs text-gray-500">
                {processing
                  ? 'Cleaning paper & compressing JPG...'
                  : 'Upload your finger impression photo(s) on the left to preview'}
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
                  <span className="block text-[11px] text-gray-500 font-sans">NTA Spec Check</span>
                  <span
                    className={`font-semibold ${
                      output.withinLimit ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {output.withinLimit ? 'PASS (10–200 KB)' : 'Adjust KB Slider'}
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
                  Download NEET JPG
                </button>
                <button
                  type="button"
                  onClick={resetAll}
                  aria-label="Clear finger impression tool"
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
