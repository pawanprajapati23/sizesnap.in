'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import type { VisaPreset, VisaFormatVariant } from '@/data/visa-presets';
import { formatBytes, consumeCachedHeroImage } from '@/lib/format-utils';
import { padJpegBlob } from '@/lib/image-padding';
import { setJpegDpi } from '@/lib/jpeg-dpi';
import { trackProcessingSuccess, trackProcessingError, trackDownload } from '@/lib/firebase';
import { AdsterraNativeBanner } from '@/components/AdsterraAds';
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  Download,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Sliders,
  Eye,
  Grid,
  Loader2,
  ZoomIn,
  ZoomOut,
  Move,
  Printer,
} from 'lucide-react';

interface VisaPresetResizerProps {
  preset: VisaPreset;
  initialFormatId?: string;
}

interface ProcessedVisaOutput {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  dpi: number;
  size: number;
  filename: string;
  isValidSize: boolean;
}

export function VisaPresetResizer({ preset, initialFormatId }: VisaPresetResizerProps) {
  const [selectedFormatId, setSelectedFormatId] = useState<string>(
    initialFormatId || preset.formats[0]?.id || 'default'
  );

  // Sync optional ?format= query param cleanly on client mount without blocking SSR
  useEffect(() => {
    if (initialFormatId || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const req = (params.get('format') || params.get('type') || '').trim().toLowerCase();
    if (!req) return;
    const matched =
      preset.formats.find((f) => f.id.toLowerCase() === req) ||
      preset.formats.find((f) => f.title.toLowerCase().includes(req));
    if (!matched) return;
    const rafId = requestAnimationFrame(() => setSelectedFormatId(matched.id));
    return () => cancelAnimationFrame(rafId);
  }, [preset.formats, initialFormatId]);

  const activeFormat: VisaFormatVariant = useMemo(() => {
    return preset.formats.find((f) => f.id === selectedFormatId) || preset.formats[0];
  }, [preset.formats, selectedFormatId]);

  const [userTargetKb, setUserTargetKb] = useState<number | null>(null);
  const targetKb = userTargetKb ?? activeFormat.recommendedKb;

  // Source image + loaded HTMLImageElement
  const [sourceImage, setSourceImage] = useState<{
    file: File;
    name: string;
    url: string;
    width: number;
    height: number;
    size: number;
  } | null>(null);
  const [imageEl, setImageEl] = useState<HTMLImageElement | null>(null);

  // Framing & exposure controls
  const [zoom, setZoom] = useState<number>(1.0);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(100);
  const [showGuides, setShowGuides] = useState<boolean>(true);

  // Background color & cutout state
  const [userBgHex, setUserBgHex] = useState<string | null>(null);
  const bgHex = userBgHex ?? activeFormat.backgroundHex;
  const [useCutoutBg, setUseCutoutBg] = useState<boolean>(false);
  const [cutoutEl, setCutoutEl] = useState<HTMLImageElement | null>(null);
  const [isRemovingBg, setIsRemovingBg] = useState<boolean>(false);
  const [bgRemovalProgress, setBgRemovalProgress] = useState<number>(0);

  // Output states
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [result, setResult] = useState<ProcessedVisaOutput | null>(null);
  const [downloadedOnce, setDownloadedOnce] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const lastActivityIdRef = useRef<string | null>(null);
  const dragStateRef = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ dragging: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  // Clean object URLs safely
  const urlsRef = useRef<string[]>([]);
  const registerUrl = useCallback((url: string) => {
    urlsRef.current.push(url);
    return url;
  }, []);

  const cleanupUrls = useCallback(() => {
    urlsRef.current.forEach((url) => {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // ignore
      }
    });
    urlsRef.current = [];
  }, []);

  useEffect(() => {
    return () => cleanupUrls();
  }, [cleanupUrls]);

  const loadHtmlImage = useCallback((srcUrl: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Could not decode image file.'));
      img.src = srcUrl;
    });
  }, []);

  const handleFileSelect = useCallback(
    async (file: File) => {
      if (!file.type.startsWith('image/')) {
        setErrorMsg('Please choose a valid photo file (JPG, PNG, or WebP).');
        return;
      }
      setErrorMsg(null);
      setResult(null);
      setDownloadedOnce(false);
      setCutoutEl(null);
      setUseCutoutBg(false);
      setZoom(1.0);
      setOffsetX(0);
      setOffsetY(0);
      setBrightness(100);
      setContrast(100);

      const url = registerUrl(URL.createObjectURL(file));
      try {
        const img = await loadHtmlImage(url);
        setImageEl(img);
        setSourceImage({
          file,
          name: file.name,
          url,
          width: img.naturalWidth || img.width,
          height: img.naturalHeight || img.height,
          size: file.size,
        });
      } catch {
        setErrorMsg('Failed to read image. Please try another JPEG or PNG file.');
      }
    },
    [loadHtmlImage, registerUrl]
  );

  // Consume cached image dropped on homepage hero if available
  useEffect(() => {
    let cancelled = false;
    consumeCachedHeroImage().then((file) => {
      if (file && !cancelled) {
        handleFileSelect(file);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [handleFileSelect]);

  // Draw portrait + optional biometric guides to canvas
  const drawFrameToCanvas = useCallback(
    (canvas: HTMLCanvasElement, includeGuides: boolean) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = activeFormat.widthPx;
      canvas.height = activeFormat.heightPx;

      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const activeImg = useCutoutBg && cutoutEl ? cutoutEl : imageEl;
      if (activeImg) {
        ctx.save();
        if ('filter' in ctx) {
          ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
        }
        const iw = activeImg.naturalWidth || activeImg.width;
        const ih = activeImg.naturalHeight || activeImg.height;
        const baseScale = Math.max(canvas.width / iw, canvas.height / ih);
        const drawW = iw * baseScale * zoom;
        const drawH = ih * baseScale * zoom;
        const dx = (canvas.width - drawW) / 2 + offsetX;
        const dy = (canvas.height - drawH) / 2 + offsetY;
        ctx.drawImage(activeImg, dx, dy, drawW, drawH);
        ctx.filter = 'none';
        ctx.restore();
      }

      if (includeGuides) {
        ctx.save();
        const cx = canvas.width / 2;
        const topHeadY = canvas.height * 0.13;
        const chinY = canvas.height * activeFormat.chinLineRatio;
        const ovalCy = (topHeadY + chinY) / 2;
        const ovalRy = (chinY - topHeadY) / 2;
        const ovalRx = ovalRy * 0.72;

        ctx.strokeStyle = 'rgba(65, 79, 168, 0.8)';
        ctx.lineWidth = Math.max(2, canvas.width * 0.004);
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.ellipse(cx, ovalCy, ovalRx, ovalRy, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Eye level line
        const eyeY = canvas.height * activeFormat.eyeLineRatio;
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.9)';
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(canvas.width * 0.1, eyeY);
        ctx.lineTo(canvas.width * 0.9, eyeY);
        ctx.stroke();

        // Labels
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.95)';
        ctx.font = `bold ${Math.max(12, Math.round(canvas.width * 0.024))}px sans-serif`;
        ctx.fillText('EYE LEVEL', canvas.width * 0.12, eyeY - 6);
        ctx.restore();
      }
    },
    [activeFormat, bgHex, useCutoutBg, cutoutEl, imageEl, zoom, offsetX, offsetY, brightness, contrast]
  );

  // Redraw interactive preview immediately on transform
  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas || !sourceImage) return;
    drawFrameToCanvas(canvas, showGuides);
  }, [drawFrameToCanvas, showGuides, sourceImage]);

  // Compile exact-KB 300 DPI JPEG output
  const compileOutputBlob = useCallback(async () => {
    if (!sourceImage || !imageEl) return;

    setIsProcessing(true);
    setErrorMsg(null);

    try {
      const outCanvas = document.createElement('canvas');
      drawFrameToCanvas(outCanvas, false);

      const targetBytes = targetKb * 1024;
      const minBytes = activeFormat.minKb * 1024;
      const maxBytes = activeFormat.maxKb * 1024;

      let lowQ = 0.25;
      let highQ = 0.98;
      let bestBlob: Blob | null = null;
      let bestDiff = Infinity;

      for (let i = 0; i < 8; i++) {
        const midQ = (lowQ + highQ) / 2;
        const candidate = await new Promise<Blob | null>((res) =>
          outCanvas.toBlob(res, 'image/jpeg', midQ)
        );
        if (!candidate) break;

        const diff = Math.abs(candidate.size - targetBytes);
        if (diff < bestDiff && candidate.size <= maxBytes) {
          bestDiff = diff;
          bestBlob = candidate;
        } else if (!bestBlob) {
          bestBlob = candidate;
        }

        if (candidate.size > targetBytes) {
          highQ = midQ;
        } else {
          lowQ = midQ;
        }
      }

      if (!bestBlob) {
        bestBlob = await new Promise<Blob | null>((res) =>
          outCanvas.toBlob(res, 'image/jpeg', 0.9)
        );
      }
      if (!bestBlob) {
        throw new Error('Failed to generate JPEG output.');
      }

      // Apply exact 300 DPI JFIF header first, then pad if under minimum portal threshold
      bestBlob = await setJpegDpi(bestBlob, activeFormat.dpi);
      if (bestBlob.size < minBytes) {
        bestBlob = await padJpegBlob(bestBlob, Math.max(minBytes + 1024, targetBytes));
      }

      const finalKb = Math.round(bestBlob.size / 1024);
      const isValidSize = bestBlob.size >= minBytes && bestBlob.size <= maxBytes;
      const safeName = `${preset.id}_${activeFormat.widthPx}x${activeFormat.heightPx}_${activeFormat.dpi}dpi_${finalKb}kb.jpg`;
      const resultUrl = registerUrl(URL.createObjectURL(bestBlob));

      setResult({
        blob: bestBlob,
        url: resultUrl,
        width: activeFormat.widthPx,
        height: activeFormat.heightPx,
        dpi: activeFormat.dpi,
        size: bestBlob.size,
        filename: safeName,
        isValidSize,
      });

      trackProcessingSuccess({
        tool: preset.slug,
        toolName: preset.shortTitle,
        fileType: 'image',
        inputKb: Math.round(sourceImage.size / 1024),
        outputKb: finalKb,
        targetKb,
      })
        .then((id) => {
          if (id) lastActivityIdRef.current = id;
        })
        .catch(() => {});
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to process visa photo.';
      trackProcessingError(preset.slug, msg);
      setErrorMsg(msg);
    } finally {
      setIsProcessing(false);
    }
  }, [sourceImage, imageEl, drawFrameToCanvas, targetKb, activeFormat, preset.id, preset.slug, preset.shortTitle, registerUrl]);

  useEffect(() => {
    if (!sourceImage || !imageEl) return;
    const timer = setTimeout(() => {
      compileOutputBlob();
    }, 180);
    return () => clearTimeout(timer);
  }, [compileOutputBlob, sourceImage, imageEl]);

  // 1-Click AI Background Removal
  const handleRemoveBg = async () => {
    if (!sourceImage) return;
    if (cutoutEl) {
      setUseCutoutBg(true);
      return;
    }

    setIsRemovingBg(true);
    setBgRemovalProgress(12);
    setErrorMsg(null);
    try {
      const { removeBackground } = await import('@imgly/background-removal');
      const blob = await removeBackground(sourceImage.url, {
        progress: (_key, current, total) => {
          if (total > 0) {
            setBgRemovalProgress(Math.min(95, Math.round((current / total) * 100)));
          }
        },
      });
      const cutUrl = registerUrl(URL.createObjectURL(blob));
      const cutImg = await loadHtmlImage(cutUrl);
      setCutoutEl(cutImg);
      setUseCutoutBg(true);
    } catch {
      setErrorMsg('Background removal could not complete in this browser. Try a well-lit plain wall photo.');
    } finally {
      setIsRemovingBg(false);
      setBgRemovalProgress(0);
    }
  };

  // Drag handlers for canvas repositioning
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!imageEl) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: offsetX,
      origY: offsetY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragStateRef.current.dragging) return;
    const dx = (e.clientX - dragStateRef.current.startX) * 1.5;
    const dy = (e.clientY - dragStateRef.current.startY) * 1.5;
    setOffsetX(dragStateRef.current.origX + dx);
    setOffsetY(dragStateRef.current.origY + dy);
  };

  const handlePointerUp = () => {
    dragStateRef.current.dragging = false;
  };

  const handleDownloadSingle = () => {
    if (!result) return;
    trackDownload(preset.slug, lastActivityIdRef.current || undefined);
    const a = document.createElement('a');
    a.href = result.url;
    a.download = result.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setDownloadedOnce(true);
  };

  const handleDownloadPrintSheet = async () => {
    if (!imageEl) return;
    const single = document.createElement('canvas');
    drawFrameToCanvas(single, false);

    // 4×6 inch sheet at 300 DPI (1800 × 1200 px)
    const sheet = document.createElement('canvas');
    sheet.width = 1800;
    sheet.height = 1200;
    const ctx = sheet.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, sheet.width, sheet.height);

    const photoW = Math.round((activeFormat.widthMm / 25.4) * 300);
    const photoH = Math.round((activeFormat.heightMm / 25.4) * 300);
    const gap = 24;

    const cols = Math.max(1, Math.floor((sheet.width - 40) / (photoW + gap)));
    const rows = Math.max(1, Math.floor((sheet.height - 40) / (photoH + gap)));

    const totalW = cols * photoW + (cols - 1) * gap;
    const totalH = rows * photoH + (rows - 1) * gap;
    const startX = Math.round((sheet.width - totalW) / 2);
    const startY = Math.round((sheet.height - totalH) / 2);

    ctx.strokeStyle = '#D1D5DB';
    ctx.lineWidth = 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + c * (photoW + gap);
        const y = startY + r * (photoH + gap);
        ctx.drawImage(single, x, y, photoW, photoH);
        ctx.strokeRect(x, y, photoW, photoH);
      }
    }

    const rawBlob = await new Promise<Blob | null>((res) =>
      sheet.toBlob(res, 'image/jpeg', 0.94)
    );
    if (!rawBlob) return;
    const dpiBlob = await setJpegDpi(rawBlob, 300);
    const url = registerUrl(URL.createObjectURL(dpiBlob));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${preset.id}-4x6-print-sheet-300dpi.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setDownloadedOnce(true);
  };

  const handleReset = () => {
    cleanupUrls();
    setSourceImage(null);
    setImageEl(null);
    setCutoutEl(null);
    setUseCutoutBg(false);
    setResult(null);
    setDownloadedOnce(false);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-5">
      {/* 1. Optional Format Variant Switcher Tabs */}
      {preset.formats.length > 1 && (
        <div className="bg-white p-2 rounded-[4px] border border-gray-200 shadow-2xs flex flex-wrap gap-1.5">
          {preset.formats.map((fmt) => {
            const isSelected = fmt.id === activeFormat.id;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() => {
                  setSelectedFormatId(fmt.id);
                  setUserTargetKb(null);
                  setUserBgHex(null);
                  setOffsetX(0);
                  setOffsetY(0);
                  setResult(null);
                }}
                className={`min-h-[40px] flex-1 min-w-[160px] py-2 px-3 text-xs font-semibold rounded-[4px] transition-colors flex items-center justify-center gap-2 cursor-pointer tabular-nums ${
                  isSelected
                    ? 'bg-[#414FA8] text-white'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <span>{fmt.title}</span>
                <span className={`font-mono text-[11px] ${isSelected ? 'text-white/90' : 'text-gray-500'}`}>
                  {fmt.physicalLabel}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* 2. Official Specification Summary Bar */}
      <div className="bg-[#EEF1FB] border border-[#9AA3C8]/40 p-4 rounded-[4px] text-xs text-gray-800 space-y-2 tabular-nums">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#9AA3C8]/30 pb-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-[#414FA8] uppercase tracking-wide text-[11px]">
              Official Dimensions:
            </span>
            <span className="bg-white text-gray-800 px-2 py-0.5 rounded font-mono font-semibold border border-[#9AA3C8]/30">
              {activeFormat.physicalLabel} · {activeFormat.widthPx}×{activeFormat.heightPx} px
            </span>
          </div>
          <span className="font-semibold text-[#414FA8] font-mono">
            {activeFormat.dpi} DPI · {activeFormat.minKb}–{activeFormat.maxKb} KB JPEG
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-gray-700">
          <div>
            <strong className="text-gray-900">Background:</strong> {activeFormat.backgroundLabel}
          </div>
          <div>
            <strong className="text-gray-900">Head Size Rule:</strong> {activeFormat.headRatioLabel}
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-[4px]">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <p className="flex-1">{errorMsg}</p>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-xs font-semibold text-red-800 hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 3. Upload Dropzone */}
      {!sourceImage && (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="relative flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-[4px] border-2 border-dashed border-[#9AA3C8] bg-[#FAFAFC] hover:border-[#414FA8] hover:bg-[#F2F4FC] transition-colors cursor-pointer select-none"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
            onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
            className="sr-only"
          />
          <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#EEF1FB] border border-[#9AA3C8]/40 text-[#414FA8] mb-4 shadow-2xs">
            <Upload className="h-7 w-7" />
          </div>
          <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-1">
            Upload Portrait for {preset.shortTitle}
          </h3>
          <p className="text-xs text-gray-600 mb-4 max-w-md">
            Drop your photo here or click to browse. Automatically aligns to {activeFormat.physicalLabel} ({activeFormat.widthPx}×{activeFormat.heightPx} px at {activeFormat.dpi} DPI) under {activeFormat.maxKb} KB.
          </p>
          <button
            type="button"
            className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#414FA8] hover:bg-[#343f88] text-white text-xs sm:text-sm font-semibold rounded-[4px] shadow-xs transition-colors cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            <span>Select Portrait Photo</span>
          </button>
          <p className="mt-4 text-[11px] text-gray-500">
            100% Client-Side Processing · Zero Server Uploads · Instant Preview
          </p>
        </div>
      )}

      {/* 4. Interactive Biometric Editor & Download Workspace */}
      {sourceImage && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Controls Column (5 cols) */}
            <div className="order-2 lg:order-1 lg:col-span-5 bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
                <span className="text-xs font-bold text-gray-900">Biometric Framing &amp; Lighting</span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-gray-600 hover:text-red-600 flex items-center gap-1 font-medium cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Change Photo
                </button>
              </div>

              {/* Zoom & Recenter */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-gray-700 tabular-nums">
                  <span className="flex items-center gap-1.5">
                    <ZoomIn className="h-3.5 w-3.5 text-[#414FA8]" /> Zoom Scale:
                  </span>
                  <span className="font-mono text-[#414FA8]">{Math.round(zoom * 100)}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.1).toFixed(2)))}
                    className="p-2 border border-gray-200 rounded-[4px] hover:bg-gray-50 cursor-pointer"
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="h-3.5 w-3.5 text-gray-700" />
                  </button>
                  <input
                    type="range"
                    min={0.6}
                    max={2.4}
                    step={0.02}
                    value={zoom}
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                    className="flex-1 accent-[#414FA8] cursor-pointer"
                    aria-label="Zoom slider"
                  />
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(2.4, +(z + 0.1).toFixed(2)))}
                    className="p-2 border border-gray-200 rounded-[4px] hover:bg-gray-50 cursor-pointer"
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="h-3.5 w-3.5 text-gray-700" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1.0);
                    setOffsetX(0);
                    setOffsetY(0);
                  }}
                  className="text-[11px] font-semibold text-[#414FA8] hover:underline cursor-pointer"
                >
                  Reset Crop &amp; Center Face
                </button>
              </div>

              {/* Exposure Controls */}
              <div className="pt-2 border-t border-gray-100 grid grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-gray-700 font-medium tabular-nums">
                    <span>Brightness</span>
                    <span className="font-mono">{brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={125}
                    value={brightness}
                    onChange={(e) => setBrightness(parseInt(e.target.value, 10))}
                    className="w-full accent-[#414FA8] cursor-pointer"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-gray-700 font-medium tabular-nums">
                    <span>Contrast</span>
                    <span className="font-mono">{contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min={85}
                    max={125}
                    value={contrast}
                    onChange={(e) => setContrast(parseInt(e.target.value, 10))}
                    className="w-full accent-[#414FA8] cursor-pointer"
                  />
                </div>
              </div>

              {/* Background Removal & Color Tone */}
              <div className="pt-2 border-t border-gray-100 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-800 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-[#414FA8]" />
                    <span>Studio Background</span>
                  </span>
                  {cutoutEl && (
                    <button
                      type="button"
                      onClick={() => setUseCutoutBg(!useCutoutBg)}
                      className="text-[11px] font-bold text-[#414FA8] hover:underline cursor-pointer"
                    >
                      {useCutoutBg ? 'Use Original Photo' : 'Apply Cutout'}
                    </button>
                  )}
                </div>

                {!cutoutEl ? (
                  <button
                    type="button"
                    disabled={isRemovingBg}
                    onClick={handleRemoveBg}
                    className="min-h-[40px] w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#414FA8] hover:bg-[#343f88] text-white font-semibold text-xs rounded-[4px] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {isRemovingBg ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Removing Background ({bgRemovalProgress}%)...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Replace Background (AI 1-Click)</span>
                      </>
                    )}
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-emerald-700 font-semibold">Backdrop Tone:</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setUserBgHex('#FFFFFF')}
                        className={`px-2.5 py-1 rounded border text-[11px] font-semibold cursor-pointer ${
                          bgHex === '#FFFFFF'
                            ? 'border-[#414FA8] bg-[#EEF1FB] text-[#414FA8]'
                            : 'border-gray-200 text-gray-700'
                        }`}
                      >
                        Pure White
                      </button>
                      <button
                        type="button"
                        onClick={() => setUserBgHex('#F3F4F6')}
                        className={`px-2.5 py-1 rounded border text-[11px] font-semibold cursor-pointer ${
                          bgHex === '#F3F4F6'
                            ? 'border-[#414FA8] bg-[#EEF1FB] text-[#414FA8]'
                            : 'border-gray-200 text-gray-700'
                        }`}
                      >
                        Light Grey (UK/EU)
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Target File Size Slider */}
              <div className="pt-2 border-t border-gray-100 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-gray-700 tabular-nums">
                  <span className="flex items-center gap-1.5">
                    <Sliders className="h-3.5 w-3.5 text-[#414FA8]" /> Target File Size:
                  </span>
                  <span className="text-[#414FA8] font-bold font-mono">{targetKb} KB</span>
                </div>
                <input
                  type="range"
                  min={activeFormat.minKb}
                  max={activeFormat.maxKb}
                  step={1}
                  value={targetKb}
                  onChange={(e) => setUserTargetKb(parseInt(e.target.value, 10))}
                  className="w-full accent-[#414FA8] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-gray-500 font-mono tabular-nums">
                  <span>Min: {activeFormat.minKb} KB</span>
                  <span>Recommended: {activeFormat.recommendedKb} KB</span>
                  <span>Max: {activeFormat.maxKb} KB</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Preview & Download Column (7 cols) */}
            <div className="order-1 lg:order-2 lg:col-span-7 bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2.5">
                <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                  <Eye className="h-3.5 w-3.5 text-[#414FA8]" /> Biometric Alignment Preview
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowGuides(!showGuides)}
                    className={`min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-[4px] border cursor-pointer transition-colors ${
                      showGuides
                        ? 'bg-[#EEF1FB] border-[#414FA8] text-[#414FA8]'
                        : 'bg-white border-gray-200 text-gray-700'
                    }`}
                  >
                    <Grid className="h-3 w-3" />
                    <span>{showGuides ? 'Hide Eye-Line Guide' : 'Show Eye-Line Guide'}</span>
                  </button>
                </div>
              </div>

              {/* Interactive Draggable Canvas */}
              <div className="bg-gray-50 border border-gray-200 rounded p-4 flex flex-col items-center justify-center space-y-2.5">
                <div className="flex items-center gap-1.5 text-[11px] text-gray-600">
                  <Move className="h-3.5 w-3.5 text-[#414FA8]" />
                  <span>Drag photo to align eyes with the green line and head inside the oval</span>
                </div>
                <canvas
                  ref={previewCanvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="max-h-72 max-w-full border border-gray-300 shadow-xs rounded-xs bg-white cursor-grab active:cursor-grabbing touch-none"
                />
              </div>

              {/* Output Specs Readout */}
              {result && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs tabular-nums">
                  <div className="p-2 bg-gray-50 rounded border border-gray-100">
                    <div className="text-[10px] text-gray-500">File Size</div>
                    <div className="font-bold text-[#414FA8] font-mono">{formatBytes(result.size)}</div>
                  </div>
                  <div className="p-2 bg-gray-50 rounded border border-gray-100">
                    <div className="text-[10px] text-gray-500">Pixel Dimensions</div>
                    <div className="font-semibold text-gray-800 font-mono">
                      {result.width} × {result.height} px
                    </div>
                  </div>
                  <div className="p-2 bg-gray-50 rounded border border-gray-100">
                    <div className="text-[10px] text-gray-500">Physical Print</div>
                    <div className="font-semibold text-gray-800 font-mono">
                      {activeFormat.widthMm} × {activeFormat.heightMm} mm
                    </div>
                  </div>
                  <div className="p-2 bg-gray-50 rounded border border-gray-100">
                    <div className="text-[10px] text-gray-500">Resolution &amp; Status</div>
                    <div className="font-semibold text-emerald-700 font-mono">
                      {result.dpi} DPI · {result.isValidSize ? 'Ready' : 'Check KB'}
                    </div>
                  </div>
                </div>
              )}

              {/* Primary & Secondary Download Actions */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleDownloadSingle}
                  disabled={!result || isProcessing}
                  className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-5 bg-[#414FA8] hover:bg-[#343f88] text-white text-xs sm:text-sm font-semibold rounded-[4px] shadow-xs transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>
                    Download Digital JPEG ({result ? formatBytes(result.size) : '...'})
                  </span>
                </button>

                {activeFormat.supportsPrintSheet && (
                  <button
                    type="button"
                    onClick={handleDownloadPrintSheet}
                    disabled={!imageEl || isProcessing}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-gray-300 hover:border-[#414FA8] text-gray-800 hover:text-[#414FA8] text-xs font-semibold rounded-[4px] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Printer className="h-4 w-4 shrink-0" />
                    <span>4×6 Print Sheet (300 DPI)</span>
                  </button>
                )}
              </div>

              {downloadedOnce && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-[4px] text-xs text-emerald-950 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>
                      Downloaded in <strong>{activeFormat.dpi} DPI JPEG</strong> format.
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold">
                    <Link prefetch={false} href="/tools/resize-image-pixel" className="text-[#414FA8] hover:underline">
                      Custom Pixel / DPI Converter
                    </Link>
                    <Link prefetch={false} href="/tools/compress-pdf" className="text-[#414FA8] hover:underline">
                      Compress Supporting PDFs
                    </Link>
                  </div>
                </div>
              )}

              {/* Reserved CLS-safe Ad Container directly below Download button */}
              <div className="min-h-[120px] pt-2">
                <AdsterraNativeBanner />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-[11px] text-gray-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  <span>100% Private Browser Processing (No Cloud Storage)</span>
                </span>
                <Link
                  prefetch={false}
                  href="/tools/passport-photo-maker"
                  className="font-semibold text-[#414FA8] hover:underline"
                >
                  Need Custom A4 Photo Sheets?
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
