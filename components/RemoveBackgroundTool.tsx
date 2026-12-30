'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Loader2, AlertCircle } from 'lucide-react';

export function RemoveBackgroundTool() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const imageUrlRef = useRef<string | null>(null);
  const resultUrlRef = useRef<string | null>(null);

  const revokeImage = () => {
    if (imageUrlRef.current) {
      URL.revokeObjectURL(imageUrlRef.current);
      imageUrlRef.current = null;
    }
  };

  const revokeResult = () => {
    if (resultUrlRef.current) {
      URL.revokeObjectURL(resultUrlRef.current);
      resultUrlRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      revokeImage();
      revokeResult();
    };
  }, []);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    revokeImage();
    revokeResult();
    const url = URL.createObjectURL(file);
    imageUrlRef.current = url;
    setErrorMsg(null);
    setImage(url);
    setResult(null);
  };

  const processImage = async () => {
    if (!image) return;
    setIsProcessing(true);
    setProgress(10);
    setErrorMsg(null);
    try {
      const { removeBackground } = await import('@imgly/background-removal');
      const blob = await removeBackground(image, {
        progress: (_key, current, total) => {
          if (total > 0) setProgress(Math.round((current / total) * 100));
        }
      });
      revokeResult();
      const url = URL.createObjectURL(blob);
      resultUrlRef.current = url;
      setResult(url);
    } catch (error) {
      console.error(error);
      setErrorMsg('Failed to process image. Make sure your browser supports WebAssembly.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full space-y-4 text-center">
      {errorMsg && (
        <div className="flex items-center justify-center gap-2 p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
      {!image ? (
        <div className="border-2 border-dashed border-[#9AA3C8] rounded-md p-10 bg-[#FAFAFC]">
          <input type="file" accept="image/*" onChange={handleUpload} className="hidden" id="upload-bg" />
          <label htmlFor="upload-bg" className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 bg-[#414FA8] text-white text-sm font-semibold rounded shadow-sm hover:bg-[#343f88]">
            <Upload className="h-4 w-4" /> Upload Photo
          </label>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <div className="w-full max-w-sm rounded border shadow-sm bg-gray-50 overflow-hidden relative">
              <span className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">Original</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="Original photo" className="w-full h-auto" />
            </div>

            {result && (
              <div className="w-full max-w-sm rounded border shadow-sm pattern-checkerboard overflow-hidden relative" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%, #ccc), repeating-linear-gradient(45deg, #ccc 25%, #eee 25%, #eee 75%, #ccc 75%, #ccc)', backgroundPosition: '0 0, 10px 10px', backgroundSize: '20px 20px' }}>
                <span className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded z-10">Removed Background</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={result} alt="Removed Background photo" className="w-full h-auto relative z-0" />
              </div>
            )}
          </div>

          {!result && !isProcessing && (
            <button onClick={processImage} className="px-6 py-3 bg-[#414FA8] text-white font-bold rounded">
              Remove Background
            </button>
          )}

          {isProcessing && (
            <div className="py-4 space-y-2">
              <div className="flex justify-center items-center gap-2 text-[#414FA8] font-semibold"><Loader2 className="animate-spin w-5 h-5" /> AI Processing ({progress}%)</div>
              <p className="text-xs text-gray-500">First-time load downloads the AI model locally (takes a few seconds).</p>
            </div>
          )}

          {result && (
            <div className="flex justify-center gap-3">
              <button
                onClick={() => {
                  revokeImage();
                  revokeResult();
                  setImage(null);
                  setResult(null);
                  setErrorMsg(null);
                }}
                className="px-4 py-2 border rounded"
              >
                Start Over
              </button>
              <a href={result} download="no-bg.png" className="px-4 py-2 bg-emerald-600 text-white font-bold rounded flex items-center gap-2"><Download className="w-4 h-4" /> Download PNG</a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
