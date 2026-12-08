'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Camera,
  Maximize2,
  Minimize2,
  FlipHorizontal,
  Sun,
  Pause,
  Play,
  Download,
  StopCircle,
  AlertCircle,
} from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

export function MirrorModeTool() {
  const [active, setActive] = useState(false);
  const [mirrored, setMirrored] = useState(true);
  const [zoom, setZoom] = useState<number>(1);
  const [lightFrame, setLightFrame] = useState<boolean>(true);
  const [frozen, setFrozen] = useState<boolean>(false);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopMirror = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setActive(false);
    setFrozen(false);
    setFullscreen(false);
  }, []);

  useEffect(() => {
    return () => {
      stopMirror();
    };
  }, [stopMirror]);

  const startMirror = async () => {
    stopMirror();
    setErrorMsg(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg('Camera access is not supported in this browser.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setActive(true);
    } catch {
      setErrorMsg(
        'Front camera permission was denied or no webcam was found. Please allow camera access in your browser.'
      );
      stopMirror();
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

  const captureSnapshot = () => {
    const v = videoRef.current;
    if (!v || !active) return;
    const canvas = document.createElement('canvas');
    canvas.width = v.videoWidth || 1280;
    canvas.height = v.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (mirrored) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
    const link = document.createElement('a');
    link.download = `sizesnap-mirror-snap-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      className={
        fullscreen
          ? 'fixed inset-0 z-[100] bg-black flex flex-col'
          : 'bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden'
      }
    >
      {/* Controls Bar */}
      <div
        className={`p-3.5 sm:p-4 border-b flex flex-wrap items-center justify-between gap-2 ${
          fullscreen ? 'bg-slate-900/95 border-slate-800 text-white' : 'bg-slate-50 border-gray-200'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          {!active ? (
            <button
              type="button"
              onClick={startMirror}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#414FA8] hover:bg-[#35408D] text-white text-xs font-bold cursor-pointer"
            >
              <Camera className="h-3.5 w-3.5" />
              Open HD Mirror
            </button>
          ) : (
            <button
              type="button"
              onClick={stopMirror}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
            >
              <StopCircle className="h-3.5 w-3.5" />
              Close Mirror
            </button>
          )}

          <button
            type="button"
            onClick={() => setMirrored((m) => !m)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded bg-white border border-gray-300 text-gray-800 text-xs font-semibold hover:bg-gray-50 cursor-pointer"
          >
            <FlipHorizontal className="h-3.5 w-3.5 text-[#414FA8]" />
            {mirrored ? 'Mirrored' : 'True View'}
          </button>

          <button
            type="button"
            onClick={() => setLightFrame((l) => !l)}
            className={`inline-flex items-center gap-1 px-3 py-2 rounded border text-xs font-bold cursor-pointer ${
              lightFrame
                ? 'bg-amber-100 border-amber-300 text-amber-900'
                : 'bg-white border-gray-300 text-gray-700'
            }`}
          >
            <Sun className="h-3.5 w-3.5" />
            Glow Frame
          </button>

          {active && (
            <>
              <button
                type="button"
                onClick={toggleFreeze}
                className="inline-flex items-center gap-1 px-3 py-2 rounded bg-white border border-gray-300 text-gray-800 text-xs font-semibold hover:bg-gray-50 cursor-pointer"
              >
                {frozen ? <Play className="h-3.5 w-3.5 text-emerald-600" /> : <Pause className="h-3.5 w-3.5" />}
                {frozen ? 'Unfreeze' : 'Freeze'}
              </button>
              <button
                type="button"
                onClick={captureSnapshot}
                className="inline-flex items-center gap-1 px-3 py-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Save Photo
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setFullscreen((f) => !f)}
          className="inline-flex items-center gap-1 px-3 py-2 rounded bg-[#414FA8] hover:bg-[#35408D] text-white text-xs font-bold cursor-pointer"
        >
          {fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          {fullscreen ? 'Exit' : 'Fullscreen'}
        </button>
      </div>

      {/* Mirror Viewport */}
      <div className={fullscreen ? 'flex-1 p-2 sm:p-4 flex flex-col' : 'p-4 sm:p-6 space-y-4'}>
        <div
          className={`relative w-full overflow-hidden rounded-[10px] bg-slate-950 flex items-center justify-center transition-all ${
            fullscreen ? 'flex-1' : 'aspect-[4/3] sm:aspect-video max-w-2xl mx-auto'
          }`}
          style={{
            border: lightFrame ? '16px solid #FFF7E6' : '2px solid #1E293B',
            boxShadow: lightFrame ? 'inset 0 0 40px rgba(255,247,230,0.65)' : undefined,
          }}
        >
          <video
            ref={videoRef}
            playsInline
            muted
            className={`w-full h-full object-cover transition-transform duration-150 ${
              active ? 'block' : 'hidden'
            }`}
            style={{
              transform: `${mirrored ? 'scaleX(-1)' : ''} scale(${zoom})`,
            }}
          />

          {!active && (
            <div className="text-center p-6 space-y-3">
              <Camera className="h-11 w-11 text-indigo-300 mx-auto" />
              <p className="text-sm font-bold text-white">Online HD Pocket Mirror</p>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                Check your hair, makeup, glasses, or appearance before video calls—100% private, zero video ever recorded or uploaded.
              </p>
              <button
                type="button"
                onClick={startMirror}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[#6366F1] hover:bg-[#4F46E5] text-white text-xs font-bold cursor-pointer"
              >
                <Camera className="h-4 w-4" />
                Turn On Front Camera Mirror
              </button>
            </div>
          )}
        </div>

        {/* Zoom Control */}
        <div className="max-w-2xl mx-auto w-full flex items-center gap-3 text-xs">
          <span className="font-bold text-gray-700 whitespace-nowrap">Mirror Zoom:</span>
          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="flex-1 accent-[#414FA8] cursor-pointer"
          />
          <span className="font-mono font-bold text-[#414FA8] w-10 text-right">{zoom.toFixed(1)}x</span>
        </div>

        {errorMsg && (
          <div className="max-w-2xl mx-auto p-3 rounded bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {!fullscreen && (
          <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-gray-500">
              Instant pocket mirror with warm face-lighting border right in your browser:
            </span>
            <WhatsAppShareButton
              url="https://www.sizesnap.in/tools/mirror-mode"
              title="Online Pocket Mirror (Front Camera Fullscreen)"
              message="Turn your phone or laptop screen into an HD pocket mirror with built-in light frame:"
              showCopyLink
            />
          </div>
        )}
      </div>
    </div>
  );
}
