'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Upload,
  Download,
  Trash2,
  Copy,
  Check,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  Sliders,
  RefreshCw,
} from 'lucide-react';
import { formatBytes } from '@/lib/format-utils';
import { trackProcessingSuccess, trackProcessingError, trackDownload } from '@/lib/firebase';

type ConversionMode = 'black-to-white' | 'dark-bg-to-white' | 'invert' | 'monochrome';

const MAX_CANVAS_PIXELS = 16_000_000; // Safe ceiling for iOS Safari / Android browsers

export function BlackToWhiteConverter() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);
  const [outputDims, setOutputDims] = useState<{ w: number; h: number } | null>(null);

  // Settings
  const [mode, setMode] = useState<ConversionMode>('black-to-white');
  const [threshold, setThreshold] = useState<number>(128); // 0 - 255
  const [previewBg, setPreviewBg] = useState<'dark' | 'checker' | 'light'>('dark');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const originalImgRef = useRef<HTMLImageElement | null>(null);
  const originalUrlRef = useRef<string | null>(null);
  const resultUrlRef = useRef<string | null>(null);
  const lastActivityIdRef = useRef<string | null>(null);
  const trackedFileKeyRef = useRef<string | null>(null);
  const renderJobIdRef = useRef<number>(0);

  // Clean up object URLs strictly on unmount
  useEffect(() => {
    return () => {
      if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    };
  }, []);

  const replaceOriginalUrl = (nextUrl: string | null) => {
    if (originalUrlRef.current && originalUrlRef.current !== nextUrl) {
      URL.revokeObjectURL(originalUrlRef.current);
    }
    originalUrlRef.current = nextUrl;
    setOriginalUrl(nextUrl);
  };

  const replaceResultUrl = (nextUrl: string | null) => {
    if (resultUrlRef.current && resultUrlRef.current !== nextUrl) {
      URL.revokeObjectURL(resultUrlRef.current);
    }
    resultUrlRef.current = nextUrl;
    setResultUrl(nextUrl);
  };

  const runConversion = useCallback(
    (
      img: HTMLImageElement,
      file: File,
      currentMode: ConversionMode,
      currentThreshold: number
    ) => {
      const jobId = ++renderJobIdRef.current;
      setIsProcessing(true);
      setErrorMsg(null);

      try {
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;

        if (!w || !h) {
          setIsProcessing(false);
          setErrorMsg('Could not read image dimensions. Please try a PNG or JPG file.');
          return;
        }

        // Prevent silent canvas failure on mobile browsers (e.g. 48MP photos)
        if (w * h > MAX_CANVAS_PIXELS) {
          const scale = Math.sqrt(MAX_CANVAS_PIXELS / (w * h));
          w = Math.max(1, Math.floor(w * scale));
          h = Math.max(1, Math.floor(h * scale));
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          setIsProcessing(false);
          setErrorMsg('Canvas processing is not supported on this browser.');
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        // Soft anti-aliased edge range
        const softness = Math.max(12, Math.round(currentThreshold * 0.25));

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];

          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          if (currentMode === 'black-to-white') {
            // Turn black/dark logo strokes into crisp solid pure white (#FFFFFF) on transparent BG
            if (a === 0) continue;
            if (lum < currentThreshold) {
              // Boost alpha smoothly so dark strokes render crisp pure white instead of faint gray
              const rawStrength = (currentThreshold - lum) / softness;
              const alphaFactor = Math.min(1, Math.max(0, rawStrength));
              data[i] = 255;
              data[i + 1] = 255;
              data[i + 2] = 255;
              data[i + 3] = Math.round(a * alphaFactor);
            } else {
              data[i + 3] = 0;
            }
          } else if (currentMode === 'dark-bg-to-white') {
            // Turn black/dark backgrounds (scanned dark docs, ID cards, screenshots) into pure white (#FFFFFF)
            if (a === 0 || lum <= currentThreshold) {
              data[i] = 255;
              data[i + 1] = 255;
              data[i + 2] = 255;
              data[i + 3] = 255;
            } else {
              data[i + 3] = 255;
            }
          } else if (currentMode === 'invert') {
            // Negative transformation: black <-> white
            data[i] = 255 - r;
            data[i + 1] = 255 - g;
            data[i + 2] = 255 - b;
          } else if (currentMode === 'monochrome') {
            // High-contrast clean black ink on pure white paper
            const val = lum < currentThreshold ? 0 : 255;
            data[i] = val;
            data[i + 1] = val;
            data[i + 2] = val;
            data[i + 3] = 255;
          }
        }

        ctx.putImageData(imgData, 0, 0);

        canvas.toBlob((blob) => {
          // Ignore stale async callback if user changed settings or uploaded another file
          if (jobId !== renderJobIdRef.current) return;

          if (!blob) {
            setIsProcessing(false);
            setErrorMsg('Failed to generate converted image. Please try a smaller PNG or JPG.');
            return;
          }

          const newResultUrl = URL.createObjectURL(blob);
          replaceResultUrl(newResultUrl);
          setResultBlob(blob);
          setOutputDims({ w, h });
          setIsProcessing(false);

          // Track processing success at most once per uploaded file
          const fileKey = `${file.name}:${file.size}:${file.lastModified}`;
          if (trackedFileKeyRef.current !== fileKey) {
            trackedFileKeyRef.current = fileKey;
            trackProcessingSuccess({
              tool: 'convert-black-image-to-white',
              toolName: 'Black to White Converter',
              fileType: 'image',
              inputKb: Math.round(file.size / 1024),
              outputKb: Math.round(blob.size / 1024),
            })
              .then((id) => {
                if (id) lastActivityIdRef.current = id;
              })
              .catch(() => {});
          }
        }, 'image/png');
      } catch (err: unknown) {
        if (jobId !== renderJobIdRef.current) return;
        console.error(err);
        setIsProcessing(false);
        setErrorMsg(
          err instanceof Error
            ? `Conversion error: ${err.message}`
            : 'Could not convert this image. Please try a PNG or JPG file.'
        );
        trackProcessingError(
          'convert-black-image-to-white',
          err instanceof Error ? err.message : 'Conversion error'
        ).catch(() => {});
      }
    },
    []
  );

  const handleFile = (file: File) => {
    setErrorMsg(null);
    setDownloadFeedback(null);

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a valid image file (PNG, JPG, WebP, or SVG).');
      return;
    }

    const url = URL.createObjectURL(file);
    replaceOriginalUrl(url);
    replaceResultUrl(null);
    setResultBlob(null);
    setOutputDims(null);
    setIsProcessing(true);
    trackedFileKeyRef.current = null;
    originalImgRef.current = null;
    setImageFile(file);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Ensure this file is still the active image
      if (originalUrlRef.current !== url) return;
      originalImgRef.current = img;
      runConversion(img, file, mode, threshold);
    };
    img.onerror = () => {
      if (originalUrlRef.current !== url) return;
      setIsProcessing(false);
      setErrorMsg('This image format could not be decoded by your browser. Please upload a JPG, PNG, or WebP file.');
    };
    img.src = url;
  };

  // Switch preview background sensibly when mode changes
  const handleModeChange = (nextMode: ConversionMode) => {
    setMode(nextMode);
    if (nextMode === 'black-to-white') {
      setPreviewBg('dark');
    } else if (nextMode === 'dark-bg-to-white' || nextMode === 'monochrome') {
      setPreviewBg('light');
    }
  };

  // Debounced re-render ONLY when mode or threshold changes after an image is already loaded
  useEffect(() => {
    if (!originalImgRef.current || !imageFile) return;
    const timer = window.setTimeout(() => {
      if (originalImgRef.current && imageFile) {
        runConversion(originalImgRef.current, imageFile, mode, threshold);
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [mode, threshold, imageFile, runConversion]);

  const triggerBlobDownload = (blob: Blob, filename: string) => {
    const dlUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = dlUrl;
    a.download = filename;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // Delay revocation so iOS Safari / Android Chrome finish reading the blob
    window.setTimeout(() => URL.revokeObjectURL(dlUrl), 3000);
  };

  const handleDownload = (format: 'png' | 'jpg' = 'png') => {
    if (!resultBlob || !imageFile || !resultUrlRef.current) return;
    trackDownload('convert-black-image-to-white', lastActivityIdRef.current || undefined).catch(() => {});

    const baseName = imageFile.name.replace(/\.[^/.]+$/, '') || 'image';
    const suffix =
      mode === 'invert'
        ? 'inverted'
        : mode === 'monochrome'
        ? 'bw'
        : mode === 'dark-bg-to-white'
        ? 'white-bg'
        : 'white';

    if (format === 'png') {
      triggerBlobDownload(resultBlob, `${baseName}_${suffix}.png`);
      setDownloadFeedback('PNG downloaded!');
      window.setTimeout(() => setDownloadFeedback(null), 2500);
      return;
    }

    // Export as JPG: use dark canvas for transparent white logos so output stays visible
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.naturalWidth || img.width;
      c.height = img.naturalHeight || img.height;
      const ctx = c.getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = mode === 'black-to-white' ? '#0F172A' : '#FFFFFF';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0);
      c.toBlob(
        (jpgBlob) => {
          if (!jpgBlob) {
            setErrorMsg('Could not export JPG. Please use Download PNG instead.');
            return;
          }
          triggerBlobDownload(jpgBlob, `${baseName}_${suffix}.jpg`);
          setDownloadFeedback('JPG downloaded!');
          window.setTimeout(() => setDownloadFeedback(null), 2500);
        },
        'image/jpeg',
        0.95
      );
    };
    img.onerror = () => {
      setErrorMsg('Could not export JPG. Please use Download PNG instead.');
    };
    img.src = resultUrlRef.current;
  };

  const handleCopyClipboard = async () => {
    if (!resultBlob) return;
    setErrorMsg(null);
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          [resultBlob.type]: resultBlob,
        }),
      ]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setErrorMsg('Clipboard image copy is not supported on this browser. Please click Download PNG instead.');
    }
  };

  const handleReset = () => {
    ++renderJobIdRef.current;
    replaceOriginalUrl(null);
    replaceResultUrl(null);
    setImageFile(null);
    setResultBlob(null);
    setOutputDims(null);
    setErrorMsg(null);
    setDownloadFeedback(null);
    setIsProcessing(false);
    originalImgRef.current = null;
    trackedFileKeyRef.current = null;
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const primaryDownloadLabel =
    mode === 'black-to-white'
      ? 'Download White PNG'
      : mode === 'dark-bg-to-white'
      ? 'Download Clean PNG'
      : mode === 'invert'
      ? 'Download Inverted PNG'
      : 'Download B&W PNG';

  return (
    <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm p-4 sm:p-6">
      {errorMsg && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span className="flex-1">{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-red-500 hover:text-red-800 font-bold leading-none"
            aria-label="Dismiss error"
          >
            ×
          </button>
        </div>
      )}

      {/* Upload Dropzone */}
      {!imageFile ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
          }}
          className="border-2 border-dashed border-gray-300 hover:border-[#414FA8] rounded-xl p-8 sm:p-12 text-center cursor-pointer transition-all bg-gray-50/50 hover:bg-indigo-50/20 group"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/webp, image/svg+xml"
            onChange={(e) => {
              if (e.target.files?.[0]) handleFile(e.target.files[0]);
            }}
            className="hidden"
          />
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-50 flex items-center justify-center text-[#414FA8] group-hover:scale-110 transition-transform shadow-xs">
            <Upload className="w-8 h-8" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
            Upload Black Image, Logo, Document or Drawing
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 mb-4 max-w-md mx-auto">
            Click to browse or drag &amp; drop PNG, JPG, WebP, or SVG. Instantly convert black logos to white PNG, turn dark backgrounds white, or invert colors.
          </p>
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#414FA8] text-white text-xs sm:text-sm font-bold shadow-xs group-hover:bg-[#323E8F] transition-colors mb-4">
            <Upload className="w-4 h-4" /> Choose Image
          </span>
          <div className="block">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Private Browser Processing • Zero Upload
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Controls Bar */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-200">
              <div className="space-y-1.5">
                <span className="font-bold text-xs uppercase tracking-wide text-gray-600 block">
                  Conversion Mode
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleModeChange('black-to-white')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                      mode === 'black-to-white'
                        ? 'bg-[#414FA8] text-white border-[#414FA8] shadow-xs'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    Black Logo → White PNG
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeChange('dark-bg-to-white')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                      mode === 'dark-bg-to-white'
                        ? 'bg-[#414FA8] text-white border-[#414FA8] shadow-xs'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    Black BG → White BG
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeChange('invert')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                      mode === 'invert'
                        ? 'bg-[#414FA8] text-white border-[#414FA8] shadow-xs'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    Invert Colors
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeChange('monochrome')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                      mode === 'monochrome'
                        ? 'bg-[#414FA8] text-white border-[#414FA8] shadow-xs'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    Clean B&amp;W Doc
                  </button>
                </div>
              </div>

              {/* Preview Background Toggle */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-600 font-medium">Preview BG:</span>
                <button
                  type="button"
                  onClick={() => setPreviewBg('dark')}
                  className={`w-6 h-6 rounded border ${
                    previewBg === 'dark' ? 'ring-2 ring-[#414FA8]' : 'border-gray-300'
                  } bg-slate-900`}
                  title="Dark background (best for viewing white logo)"
                  aria-label="Dark preview background"
                />
                <button
                  type="button"
                  onClick={() => setPreviewBg('checker')}
                  className={`w-6 h-6 rounded border ${
                    previewBg === 'checker' ? 'ring-2 ring-[#414FA8]' : 'border-gray-300'
                  } bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:6px_6px] bg-white`}
                  title="Checkerboard transparent grid"
                  aria-label="Transparent checkerboard preview background"
                />
                <button
                  type="button"
                  onClick={() => setPreviewBg('light')}
                  className={`w-6 h-6 rounded border ${
                    previewBg === 'light' ? 'ring-2 ring-[#414FA8]' : 'border-gray-300'
                  } bg-gray-100`}
                  title="Light background"
                  aria-label="Light preview background"
                />
              </div>
            </div>

            {/* Threshold Slider */}
            {mode !== 'invert' && (
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-700 min-w-[135px]">
                  <Sliders className="w-3.5 h-3.5 text-gray-500" />
                  <span>Sensitivity: {Math.round((threshold / 255) * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="245"
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#414FA8]"
                  aria-label="Conversion sensitivity threshold"
                />
                <span className="text-[11px] text-gray-500 shrink-0">
                  {mode === 'black-to-white'
                    ? 'Higher catches dark gray edges'
                    : mode === 'dark-bg-to-white'
                    ? 'Higher clears brighter shadows'
                    : 'Adjust text sharpness'}
                </span>
              </div>
            )}
          </div>

          {/* Primary Download Bar right below controls for instant mobile conversion */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleDownload('png')}
                disabled={!resultBlob || isProcessing}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#414FA8] hover:bg-[#323E8F] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" /> {primaryDownloadLabel}
              </button>

              <button
                type="button"
                onClick={() => handleDownload('jpg')}
                disabled={!resultBlob || isProcessing}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-gray-800 bg-white border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-gray-600" />{' '}
                {mode === 'black-to-white' ? 'Download JPG (Dark BG)' : 'Download JPG'}
              </button>

              <button
                type="button"
                onClick={handleCopyClipboard}
                disabled={!resultBlob || isProcessing}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-gray-500" /> Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-2">
              {downloadFeedback && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                  <Check className="w-3.5 h-3.5" /> {downloadFeedback}
                </span>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> New Image
              </button>
            </div>
          </div>

          {mode === 'black-to-white' && (
            <p className="text-[11px] sm:text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              <strong>Tip:</strong> In <em>Black Logo → White PNG</em> mode, the downloaded PNG is white with a transparent background (so it may look blank in a white phone gallery viewer). To turn a dark/black document background into white paper, select <strong>Black BG → White BG</strong> above.
            </p>
          )}

          {/* Side by Side Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Original Image */}
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50 flex flex-col">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span className="font-semibold text-gray-700">Original Image</span>
                <span>{imageFile ? formatBytes(imageFile.size) : ''}</span>
              </div>
              <div className="flex-1 min-h-[220px] max-h-[360px] flex items-center justify-center p-3 bg-white rounded border border-gray-100 overflow-hidden">
                {originalUrl && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={originalUrl}
                    alt="Original Upload"
                    className="max-h-[300px] max-w-full object-contain"
                  />
                )}
              </div>
            </div>

            {/* Converted Result */}
            <div className="border border-indigo-100 rounded-lg p-3 bg-indigo-50/20 flex flex-col">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span className="font-semibold text-indigo-950 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#414FA8]" /> Converted Result
                </span>
                <span>
                  {resultBlob ? formatBytes(resultBlob.size) : ''}
                  {outputDims ? ` • ${outputDims.w}×${outputDims.h}` : ''}
                </span>
              </div>
              <div
                className={`flex-1 min-h-[220px] max-h-[360px] flex items-center justify-center p-3 rounded border border-gray-200 overflow-hidden transition-colors ${
                  previewBg === 'dark'
                    ? 'bg-slate-900'
                    : previewBg === 'checker'
                    ? 'bg-[radial-gradient(#cbd5e1_1.5px,transparent_1.5px)] [background-size:10px_10px] bg-white'
                    : 'bg-gray-100'
                }`}
              >
                {isProcessing ? (
                  <div className="text-center text-gray-300 text-xs py-10 flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin text-[#414FA8]" />
                    <span className={previewBg === 'dark' ? 'text-gray-200' : 'text-gray-600'}>
                      Converting...
                    </span>
                  </div>
                ) : resultUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={resultUrl}
                    alt="Converted Result Preview"
                    className="max-h-[300px] max-w-full object-contain drop-shadow-sm"
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
