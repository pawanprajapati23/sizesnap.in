'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  ZoomIn,
  Flashlight,
  Pause,
  Play,
  Download,
  StopCircle,
  Contrast,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

type VisionFilter = 'normal' | 'contrast' | 'inverted' | 'grayscale';

const FILTER_CSS: Record<VisionFilter, string> = {
  normal: 'none',
  contrast: 'contrast(1.65) brightness(1.1) saturate(1.1)',
  inverted: 'invert(1) contrast(1.4)',
  grayscale: 'grayscale(1) contrast(1.6)',
};

export function MagnifyingGlassTool() {
  const [active, setActive] = useState(false);
  const [zoom, setZoom] = useState<number>(2.5);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [torchOn, setTorchOn] = useState(false);
  const [torchSupported, setTorchSupported] = useState(false);
  const [filter, setFilter] = useState<VisionFilter>('normal');
  const [frozen, setFrozen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hwZoomRange, setHwZoomRange] = useState<{ min: number; max: number } | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setHwZoomRange(null);
    setActive(false);
    setTorchOn(false);
    setTorchSupported(false);
    setFrozen(false);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const applyHardwareZoom = useCallback(async (val: number, range: { min: number; max: number } | null) => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track || !range) return;
    const clamped = Math.max(range.min, Math.min(range.max, val));
    try {
      await track.applyConstraints({
        advanced: [{ zoom: clamped } as MediaTrackConstraintSet],
      });
    } catch {
      // Fallback to CSS digital zoom seamlessly
    }
  }, []);

  const startCamera = useCallback(
    async (preferredFacing: 'environment' | 'user' = facingMode) => {
      stopCamera();
      setErrorMsg(null);

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setErrorMsg('Camera access is not supported in this browser.');
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: preferredFacing },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          },
          audio: false,
        });

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        const track = stream.getVideoTracks()[0];
        if (track && typeof track.getCapabilities === 'function') {
          const caps = track.getCapabilities() as MediaTrackCapabilities & {
            torch?: boolean;
            zoom?: { min: number; max: number };
          };
          setTorchSupported(Boolean(caps.torch));
          if (caps.zoom && caps.zoom.max > caps.zoom.min) {
            setHwZoomRange({ min: caps.zoom.min, max: caps.zoom.max });
          }
        }

        setActive(true);
      } catch {
        setErrorMsg(
          'Camera permission was denied or rear camera is unavailable. Allow camera access in browser settings to use the magnifier.'
        );
        stopCamera();
      }
    },
    [facingMode, stopCamera]
  );

  const handleZoomChange = (nextVal: number) => {
    setZoom(nextVal);
    applyHardwareZoom(nextVal, hwZoomRange);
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
      // Torch unsupported
    }
  };

  const toggleFreeze = () => {
    const v = videoRef.current;
    if (!v || !active) return;
    if (frozen) {
      v.play().catch(() => {});
      setFrozen(false);
    } else {
      v.pause();
      setFrozen(true);
    }
  };

  const saveMagnifiedShot = () => {
    const v = videoRef.current;
    if (!v || !active) return;
    const w = v.videoWidth || 1280;
    const h = v.videoHeight || 720;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cropW = w / zoom;
    const cropH = h / zoom;
    const sx = (w - cropW) / 2;
    const sy = (h - cropH) / 2;
    ctx.filter = FILTER_CSS[filter];
    ctx.drawImage(v, sx, sy, cropW, cropH, 0, 0, w, h);

    const link = document.createElement('a');
    link.download = `sizesnap-magnified-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // If hardware zoom is already active, scale remaining digital zoom cleanly
  const cssZoomScale = hwZoomRange
    ? Math.max(1, zoom / hwZoomRange.max)
    : zoom;

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      {/* Top Toolbar */}
      <div className="p-3.5 sm:p-4 bg-slate-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {!active ? (
            <button
              type="button"
              onClick={() => startCamera(facingMode)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#414FA8] hover:bg-[#35408D] text-white text-xs font-bold cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              Start Magnifying Glass
            </button>
          ) : (
            <button
              type="button"
              onClick={stopCamera}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
            >
              <StopCircle className="h-3.5 w-3.5" />
              Stop Camera
            </button>
          )}

          {active && (
            <>
              <button
                type="button"
                onClick={toggleFreeze}
                className="inline-flex items-center gap-1 px-3 py-2 rounded bg-white border border-gray-300 text-gray-800 text-xs font-semibold hover:bg-gray-50 cursor-pointer"
              >
                {frozen ? <Play className="h-3.5 w-3.5 text-emerald-600" /> : <Pause className="h-3.5 w-3.5" />}
                {frozen ? 'Unfreeze Text' : 'Freeze Frame'}
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = facingMode === 'environment' ? 'user' : 'environment';
                  setFacingMode(next);
                  startCamera(next);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded bg-white border border-gray-300 text-gray-800 text-xs font-semibold hover:bg-gray-50 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Flip Cam
              </button>

              {torchSupported && (
                <button
                  type="button"
                  onClick={toggleTorch}
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded text-xs font-bold cursor-pointer ${
                    torchOn
                      ? 'bg-amber-400 text-amber-950'
                      : 'bg-white border border-gray-300 text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <Flashlight className="h-3.5 w-3.5" />
                  {torchOn ? 'Flash On' : 'Flashlight'}
                </button>
              )}

              <button
                type="button"
                onClick={saveMagnifiedShot}
                className="inline-flex items-center gap-1 px-3 py-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Save Shot
              </button>
            </>
          )}
        </div>

        <span className="text-xs font-mono font-bold text-[#414FA8] bg-white px-2.5 py-1 rounded border border-gray-200">
          {zoom.toFixed(1)}x Zoom
        </span>
      </div>

      {/* Magnifier Viewport */}
      <div className="p-4 sm:p-6 space-y-5">
        <div className="relative w-full max-w-2xl mx-auto aspect-[4/3] sm:aspect-video rounded-[8px] bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center">
          <video
            ref={videoRef}
            playsInline
            muted
            className={`w-full h-full object-cover transition-transform duration-100 ${
              active ? 'block' : 'hidden'
            }`}
            style={{
              transform: `scale(${cssZoomScale})`,
              filter: FILTER_CSS[filter],
            }}
          />

          {active && (
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/65 text-white text-[11px] font-mono">
              {zoom.toFixed(1)}x {frozen ? '• FROZEN' : '• LIVE'}
            </div>
          )}

          {!active && (
            <div className="text-center p-6 space-y-3">
              <ZoomIn className="h-11 w-11 text-sky-300 mx-auto" />
              <p className="text-sm font-bold text-white">Camera Magnifying Glass (Up to 8x)</p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Read tiny medicine labels, serial numbers, expiry dates, and fine print clearly with live zoom, freeze frame, flashlight, and high-contrast reading filters.
              </p>
              <button
                type="button"
                onClick={() => startCamera(facingMode)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[#6366F1] hover:bg-[#4F46E5] text-white text-xs font-bold cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" />
                Open Magnifying Glass
              </button>
            </div>
          )}
        </div>

        {/* Zoom Slider + Reading Contrast Filters */}
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-gray-800">
              <span>Magnification Level</span>
              <span className="font-mono text-[#414FA8]">{zoom.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              step={0.1}
              value={zoom}
              onChange={(e) => handleZoomChange(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5">
              {[1, 2, 3, 5, 8].map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => handleZoomChange(z)}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                    Math.abs(zoom - z) < 0.15
                      ? 'bg-[#414FA8] text-white border-[#414FA8]'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {z}x
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-gray-700 flex items-center gap-1 mr-1">
              <Contrast className="h-3.5 w-3.5 text-[#414FA8]" />
              Reading Filter:
            </span>
            {(
              [
                { id: 'normal', label: 'Normal' },
                { id: 'contrast', label: 'High Contrast' },
                { id: 'grayscale', label: 'Sharp B&W' },
                { id: 'inverted', label: 'Inverted Night' },
              ] as Array<{ id: VisionFilter; label: string }>
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded text-xs font-bold border cursor-pointer ${
                  filter === f.id
                    ? 'bg-[#414FA8] text-white border-[#414FA8]'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {errorMsg && (
          <div className="max-w-2xl mx-auto p-3 rounded bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Helpful for reading medicine bottles, small ingredients, and electronic serial codes:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/magnifying-glass"
            title="Online Magnifying Glass (8x Camera Zoom + Flashlight)"
            message="Zoom up to 8x on tiny text & medicine labels using your phone camera right in the browser:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
