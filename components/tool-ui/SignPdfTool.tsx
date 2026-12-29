'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { getPdfJs, getPdfCMapConfig } from '@/lib/pdfjs';
import { formatBytes } from '@/lib/format-utils';
import { trackDownload } from '@/lib/firebase';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';
import {
  Upload,
  PenTool,
  Type,
  Image as ImageIcon,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Trash2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Move,
} from 'lucide-react';

type SignTab = 'draw' | 'type' | 'upload';

interface PdfDocInfo {
  file: File;
  bytes: Uint8Array;
  name: string;
  size: number;
  pageCount: number;
}

const INK_COLORS = [
  { id: 'black', label: 'Black Ink', hex: '#111827' },
  { id: 'navy', label: 'Official Blue', hex: '#1E3A8A' },
  { id: 'blue', label: 'Ballpoint Blue', hex: '#2563EB' },
];

const TYPE_STYLES = [
  { id: 'cursive', label: 'Handwritten Script', font: 'italic 44px Georgia, "Times New Roman", serif' },
  { id: 'serif', label: 'Classic Formal', font: 'italic bold 40px "Times New Roman", serif' },
  { id: 'clean', label: 'Modern Clean', font: '600 38px system-ui, -apple-system, sans-serif' },
];

export function SignPdfTool() {
  const [pdfInfo, setPdfInfo] = useState<PdfDocInfo | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagePreviewUrl, setPagePreviewUrl] = useState<string | null>(null);
  const [pageAspect, setPageAspect] = useState<number>(1.414); // height / width
  const [isRenderingPreview, setIsRenderingPreview] = useState(false);

  // Signature creation
  const [signTab, setSignTab] = useState<SignTab>('draw');
  const [inkColor, setInkColor] = useState('#1E3A8A');
  const [penWidth, setPenWidth] = useState(3);
  const [hasDrawn, setHasDrawn] = useState(false);

  const [typedName, setTypedName] = useState('');
  const [typeStyle, setTypeStyle] = useState(TYPE_STYLES[0].id);

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [removePaperBg, setRemovePaperBg] = useState(true);

  // Final signature transparent PNG data URL
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
  const [sigAspect, setSigAspect] = useState<number>(0.38); // height / width

  // Placement on PDF (normalized 0..1 from top-left)
  const [posX, setPosX] = useState(0.62);
  const [posY, setPosY] = useState(0.8);
  const [sigWidthPct, setSigWidthPct] = useState(24);
  const [applyAllPages, setApplyAllPages] = useState(false);
  const [includeDate, setIncludeDate] = useState(false);
  const [dateLabel, setDateLabel] = useState(() => {
    const d = new Date();
    return `Signed: ${d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}`;
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const sigUploadRef = useRef<HTMLInputElement>(null);
  const drawCanvasRef = useRef<HTMLCanvasElement>(null);
  const previewBoxRef = useRef<HTMLDivElement>(null);
  const isDrawingRef = useRef(false);
  const isDraggingSigRef = useRef(false);
  const urlsRef = useRef<string[]>([]);

  const cleanupUrls = useCallback(() => {
    urlsRef.current.forEach((u) => {
      try {
        URL.revokeObjectURL(u);
      } catch {
        // ignore
      }
    });
    urlsRef.current = [];
  }, []);

  useEffect(() => {
    return () => cleanupUrls();
  }, [cleanupUrls]);

  // Render preview of currently selected PDF page
  const renderPagePreview = useCallback(async (bytes: Uint8Array, pageNumber: number) => {
    setIsRenderingPreview(true);
    try {
      const pdfjs = await getPdfJs();
      const doc = await pdfjs.getDocument({
        data: bytes.slice(0),
        ...getPdfCMapConfig(),
      }).promise;
      const page = await doc.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 1.4 });
      setPageAspect(viewport.height / viewport.width);

      const canvas = document.createElement('canvas');
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        setPagePreviewUrl(canvas.toDataURL('image/jpeg', 0.85));
      }
      await doc.destroy();
    } catch {
      setErrorMsg('Unable to preview PDF page. If encrypted, please unlock it first.');
    } finally {
      setIsRenderingPreview(false);
    }
  }, []);

  const handlePdfUpload = async (file: File) => {
    setErrorMsg(null);
    setResultUrl(null);
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMsg('Please select a valid PDF file (.pdf).');
      return;
    }

    try {
      const buf = await file.arrayBuffer();
      const bytes = new Uint8Array(buf);
      const pdfDoc = await PDFDocument.load(bytes);
      const pageCount = pdfDoc.getPageCount();

      setPdfInfo({
        file,
        bytes,
        name: file.name,
        size: file.size,
        pageCount,
      });
      setCurrentPage(pageCount); // Usually people sign the last page!
      await renderPagePreview(bytes, pageCount);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.toLowerCase().includes('encrypted')) {
        setErrorMsg('This PDF is password-protected. Please unlock it using SizeSnap Unlock PDF before signing.');
      } else {
        setErrorMsg('Could not open PDF. Make sure the file is not corrupted or password-locked.');
      }
    }
  };

  // Switch page preview
  const changePage = async (nextPage: number) => {
    if (!pdfInfo || nextPage < 1 || nextPage > pdfInfo.pageCount) return;
    setCurrentPage(nextPage);
    await renderPagePreview(pdfInfo.bytes, nextPage);
  };

  // Export drawn canvas to transparent PNG
  const exportDrawCanvas = useCallback(() => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    setSignatureDataUrl(canvas.toDataURL('image/png'));
    setSigAspect(canvas.height / canvas.width);
  }, []);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handleDrawStart = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = drawCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const { x, y } = getPointerPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = penWidth;
  };

  const handleDrawMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const ctx = drawCanvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPointerPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasDrawn(true);
  };

  const handleDrawEnd = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    exportDrawCanvas();
  };

  const clearDrawPad = () => {
    const canvas = drawCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setHasDrawn(false);
    setSignatureDataUrl(null);
  };

  // Generate transparent PNG from typed name
  useEffect(() => {
    if (signTab !== 'type') return;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      if (!typedName.trim()) {
        setSignatureDataUrl(null);
        return;
      }
      const canvas = document.createElement('canvas');
      canvas.width = 520;
      canvas.height = 150;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const chosen = TYPE_STYLES.find((s) => s.id === typeStyle) || TYPE_STYLES[0];
      ctx.font = chosen.font;
      ctx.fillStyle = inkColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(typedName.trim(), canvas.width / 2, canvas.height / 2);
      setSignatureDataUrl(canvas.toDataURL('image/png'));
      setSigAspect(canvas.height / canvas.width);
    });
    return () => {
      cancelled = true;
    };
  }, [signTab, typedName, typeStyle, inkColor]);

  // Process uploaded signature image (optional white background removal)
  useEffect(() => {
    if (signTab !== 'upload' || !uploadedFile) return;
    let cancelled = false;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        if (cancelled) return;
        const maxW = 600;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, w, h);

        if (removePaperBg) {
          const imgData = ctx.getImageData(0, 0, w, h);
          const d = imgData.data;
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i];
            const g = d[i + 1];
            const b = d[i + 2];
            const luma = 0.299 * r + 0.587 * g + 0.114 * b;
            if (luma > 205) {
              d[i + 3] = 0;
            } else if (luma > 165) {
              d[i + 3] = Math.round(((205 - luma) / 40) * 255);
            }
          }
          ctx.putImageData(imgData, 0, 0);
        }

        setSignatureDataUrl(canvas.toDataURL('image/png'));
        setSigAspect(h / w);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(uploadedFile);
    return () => {
      cancelled = true;
    };
  }, [signTab, uploadedFile, removePaperBg]);

  // Move signature by clicking/dragging on preview
  const updateSigCoords = (clientX: number, clientY: number) => {
    const box = previewBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const nx = (clientX - rect.left) / rect.width;
    const ny = (clientY - rect.top) / rect.height;
    const halfW = sigWidthPct / 200;
    const halfH = ((sigWidthPct / 100) * sigAspect) / (2 * pageAspect);
    setPosX(Math.min(Math.max(nx - halfW, 0.02), Math.max(0.02, 0.98 - sigWidthPct / 100)));
    setPosY(Math.min(Math.max(ny - halfH, 0.02), 0.92));
  };

  const handleApplySignature = async () => {
    if (!pdfInfo || !signatureDataUrl) {
      setErrorMsg('Please create or upload your signature first.');
      return;
    }

    setErrorMsg(null);
    setIsProcessing(true);

    try {
      const pdfDoc = await PDFDocument.load(pdfInfo.bytes.slice(0));
      const pngBytes = await fetch(signatureDataUrl).then((r) => r.arrayBuffer());
      const embeddedSig = await pdfDoc.embedPng(pngBytes);
      const font = includeDate ? await pdfDoc.embedFont(StandardFonts.Helvetica) : null;

      const pages = pdfDoc.getPages();
      const targetIndices = applyAllPages
        ? pages.map((_, idx) => idx)
        : [Math.min(Math.max(currentPage - 1, 0), pages.length - 1)];

      for (const idx of targetIndices) {
        const page = pages[idx];
        const { width: pW, height: pH } = page.getSize();
        const drawW = (sigWidthPct / 100) * pW;
        const drawH = drawW * (embeddedSig.height / embeddedSig.width);
        const drawX = posX * pW;
        // Convert top-down UI Y to PDF bottom-up Y
        const drawY = Math.max(12, pH - posY * pH - drawH);

        page.drawImage(embeddedSig, {
          x: drawX,
          y: drawY,
          width: drawW,
          height: drawH,
        });

        if (includeDate && font && dateLabel.trim()) {
          page.drawText(dateLabel.trim(), {
            x: drawX,
            y: Math.max(4, drawY - 12),
            size: 9,
            font,
            color: rgb(0.2, 0.2, 0.25),
          });
        }
      }

      const outBytes = await pdfDoc.save();
      const blob = new Blob([outBytes as unknown as BlobPart], { type: 'application/pdf' });
      cleanupUrls();
      const url = URL.createObjectURL(blob);
      urlsRef.current.push(url);
      setResultUrl(url);
      setResultSize(blob.size);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to embed signature into PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!resultUrl || !pdfInfo) return;
    trackDownload('sign-pdf');
    const base = pdfInfo.name.replace(/\.pdf$/i, '');
    const a = document.createElement('a');
    a.href = resultUrl;
    a.download = `${base}-signed-sizesnap.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const resetAll = () => {
    cleanupUrls();
    setPdfInfo(null);
    setPagePreviewUrl(null);
    setResultUrl(null);
    setErrorMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-gray-200 shadow-xs space-y-5">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void handlePdfUpload(f);
        }}
      />
      <input
        ref={sigUploadRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) setUploadedFile(f);
        }}
      />

      {!pdfInfo && (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files?.[0]) void handlePdfUpload(e.dataTransfer.files[0]);
          }}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-[#9AA3C8] hover:border-[#414FA8] bg-[#F8F9FD] hover:bg-[#EEF1FB]/70 rounded-[4px] p-8 sm:p-10 text-center cursor-pointer transition-all"
        >
          <div className="flex flex-col items-center gap-2.5">
            <div className="h-12 w-12 rounded-full bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center">
              <PenTool className="h-6 w-6" />
            </div>
            <p className="text-sm sm:text-base font-bold text-gray-800">
              Drop PDF Document Here to Add Your Signature
            </p>
            <p className="text-xs text-gray-500 max-w-md">
              Draw, type, or upload a paper signature (with automatic white background removal) and place it anywhere on your PDF with 100% lossless vector quality.
            </p>
            <span className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#414FA8] text-white text-xs font-semibold">
              <Upload className="h-3.5 w-3.5" /> Select PDF to Sign
            </span>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-[4px] bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm">
          <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {pdfInfo && !resultUrl && (
        <div className="space-y-5">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-[4px] bg-[#F9FAFB] border border-gray-200 text-xs">
            <div className="min-w-0">
              <span className="font-bold text-gray-900 truncate block">{pdfInfo.name}</span>
              <span className="text-gray-500">
                {formatBytes(pdfInfo.size)} • {pdfInfo.pageCount} {pdfInfo.pageCount === 1 ? 'page' : 'pages'}
              </span>
            </div>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 font-medium text-gray-600 hover:text-red-600 border border-gray-200 rounded bg-white cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" /> Change PDF
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Step 1: Create Signature */}
            <div className="lg:col-span-5 space-y-4 p-4 rounded-[4px] bg-[#F9FAFB] border border-gray-200">
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                1. Create Your Signature
              </h2>

              <div className="grid grid-cols-3 gap-1 p-1 rounded bg-gray-200/70 text-xs">
                <button
                  type="button"
                  onClick={() => setSignTab('draw')}
                  className={`py-1.5 rounded font-semibold flex items-center justify-center gap-1 cursor-pointer ${
                    signTab === 'draw' ? 'bg-white text-[#414FA8] shadow-2xs' : 'text-gray-600'
                  }`}
                >
                  <PenTool className="h-3.5 w-3.5" /> Draw
                </button>
                <button
                  type="button"
                  onClick={() => setSignTab('type')}
                  className={`py-1.5 rounded font-semibold flex items-center justify-center gap-1 cursor-pointer ${
                    signTab === 'type' ? 'bg-white text-[#414FA8] shadow-2xs' : 'text-gray-600'
                  }`}
                >
                  <Type className="h-3.5 w-3.5" /> Type
                </button>
                <button
                  type="button"
                  onClick={() => setSignTab('upload')}
                  className={`py-1.5 rounded font-semibold flex items-center justify-center gap-1 cursor-pointer ${
                    signTab === 'upload' ? 'bg-white text-[#414FA8] shadow-2xs' : 'text-gray-600'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" /> Upload
                </button>
              </div>

              {/* Ink color selector for Draw & Type */}
              {signTab !== 'upload' && (
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-gray-700">Ink Color:</span>
                  <div className="flex items-center gap-2">
                    {INK_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setInkColor(c.hex)}
                        title={c.label}
                        className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
                          inkColor === c.hex ? 'border-[#414FA8] scale-110' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {signTab === 'draw' && (
                <div className="space-y-2">
                  <div className="bg-white border border-gray-300 rounded overflow-hidden">
                    <canvas
                      ref={drawCanvasRef}
                      width={440}
                      height={160}
                      onPointerDown={handleDrawStart}
                      onPointerMove={handleDrawMove}
                      onPointerUp={handleDrawEnd}
                      onPointerLeave={handleDrawEnd}
                      className="w-full h-36 touch-none cursor-crosshair block"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <label className="flex items-center gap-2 text-gray-600">
                      Pen:
                      <input
                        type="range"
                        min={2}
                        max={6}
                        value={penWidth}
                        onChange={(e) => setPenWidth(Number(e.target.value))}
                        className="w-20 accent-[#414FA8]"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={clearDrawPad}
                      className="inline-flex items-center gap-1 text-gray-600 hover:text-red-600 font-semibold cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" /> Clear Pad
                    </button>
                  </div>
                  {!hasDrawn && (
                    <p className="text-[11px] text-gray-500">Sign inside the white box above using mouse or finger.</p>
                  )}
                </div>
              )}

              {signTab === 'type' && (
                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={typedName}
                    onChange={(e) => setTypedName(e.target.value)}
                    placeholder="Type your full name..."
                    className="w-full px-3 py-2 text-sm border border-[#9AA3C8] rounded-[4px] bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
                  />
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    {TYPE_STYLES.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setTypeStyle(st.id)}
                        className={`px-2.5 py-1 rounded border font-semibold cursor-pointer ${
                          typeStyle === st.id
                            ? 'bg-[#414FA8] text-white border-[#414FA8]'
                            : 'bg-white text-gray-700 border-gray-200'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {signTab === 'upload' && (
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => sigUploadRef.current?.click()}
                    className="w-full py-3 px-3 rounded border border-dashed border-[#414FA8] bg-white hover:bg-[#EEF1FB] text-[#414FA8] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    {uploadedFile ? uploadedFile.name : 'Upload Signature Photo (PNG / JPG)'}
                  </button>
                  <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={removePaperBg}
                      onChange={(e) => setRemovePaperBg(e.target.checked)}
                    />
                    <span>Auto-remove white paper background (transparent ink)</span>
                  </label>
                </div>
              )}

              {/* Placement Controls */}
              <div className="pt-3 border-t border-gray-200 space-y-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold text-gray-700">Signature Size</span>
                    <span className="font-mono text-[#414FA8] font-bold">{sigWidthPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={12}
                    max={45}
                    value={sigWidthPct}
                    onChange={(e) => setSigWidthPct(Number(e.target.value))}
                    className="w-full accent-[#414FA8]"
                  />
                </div>

                <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeDate}
                    onChange={(e) => setIncludeDate(e.target.checked)}
                  />
                  <span>Add date line under signature</span>
                </label>
                {includeDate && (
                  <input
                    type="text"
                    value={dateLabel}
                    onChange={(e) => setDateLabel(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded bg-white text-gray-800"
                  />
                )}

                <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyAllPages}
                    onChange={(e) => setApplyAllPages(e.target.checked)}
                  />
                  <span>Apply signature to all {pdfInfo.pageCount} pages</span>
                </label>
              </div>

              <button
                type="button"
                onClick={handleApplySignature}
                disabled={isProcessing || !signatureDataUrl}
                className="w-full py-3 px-4 rounded-[4px] bg-[#414FA8] hover:bg-[#343f88] disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Signing PDF...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Embed Signature &amp; Finish
                  </>
                )}
              </button>
            </div>

            {/* Step 2: Live PDF Placement Preview */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <Move className="h-3.5 w-3.5 text-[#414FA8]" /> 2. Click or Drag on Page to Place Signature
                </span>
                {pdfInfo.pageCount > 1 && (
                  <div className="inline-flex items-center gap-1.5 text-xs">
                    <button
                      type="button"
                      disabled={currentPage <= 1 || isRenderingPreview}
                      onClick={() => void changePage(currentPage - 1)}
                      className="p-1 rounded border border-gray-200 bg-white disabled:opacity-40 cursor-pointer"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono font-semibold text-gray-700">
                      Page {currentPage} / {pdfInfo.pageCount}
                    </span>
                    <button
                      type="button"
                      disabled={currentPage >= pdfInfo.pageCount || isRenderingPreview}
                      onClick={() => void changePage(currentPage + 1)}
                      className="p-1 rounded border border-gray-200 bg-white disabled:opacity-40 cursor-pointer"
                      aria-label="Next page"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <div
                ref={previewBoxRef}
                onPointerDown={(e) => {
                  isDraggingSigRef.current = true;
                  updateSigCoords(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (isDraggingSigRef.current) updateSigCoords(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  isDraggingSigRef.current = false;
                }}
                onPointerLeave={() => {
                  isDraggingSigRef.current = false;
                }}
                className="relative w-full border border-gray-300 rounded bg-gray-100 overflow-hidden select-none touch-none cursor-crosshair shadow-xs"
              >
                {isRenderingPreview || !pagePreviewUrl ? (
                  <div className="h-96 flex items-center justify-center text-gray-500 text-xs gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-[#414FA8]" /> Rendering page preview...
                  </div>
                ) : (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pagePreviewUrl}
                      alt={`PDF Page ${currentPage}`}
                      draggable={false}
                      className="w-full h-auto block pointer-events-none"
                    />
                    {signatureDataUrl && (
                      <div
                        style={{
                          left: `${posX * 100}%`,
                          top: `${posY * 100}%`,
                          width: `${sigWidthPct}%`,
                        }}
                        className="absolute border-2 border-dashed border-[#414FA8] bg-[#414FA8]/5 rounded p-0.5 pointer-events-none"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={signatureDataUrl} alt="Signature placement" className="w-full h-auto block" />
                        {includeDate && dateLabel && (
                          <span className="block text-[9px] text-gray-700 leading-tight mt-0.5 truncate">
                            {dateLabel}
                          </span>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {resultUrl && pdfInfo && (
        <div className="space-y-4">
          <div className="p-4 rounded-[4px] bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-emerald-950">PDF Signed Successfully!</h3>
                <p className="text-xs text-emerald-800">
                  Lossless vector PDF • {formatBytes(resultSize)} • Ready to print or submit
                </p>
              </div>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-white text-emerald-700 border border-emerald-200">
              100% Vector Crisp
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={handleDownload}
              className="flex-1 py-3 px-5 rounded-[4px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" /> Download Signed PDF ({formatBytes(resultSize)})
            </button>
            <button
              type="button"
              onClick={() => setResultUrl(null)}
              className="py-3 px-4 rounded-[4px] border border-[#9AA3C8] bg-white hover:bg-[#EEF1FB] text-[#414FA8] text-xs font-semibold cursor-pointer"
            >
              Adjust Placement
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="py-3 px-4 rounded-[4px] border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold cursor-pointer"
            >
              Sign New PDF
            </button>
          </div>

          <div className="bg-[#F9FAFB] p-3.5 rounded-[4px] border border-gray-200 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-[#414FA8]" /> Next Helpful Steps
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              <Link
                prefetch={false}
                href="/tools/protect-pdf"
                className="px-2.5 py-1 rounded bg-white border border-gray-200 hover:border-[#414FA8] hover:text-[#414FA8] font-semibold text-gray-700 transition-colors"
              >
                Lock Signed PDF with Password →
              </Link>
              <Link
                prefetch={false}
                href="/tools/compress-pdf"
                className="px-2.5 py-1 rounded bg-white border border-gray-200 hover:border-[#414FA8] hover:text-[#414FA8] font-semibold text-gray-700 transition-colors"
              >
                Compress PDF Size in KB →
              </Link>
              <Link
                prefetch={false}
                href="/tools/unlock-pdf"
                className="px-2.5 py-1 rounded bg-white border border-gray-200 hover:border-[#414FA8] hover:text-[#414FA8] font-semibold text-gray-700 transition-colors"
              >
                Unlock PDF Password →
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-[11px] text-gray-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Signed 100% locally in your browser — signature &amp; PDF never uploaded.
            </span>
            <WhatsAppShareButton
              title="Free Online Sign PDF Tool (Draw, Type or Upload)"
              message="Sign any PDF document online free with transparent ink (100% private in browser):"
              showCopyLink
            />
          </div>
        </div>
      )}
    </div>
  );
}
