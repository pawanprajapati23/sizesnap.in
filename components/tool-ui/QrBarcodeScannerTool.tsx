'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import jsQR from 'jsqr';
import {
  QrCode,
  Camera,
  Upload,
  Copy,
  Check,
  ExternalLink,
  RefreshCw,
  Flashlight,
  Trash2,
  Wifi,
  IndianRupee,
  FileText,
  StopCircle,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

interface ScanRecord {
  id: string;
  rawValue: string;
  format: string;
  timestamp: string;
}

interface ParsedPayload {
  type: 'url' | 'upi' | 'wifi' | 'email' | 'phone' | 'text';
  label: string;
  fields?: Array<{ key: string; value: string }>;
  safeUrl?: string;
}

interface NativeBarcodeResult {
  rawValue: string;
  format?: string;
}

interface NativeBarcodeDetector {
  detect: (source: ImageBitmapSource) => Promise<NativeBarcodeResult[]>;
}

const HISTORY_STORAGE_KEY = 'sizesnap_qr_scan_history_v1';

function loadInitialHistory(): ScanRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 10) : [];
  } catch {
    return [];
  }
}

function parseScannedPayload(raw: string): ParsedPayload {
  const trimmed = raw.trim();

  // UPI Payment QR
  if (/^upi:\/\/pay\?/i.test(trimmed)) {
    try {
      const query = trimmed.split('?')[1] || '';
      const params = new URLSearchParams(query);
      const fields: Array<{ key: string; value: string }> = [];
      if (params.get('pn')) fields.push({ key: 'Payee Name', value: params.get('pn') || '' });
      if (params.get('pa')) fields.push({ key: 'UPI ID', value: params.get('pa') || '' });
      if (params.get('am')) fields.push({ key: 'Amount', value: `₹${params.get('am')}` });
      if (params.get('tn')) fields.push({ key: 'Note', value: params.get('tn') || '' });
      return { type: 'upi', label: 'UPI Payment QR', fields };
    } catch {
      return { type: 'text', label: 'Plain Text' };
    }
  }

  // Wi-Fi QR
  if (/^WIFI:/i.test(trimmed)) {
    const ssid = trimmed.match(/S:([^;]*)/i)?.[1] || '';
    const pass = trimmed.match(/P:([^;]*)/i)?.[1] || '';
    const sec = trimmed.match(/T:([^;]*)/i)?.[1] || 'WPA';
    const fields: Array<{ key: string; value: string }> = [];
    if (ssid) fields.push({ key: 'Network (SSID)', value: ssid });
    if (pass) fields.push({ key: 'Password', value: pass });
    fields.push({ key: 'Security', value: sec || 'Open' });
    return { type: 'wifi', label: 'Wi-Fi Network QR', fields };
  }

  // Safe HTTP/HTTPS URL
  if (/^https?:\/\/[^\s]+$/i.test(trimmed)) {
    return { type: 'url', label: 'Website Link', safeUrl: trimmed };
  }

  // Email
  if (/^mailto:/i.test(trimmed) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return { type: 'email', label: 'Email Address' };
  }

  // Phone
  if (/^tel:/i.test(trimmed)) {
    return { type: 'phone', label: 'Phone Number' };
  }

  return { type: 'text', label: 'Text / Barcode Data' };
}

export function QrBarcodeScannerTool() {
  const [activeTab, setActiveTab] = useState<'camera' | 'image'>('camera');
  const [isScanning, setIsScanning] = useState(false);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [torchOn, setTorchOn] = useState(false);
  const [torchSupported, setTorchSupported] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<ScanRecord | null>(null);
  const [history, setHistory] = useState<ScanRecord[]>(loadInitialHistory);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [engineLabel, setEngineLabel] = useState<string>('Universal QR + Barcode');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const detectorRef = useRef<NativeBarcodeDetector | null>(null);
  const lastScanTimeRef = useRef<number>(0);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsScanning(false);
    setTorchOn(false);
    setTorchSupported(false);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  const recordScan = useCallback((rawValue: string, format: string) => {
    const clean = rawValue.trim();
    if (!clean) return;
    const record: ScanRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      rawValue: clean,
      format: format.toUpperCase(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setLastResult(record);
    setHistory((prev) => {
      const deduped = prev.filter((item) => item.rawValue !== clean);
      const next = [record, ...deduped].slice(0, 10);
      try {
        window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const initNativeDetector = useCallback(() => {
    if (detectorRef.current) return detectorRef.current;
    const WinBarcodeDetector = (
      window as unknown as {
        BarcodeDetector?: new (options?: { formats: string[] }) => NativeBarcodeDetector;
      }
    ).BarcodeDetector;
    if (WinBarcodeDetector) {
      try {
        detectorRef.current = new WinBarcodeDetector({
          formats: [
            'qr_code',
            'ean_13',
            'ean_8',
            'upc_a',
            'upc_e',
            'code_128',
            'code_39',
            'itf',
            'data_matrix',
            'pdf417',
          ],
        });
        setEngineLabel('Native Barcode + QR Engine');
        return detectorRef.current;
      } catch {
        // Fallback to jsQR
      }
    }
    setEngineLabel('jsQR Universal Engine');
    return null;
  }, []);

  const decodeCanvasFrame = useCallback(
    async (canvas: HTMLCanvasElement): Promise<{ rawValue: string; format: string } | null> => {
      const detector = initNativeDetector();
      if (detector) {
        try {
          const results = await detector.detect(canvas);
          if (results && results.length > 0 && results[0].rawValue) {
            return {
              rawValue: results[0].rawValue,
              format: results[0].format || 'BARCODE',
            };
          }
        } catch {
          // Continue to jsQR fallback
        }
      }

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const qr = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: 'attemptBoth',
      });
      if (qr && qr.data) {
        return { rawValue: qr.data, format: 'QR_CODE' };
      }
      return null;
    },
    [initNativeDetector]
  );

  const startCamera = useCallback(
    async (preferredFacing: 'environment' | 'user' = facingMode) => {
      stopCamera();
      setErrorMsg(null);

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setErrorMsg(
          'Live camera access is not available in this browser context. Switch to "Upload QR Image" tab to scan screenshots or photos instantly.'
        );
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: preferredFacing },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });

        streamRef.current = stream;
        const video = videoRef.current;
        if (!video) return;

        video.srcObject = stream;
        await video.play();
        setIsScanning(true);

        // Check torch capability
        const track = stream.getVideoTracks()[0];
        if (track && typeof track.getCapabilities === 'function') {
          const caps = track.getCapabilities() as MediaTrackCapabilities & { torch?: boolean };
          setTorchSupported(Boolean(caps.torch));
        }

        const scanLoop = async () => {
          if (!streamRef.current || !videoRef.current || !canvasRef.current) return;
          const v = videoRef.current;
          const now = Date.now();

          if (v.readyState === v.HAVE_ENOUGH_DATA && now - lastScanTimeRef.current >= 180) {
            lastScanTimeRef.current = now;
            const c = canvasRef.current;
            const w = Math.min(720, v.videoWidth || 640);
            const h = Math.round((w / (v.videoWidth || 640)) * (v.videoHeight || 480));
            c.width = w;
            c.height = h;
            const ctx = c.getContext('2d', { willReadFrequently: true });
            if (ctx) {
              ctx.drawImage(v, 0, 0, w, h);
              const found = await decodeCanvasFrame(c);
              if (found) {
                recordScan(found.rawValue, found.format);
                stopCamera();
                return;
              }
            }
          }

          rafRef.current = requestAnimationFrame(scanLoop);
        };

        rafRef.current = requestAnimationFrame(scanLoop);
      } catch {
        setErrorMsg(
          'Camera permission was denied or no camera was detected. Please allow camera access in browser settings or use the "Upload QR Image" tab.'
        );
        stopCamera();
      }
    },
    [facingMode, stopCamera, decodeCanvasFrame, recordScan]
  );

  const toggleCameraFacing = () => {
    const next = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(next);
    if (isScanning) {
      startCamera(next);
    }
  };

  const toggleTorch = async () => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track) return;
    const next = !torchOn;
    try {
      await track.applyConstraints({
        advanced: [{ torch: next } as MediaTrackConstraintSet],
      });
      setTorchOn(next);
    } catch {
      // Torch not supported on this device
    }
  };

  const handleImageUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a valid image file (JPG, PNG, WebP).');
      return;
    }
    setErrorMsg(null);
    const readerUrl = URL.createObjectURL(file);
    setImagePreviewUrl(readerUrl);

    const img = new Image();
    img.onload = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const maxDim = 1400;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const found = await decodeCanvasFrame(canvas);
      if (found) {
        recordScan(found.rawValue, found.format);
      } else {
        setErrorMsg(
          'No QR code or barcode could be detected in this image. Make sure the code is crisp, well-lit, and not cropped.'
        );
      }
    };
    img.onerror = () => {
      setErrorMsg('Could not read this image file. Please upload a JPG, PNG, or WebP screenshot.');
    };
    img.src = readerUrl;
  };

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopiedId(id);
        window.setTimeout(() => setCopiedId(null), 1800);
      } catch {
        // Clipboard blocked
      }
    }
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      window.localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const parsedResult = lastResult ? parseScannedPayload(lastResult.rawValue) : null;

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      {/* Hidden offscreen canvas for frame decoding */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Top Mode Switcher */}
      <div className="p-3 sm:p-4 bg-slate-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-[6px] bg-gray-200/70 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('camera')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'camera'
                ? 'bg-white text-[#414FA8] shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Camera className="h-3.5 w-3.5" />
            Live Camera Scan
          </button>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              setActiveTab('image');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'image'
                ? 'bg-white text-[#414FA8] shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Upload className="h-3.5 w-3.5" />
            Scan Image / Screenshot
          </button>
        </div>

        <span className="text-[11px] font-semibold text-gray-500 bg-white px-2.5 py-1 rounded border border-gray-200">
          {engineLabel}
        </span>
      </div>

      {/* Scanner Body */}
      <div className="p-5 sm:p-6 space-y-5">
        {activeTab === 'camera' ? (
          <div className="space-y-4">
            <div className="relative w-full max-w-xl mx-auto aspect-[4/3] sm:aspect-video bg-slate-950 rounded-[8px] overflow-hidden border border-slate-800 flex items-center justify-center">
              <video
                ref={videoRef}
                playsInline
                muted
                className={`w-full h-full object-cover ${isScanning ? 'block' : 'hidden'}`}
              />

              {isScanning ? (
                /* Viewfinder Frame Overlay */
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-52 h-52 sm:w-60 sm:h-60 border-2 border-emerald-400/90 rounded-lg relative shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]">
                    <div className="absolute inset-x-2 top-1/2 h-0.5 bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
                  </div>
                </div>
              ) : (
                <div className="text-center p-6 space-y-3">
                  <div className="h-14 w-14 mx-auto rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center">
                    <QrCode className="h-7 w-7" />
                  </div>
                  <p className="text-sm font-bold text-white">Ready to Scan QR or Barcode</p>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    Point your phone or webcam at any UPI QR, Wi-Fi QR, website code, or product barcode.
                  </p>
                  <button
                    type="button"
                    onClick={() => startCamera(facingMode)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[#414FA8] hover:bg-[#35408D] text-white text-xs sm:text-sm font-bold shadow cursor-pointer"
                  >
                    <Camera className="h-4 w-4" />
                    Start Live Camera Scanner
                  </button>
                </div>
              )}
            </div>

            {/* Camera Controls */}
            {isScanning && (
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={stopCamera}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                >
                  <StopCircle className="h-3.5 w-3.5" />
                  Stop Camera
                </button>
                <button
                  type="button"
                  onClick={toggleCameraFacing}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Switch Camera ({facingMode === 'environment' ? 'Back' : 'Front'})
                </button>
                {torchSupported && (
                  <button
                    type="button"
                    onClick={toggleTorch}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-semibold cursor-pointer ${
                      torchOn
                        ? 'bg-amber-400 text-amber-950'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                    }`}
                  >
                    <Flashlight className="h-3.5 w-3.5" />
                    {torchOn ? 'Flash On' : 'Flash Off'}
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Upload QR / Screenshot Image Mode */
          <div className="max-w-xl mx-auto space-y-4">
            <label className="block border-2 border-dashed border-gray-300 hover:border-[#414FA8] bg-gray-50 hover:bg-[#EEF1FB]/40 rounded-[8px] p-8 text-center cursor-pointer transition-colors">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload(file);
                }}
              />
              <Upload className="h-9 w-9 text-[#414FA8] mx-auto mb-2.5" />
              <p className="text-sm font-bold text-gray-900">
                Upload QR Code Photo or Screenshot
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Supports JPG, PNG, WebP screenshots (UPI QR, Wi-Fi QR, Ticket QR, Product Barcodes)
              </p>
            </label>

            {imagePreviewUrl && (
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imagePreviewUrl}
                  alt="Uploaded QR code preview"
                  className="max-h-52 rounded border border-gray-200 object-contain"
                />
              </div>
            )}
          </div>
        )}

        {/* Error Message */}
        {errorMsg && (
          <div className="max-w-xl mx-auto p-3.5 rounded-[6px] bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Latest Decoded Result Card */}
        {lastResult && parsedResult && (
          <div className="max-w-xl mx-auto p-4 sm:p-5 rounded-[8px] bg-emerald-50/70 border border-emerald-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                {parsedResult.type === 'upi' ? (
                  <IndianRupee className="h-4 w-4 text-emerald-700" />
                ) : parsedResult.type === 'wifi' ? (
                  <Wifi className="h-4 w-4 text-emerald-700" />
                ) : (
                  <FileText className="h-4 w-4 text-emerald-700" />
                )}
                Decoded {parsedResult.label}
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white text-emerald-800 border border-emerald-200">
                {lastResult.format}
              </span>
            </div>

            {parsedResult.fields && parsedResult.fields.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {parsedResult.fields.map((field) => (
                  <div
                    key={field.key}
                    className="p-2.5 rounded bg-white border border-emerald-200 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase font-bold text-gray-500 block">
                        {field.key}
                      </span>
                      <span className="text-xs font-bold text-gray-900 break-all">
                        {field.value}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(field.value, `field-${field.key}`)}
                      className="p-1.5 rounded hover:bg-gray-100 text-gray-600 shrink-0 cursor-pointer"
                      title={`Copy ${field.key}`}
                    >
                      {copiedId === `field-${field.key}` ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="p-3 rounded bg-white border border-emerald-200 font-mono text-xs text-gray-800 break-all">
              {lastResult.rawValue}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy(lastResult.rawValue, 'main')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#414FA8] hover:bg-[#35408D] text-white text-xs font-bold cursor-pointer"
              >
                {copiedId === 'main' ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Result
                  </>
                )}
              </button>

              {parsedResult.safeUrl && (
                <a
                  href={parsedResult.safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Website Link
                </a>
              )}

              {activeTab === 'camera' && !isScanning && (
                <button
                  type="button"
                  onClick={() => startCamera(facingMode)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 text-xs font-semibold cursor-pointer"
                >
                  <Camera className="h-3.5 w-3.5" />
                  Scan Another
                </button>
              )}
            </div>
          </div>
        )}

        {/* Recent Local Scan History */}
        {history.length > 0 && (
          <div className="max-w-xl mx-auto pt-2 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#414FA8]" />
                Recent Scans (Saved Locally on Your Device)
              </span>
              <button
                type="button"
                onClick={clearHistory}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
              >
                <Trash2 className="h-3 w-3" />
                Clear
              </button>
            </div>
            <div className="divide-y divide-gray-100 border border-gray-200 rounded-[6px] overflow-hidden">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 bg-white hover:bg-gray-50 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-gray-800 truncate">{item.rawValue}</p>
                    <p className="text-[10px] text-gray-400">
                      {item.format} • {item.timestamp}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.rawValue, item.id)}
                    className="p-1.5 rounded border border-gray-200 bg-white hover:bg-gray-100 text-gray-600 shrink-0 cursor-pointer"
                    title="Copy scanned text"
                  >
                    {copiedId === item.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Share Strip */}
        <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Scan QR codes &amp; barcodes with zero app installation:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/qr-barcode-scanner"
            title="Online QR Code & Barcode Scanner (Camera & Screenshot)"
            message="Scan any QR code, UPI QR, Wi-Fi QR, or barcode right in your browser (even from screenshots):"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
