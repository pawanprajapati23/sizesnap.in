'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Upload, Download, RotateCcw, ZoomIn, ZoomOut, Grid, Eye } from 'lucide-react';

interface VisaPreset {
  id: string;
  country: string;
  label: string;
  sizeText: string;
  widthPx: number;
  heightPx: number;
  widthMm: number;
  heightMm: number;
  bgHint: string;
  maxKbHint: string;
  eyeLineRatio: number; // fraction from top
  chinLineRatio: number; // fraction from top
}

const VISA_PRESETS: VisaPreset[] = [
  {
    id: 'us-visa',
    country: 'USA',
    label: 'US Visa / DS-160 / Green Card (2×2 in)',
    sizeText: '2×2 inch (51×51 mm · 600×600 px)',
    widthPx: 600,
    heightPx: 600,
    widthMm: 51,
    heightMm: 51,
    bgHint: 'Plain white background, no glasses',
    maxKbHint: 'Under 240 KB JPEG',
    eyeLineRatio: 0.42,
    chinLineRatio: 0.72,
  },
  {
    id: 'schengen-visa',
    country: 'Schengen / EU',
    label: 'Schengen / Europe Visa (35×45 mm)',
    sizeText: '35×45 mm (413×531 px @ 300 DPI)',
    widthPx: 413,
    heightPx: 531,
    widthMm: 35,
    heightMm: 45,
    bgHint: 'Light grey or white background, 70–80% face',
    maxKbHint: 'Standard 300 DPI JPEG',
    eyeLineRatio: 0.38,
    chinLineRatio: 0.78,
  },
  {
    id: 'uk-visa',
    country: 'United Kingdom',
    label: 'UK Passport & Visa (35×45 mm)',
    sizeText: '35×45 mm (600×750 px Digital)',
    widthPx: 600,
    heightPx: 750,
    widthMm: 35,
    heightMm: 45,
    bgHint: 'Plain light grey or cream background',
    maxKbHint: '50 KB – 10 MB JPEG',
    eyeLineRatio: 0.40,
    chinLineRatio: 0.76,
  },
  {
    id: 'canada-visa',
    country: 'Canada',
    label: 'Canada Visa & PR (50×70 mm)',
    sizeText: '50×70 mm (590×827 px @ 300 DPI)',
    widthPx: 590,
    heightPx: 827,
    widthMm: 50,
    heightMm: 70,
    bgHint: 'Plain white background, neutral expression',
    maxKbHint: 'High-res 300 DPI JPEG',
    eyeLineRatio: 0.40,
    chinLineRatio: 0.74,
  },
  {
    id: 'dubai-uae',
    country: 'UAE / Dubai',
    label: 'Dubai / UAE Tourist & Work Visa (43×55 mm)',
    sizeText: '43×55 mm (508×650 px @ 300 DPI)',
    widthPx: 508,
    heightPx: 650,
    widthMm: 43,
    heightMm: 55,
    bgHint: 'Pure white background',
    maxKbHint: 'Under 200 KB JPEG',
    eyeLineRatio: 0.39,
    chinLineRatio: 0.76,
  },
  {
    id: 'australia-visa',
    country: 'Australia',
    label: 'Australia Visa & Passport (35×45 mm)',
    sizeText: '35×45 mm (413×531 px @ 300 DPI)',
    widthPx: 413,
    heightPx: 531,
    widthMm: 35,
    heightMm: 45,
    bgHint: 'Plain white or light grey',
    maxKbHint: 'Under 500 KB JPEG',
    eyeLineRatio: 0.39,
    chinLineRatio: 0.77,
  },
  {
    id: 'india-passport',
    country: 'India',
    label: 'Indian Passport / OCI / Visa (2×2 in)',
    sizeText: '51×51 mm (600×600 px @ 300 DPI)',
    widthPx: 600,
    heightPx: 600,
    widthMm: 51,
    heightMm: 51,
    bgHint: 'Plain white background, ears visible',
    maxKbHint: 'Under 200 KB JPEG',
    eyeLineRatio: 0.42,
    chinLineRatio: 0.73,
  },
];

export function VisaPhotoMakerTool() {
  const [selectedId, setSelectedId] = useState<string>('us-visa');
  const [imageEl, setImageEl] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState<number>(1.0);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(100);
  const [showGuides, setShowGuides] = useState<boolean>(true);
  const [outputKb, setOutputKb] = useState<number | null>(null);

  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dragStateRef = useRef<{ dragging: boolean; startX: number; startY: number; origX: number; origY: number }>({
    dragging: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const preset = VISA_PRESETS.find((p) => p.id === selectedId) ?? VISA_PRESETS[0];

  const renderPhotoToCanvas = useCallback(
    (canvas: HTMLCanvasElement, withGuides: boolean) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = preset.widthPx;
      canvas.height = preset.heightPx;

      // Pure white background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (imageEl) {
        ctx.save();
        ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
        const baseScale = Math.max(canvas.width / imageEl.width, canvas.height / imageEl.height);
        const drawW = imageEl.width * baseScale * zoom;
        const drawH = imageEl.height * baseScale * zoom;
        const dx = (canvas.width - drawW) / 2 + offsetX;
        const dy = (canvas.height - drawH) / 2 + offsetY;
        ctx.drawImage(imageEl, dx, dy, drawW, drawH);
        ctx.restore();
      }

      if (withGuides) {
        ctx.save();
        // Oval head zone guide
        const cx = canvas.width / 2;
        const topHeadY = canvas.height * 0.14;
        const chinY = canvas.height * preset.chinLineRatio;
        const ovalCy = (topHeadY + chinY) / 2;
        const ovalRy = (chinY - topHeadY) / 2;
        const ovalRx = ovalRy * 0.72;

        ctx.strokeStyle = 'rgba(65, 79, 168, 0.75)';
        ctx.lineWidth = Math.max(2, canvas.width * 0.004);
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.ellipse(cx, ovalCy, ovalRx, ovalRy, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Eye level horizontal line
        const eyeY = canvas.height * preset.eyeLineRatio;
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.85)';
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(canvas.width * 0.12, eyeY);
        ctx.lineTo(canvas.width * 0.88, eyeY);
        ctx.stroke();

        // Labels
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.95)';
        ctx.font = `bold ${Math.round(canvas.width * 0.026)}px sans-serif`;
        ctx.fillText('EYE LINE', canvas.width * 0.13, eyeY - 6);
        ctx.restore();
      }
    },
    [preset, imageEl, zoom, offsetX, offsetY, brightness, contrast]
  );

  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    renderPhotoToCanvas(canvas, showGuides);
  }, [renderPhotoToCanvas, showGuides]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      setImageEl(img);
      setZoom(1.0);
      setOffsetX(0);
      setOffsetY(0);
      setBrightness(100);
      setContrast(100);
      setOutputKb(null);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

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
    const dx = (e.clientX - dragStateRef.current.startX) * 1.6;
    const dy = (e.clientY - dragStateRef.current.startY) * 1.6;
    setOffsetX(dragStateRef.current.origX + dx);
    setOffsetY(dragStateRef.current.origY + dy);
  };

  const handlePointerUp = () => {
    dragStateRef.current.dragging = false;
  };

  const downloadSinglePhoto = () => {
    if (!imageEl) return;
    const out = document.createElement('canvas');
    renderPhotoToCanvas(out, false);
    out.toBlob(
      (blob) => {
        if (!blob) return;
        setOutputKb(Math.round(blob.size / 1024));
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `sizesnap-${preset.id}-${preset.widthPx}x${preset.heightPx}.jpg`;
        a.click();
        URL.revokeObjectURL(url);
      },
      'image/jpeg',
      0.92
    );
  };

  const downloadPrintable4x6Sheet = () => {
    if (!imageEl) return;
    const single = document.createElement('canvas');
    renderPhotoToCanvas(single, false);

    // 4x6 inch sheet at 300 DPI = 1800 x 1200 px (landscape)
    const sheet = document.createElement('canvas');
    sheet.width = 1800;
    sheet.height = 1200;
    const ctx = sheet.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, sheet.width, sheet.height);

    // Physical print dimensions in px @ 300 DPI (1 inch = 25.4mm)
    const photoW = Math.round((preset.widthMm / 25.4) * 300);
    const photoH = Math.round((preset.heightMm / 25.4) * 300);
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

    sheet.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `sizesnap-${preset.id}-4x6-print-sheet.jpg`;
        a.click();
        URL.revokeObjectURL(url);
      },
      'image/jpeg',
      0.94
    );
  };

  return (
    <div className="bg-white rounded-[4px] border border-gray-200 p-4 sm:p-6 space-y-6">
      {/* Country Preset Selector */}
      <div className="space-y-2 border-b border-gray-100 pb-4">
        <p className="text-xs font-semibold text-gray-700">1. Select Country / Embassy Visa Standard</p>
        <div className="flex flex-wrap gap-1.5">
          {VISA_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedId(p.id);
                setOffsetX(0);
                setOffsetY(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-[4px] border transition-colors whitespace-nowrap ${
                selectedId === p.id
                  ? 'bg-[#414FA8] text-white border-[#414FA8]'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-[#414FA8]'
              }`}
            >
              {p.country}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-600 pt-1">
          <span className="font-semibold text-gray-900">{preset.label}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{preset.sizeText}</span>
          <span aria-hidden="true">·</span>
          <span>{preset.bgHint}</span>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Interactive Canvas Preview */}
        <div className="md:col-span-6 flex flex-col items-center space-y-3">
          {!imageEl ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-full max-w-[320px] aspect-square rounded-[4px] border-2 border-dashed border-gray-300 bg-gray-50 hover:border-[#414FA8] hover:bg-[#F9FAFF] transition-colors flex flex-col items-center justify-center p-6 text-center cursor-pointer"
            >
              <Upload className="h-8 w-8 text-[#414FA8] mb-2.5" />
              <p className="text-sm font-semibold text-gray-900">Upload Portrait Photo</p>
              <p className="text-xs text-gray-500 mt-1">
                JPG, PNG, or WebP · 100% private in-browser cropper
              </p>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center space-y-2">
              <div className="border border-gray-300 rounded-[4px] overflow-hidden bg-white shadow-xs">
                <canvas
                  ref={previewCanvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  className="block max-w-[280px] sm:max-w-[320px] max-h-[380px] w-auto h-auto cursor-move touch-none"
                />
              </div>
              <p className="text-[11px] text-gray-500">
                Drag photo directly inside frame to align eyes with the green line.
              </p>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* Adjustment Controls & Export */}
        <div className="md:col-span-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-gray-800 bg-white border border-gray-300 rounded-[4px] hover:bg-gray-50"
            >
              <Upload className="h-3.5 w-3.5" />
              {imageEl ? 'Change Photo' : 'Select Photo'}
            </button>

            <button
              type="button"
              onClick={() => setShowGuides((g) => !g)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-[4px] border transition-colors ${
                showGuides
                  ? 'border-[#414FA8] bg-[#EEF1FB] text-[#414FA8]'
                  : 'border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              {showGuides ? 'Hide Face Guides' : 'Show Face Guides'}
            </button>

            {imageEl && (
              <button
                type="button"
                onClick={() => {
                  setZoom(1.0);
                  setOffsetX(0);
                  setOffsetY(0);
                  setBrightness(100);
                  setContrast(100);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-gray-600 border border-gray-200 rounded-[4px] hover:bg-gray-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Center
              </button>
            )}
          </div>

          <div className="space-y-3 p-4 rounded-[4px] border border-gray-200 bg-[#FAFAFC]">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-gray-700 inline-flex items-center gap-1">
                  <ZoomIn className="h-3.5 w-3.5" /> Zoom
                </span>
                <span className="font-mono tabular-nums text-gray-900">{Math.round(zoom * 100)}%</span>
              </div>
              <div className="flex items-center gap-2">
                <ZoomOut className="h-3.5 w-3.5 text-gray-400" />
                <input
                  type="range"
                  min={0.7}
                  max={2.5}
                  step={0.02}
                  value={zoom}
                  disabled={!imageEl}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-[#414FA8]"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-gray-700">Brightness (Clean White Polish)</span>
                <span className="font-mono tabular-nums text-gray-900">{brightness}%</span>
              </div>
              <input
                type="range"
                min={80}
                max={135}
                step={1}
                value={brightness}
                disabled={!imageEl}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-full accent-[#414FA8]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-gray-700">Contrast</span>
                <span className="font-mono tabular-nums text-gray-900">{contrast}%</span>
              </div>
              <input
                type="range"
                min={80}
                max={130}
                step={1}
                value={contrast}
                disabled={!imageEl}
                onChange={(e) => setContrast(Number(e.target.value))}
                className="w-full accent-[#414FA8]"
              />
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={downloadSinglePhoto}
              disabled={!imageEl}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#414FA8] hover:bg-[#364292] disabled:opacity-45 rounded-[4px] transition-colors"
            >
              <Download className="h-4 w-4" />
              Download Digital Visa Photo ({preset.widthPx}×{preset.heightPx} px)
            </button>

            <button
              type="button"
              onClick={downloadPrintable4x6Sheet}
              disabled={!imageEl}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#414FA8] bg-[#F9FAFF] border border-[#414FA8]/40 hover:bg-[#EEF1FB] disabled:opacity-45 rounded-[4px] transition-colors"
            >
              <Grid className="h-4 w-4" />
              Download Printable 4×6 Inch Studio Sheet (300 DPI)
            </button>

            <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
              <span>Compliance target: {preset.maxKbHint}</span>
              {outputKb !== null && (
                <span className="font-mono tabular-nums text-emerald-700 font-semibold">
                  Last export: {outputKb} KB
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
