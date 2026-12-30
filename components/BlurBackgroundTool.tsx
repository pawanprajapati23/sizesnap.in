'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Loader2, AlertCircle } from 'lucide-react';

export function BlurBackgroundTool() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [blurAmount, setBlurAmount] = useState(10);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const origImgRef = useRef<HTMLImageElement | null>(null);
  const maskImgRef = useRef<HTMLImageElement | null>(null);
  const imageUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (imageUrlRef.current) {
        URL.revokeObjectURL(imageUrlRef.current);
      }
    };
  }, []);

  const clearImageUrl = () => {
    if (imageUrlRef.current) {
      URL.revokeObjectURL(imageUrlRef.current);
      imageUrlRef.current = null;
    }
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a valid image file (JPG, PNG, or WebP).');
      return;
    }
    clearImageUrl();
    const url = URL.createObjectURL(file);
    imageUrlRef.current = url;
    setErrorMsg(null);
    setImage(url);
    setResult(null);
    origImgRef.current = null;
    maskImgRef.current = null;
  };

  const applyBlur = (orig: HTMLImageElement, mask: HTMLImageElement, blur: number) => {
    if (!canvasRef.current) return;
    const cvs = canvasRef.current;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;

    cvs.width = orig.naturalWidth || orig.width;
    cvs.height = orig.naturalHeight || orig.height;

    ctx.filter = `blur(${blur}px)`;
    ctx.drawImage(orig, 0, 0, cvs.width, cvs.height);

    ctx.filter = 'none';
    ctx.drawImage(mask, 0, 0, cvs.width, cvs.height);

    setResult(cvs.toDataURL('image/jpeg', 0.9));
  };

  const processImage = async () => {
    if (!image) return;
    setIsProcessing(true);
    setProgress(10);
    setErrorMsg(null);
    let maskUrl: string | null = null;
    try {
      const { removeBackground } = await import('@imgly/background-removal');
      const blob = await removeBackground(image, {
        progress: (_key, current, total) => {
          if (total > 0) setProgress(Math.round((current / total) * 100));
        }
      });

      maskUrl = URL.createObjectURL(blob);

      const orig = new Image();
      const mask = new Image();

      await Promise.all([
        new Promise<void>((resolve, reject) => {
          orig.onload = () => resolve();
          orig.onerror = () => reject(new Error('Failed to load original image.'));
          orig.src = image;
        }),
        new Promise<void>((resolve, reject) => {
          mask.onload = () => resolve();
          mask.onerror = () => reject(new Error('Failed to load cutout mask.'));
          mask.src = maskUrl!;
        })
      ]);

      origImgRef.current = orig;
      maskImgRef.current = mask;

      applyBlur(orig, mask, blurAmount);
    } catch (error) {
      console.error(error);
      setErrorMsg(error instanceof Error ? error.message : 'Failed to process image. Please try another photo.');
    } finally {
      if (maskUrl) URL.revokeObjectURL(maskUrl);
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (origImgRef.current && maskImgRef.current) {
      applyBlur(origImgRef.current, maskImgRef.current, blurAmount);
    }
  }, [blurAmount]);

  return (
    <div className="w-full space-y-4 text-center">
      <canvas ref={canvasRef} className="hidden" />
      {errorMsg && (
        <div className="flex items-center justify-center gap-2 p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
      {!image ? (
        <div className="border-2 border-dashed border-[#9AA3C8] rounded-md p-10 bg-[#FAFAFC]">
          <input type="file" accept="image/*" onChange={handleUpload} className="hidden" id="upload-blur" />
          <label htmlFor="upload-blur" className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 bg-[#414FA8] text-white text-sm font-semibold rounded shadow-sm hover:bg-[#343f88]">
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
              <div className="w-full max-w-sm rounded border shadow-sm bg-gray-50 overflow-hidden relative">
                <span className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">Blurred Background</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={result} alt="Blurred Background photo" className="w-full h-auto" />
              </div>
            )}
          </div>

          {result && (
            <div className="max-w-md mx-auto p-4 bg-gray-50 rounded border">
              <label className="block text-sm font-bold mb-2">Blur Intensity: {blurAmount}px</label>
              <input type="range" min="1" max="40" value={blurAmount} onChange={e => setBlurAmount(Number(e.target.value))} className="w-full" />
            </div>
          )}

          {!result && !isProcessing && (
            <button onClick={processImage} className="px-6 py-3 bg-[#414FA8] text-white font-bold rounded">
              Detect Subject &amp; Blur Background
            </button>
          )}

          {isProcessing && (
            <div className="py-4 space-y-2">
              <div className="flex justify-center items-center gap-2 text-[#414FA8] font-semibold"><Loader2 className="animate-spin w-5 h-5" /> AI Processing ({progress}%)</div>
            </div>
          )}

          {result && (
            <div className="flex justify-center gap-3 mt-4">
              <button
                onClick={() => {
                  clearImageUrl();
                  setImage(null);
                  setResult(null);
                  setErrorMsg(null);
                  origImgRef.current = null;
                  maskImgRef.current = null;
                }}
                className="px-4 py-2 border rounded"
              >
                Start Over
              </button>
              <a href={result} download="blur-bg.jpg" className="px-4 py-2 bg-emerald-600 text-white font-bold rounded flex items-center gap-2"><Download className="w-4 h-4" /> Download Result</a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
