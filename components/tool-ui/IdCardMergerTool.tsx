'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { PDFDocument } from 'pdf-lib';
import { jsPDF } from 'jspdf';
import { formatBytes } from '@/lib/format-utils';
import { padJpegBlob } from '@/lib/image-padding';
import { trackProcessingSuccess, trackProcessingError, trackDownload } from '@/lib/firebase';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';
import {
  Upload,
  Download,
  Printer,
  RotateCw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Sparkles,
  RefreshCw,
  FileText,
  Image as ImageIcon,
  Sliders,
  Scissors,
  Copy,
  SunMedium,
} from 'lucide-react';

type LayoutMode = 'a4-print-sheet' | 'compact-vertical' | 'a4-portrait' | 'compact-horizontal';
type OutputType = 'jpg' | 'pdf' | 'png';
type FitMode = 'cover' | 'contain';

interface SideImage {
  file: File;
  url: string;
  width: number;
  height: number;
  rotation: number;
}

interface MergedOutput {
  blob: Blob;
  url: string;
  size: number;
  width: number;
  height: number;
  outputType: OutputType;
  filename: string;
  previewImageUrl: string;
  dpiLabel?: string;
}

const KB_TARGETS = [50, 100, 150, 200, 300];
const COPY_OPTIONS = [1, 2, 3, 4] as const;

export function IdCardMergerTool() {
  const [frontImg, setFrontImg] = useState<SideImage | null>(null);
  const [backImg, setBackImg] = useState<SideImage | null>(null);
  const [layout, setLayout] = useState<LayoutMode>('a4-print-sheet');
  const [outputType, setOutputType] = useState<OutputType>('pdf');
  const [targetKb, setTargetKb] = useState<number>(100);
  const [copiesPerSheet, setCopiesPerSheet] = useState<number>(1);
  const [fitMode, setFitMode] = useState<FitMode>('cover');
  const [addBorder, setAddBorder] = useState<boolean>(true);
  const [dashedCutLines, setDashedCutLines] = useState<boolean>(true);
  const [showCardLabels, setShowCardLabels] = useState<boolean>(false);
  const [bwXeroxMode, setBwXeroxMode] = useState<boolean>(false);
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(105);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [result, setResult] = useState<MergedOutput | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const frontInputRef = useRef<HTMLInputElement>(null);
  const backInputRef = useRef<HTMLInputElement>(null);
  const urlsRef = useRef<string[]>([]);
  const lastActivityIdRef = useRef<string | null>(null);

  const registerUrl = useCallback((u: string) => {
    urlsRef.current.push(u);
    return u;
  }, []);

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      urls.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {
          // ignore
        }
      });
    };
  }, []);

  const handleLayoutChange = (nextLayout: LayoutMode) => {
    setLayout(nextLayout);
    setResult(null);
    if (nextLayout === 'a4-print-sheet') {
      if (outputType === 'jpg') setOutputType('pdf');
    } else if (outputType === 'png') {
      setOutputType('jpg');
    }
  };

  const handleSideUpload = (side: 'front' | 'back', file?: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a valid JPG, PNG, or WebP image file.');
      return;
    }
    setErrorMsg(null);
    setResult(null);

    const url = registerUrl(URL.createObjectURL(file));
    const img = new Image();
    img.onload = () => {
      const data: SideImage = {
        file,
        url,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        rotation: 0,
      };
      if (side === 'front') setFrontImg(data);
      else setBackImg(data);
    };
    img.onerror = () => {
      setErrorMsg('Could not read the selected image file. If it is HEIC, convert it to JPG first.');
    };
    img.src = url;
  };

  const rotateSide = (side: 'front' | 'back') => {
    setResult(null);
    if (side === 'front' && frontImg) {
      setFrontImg({ ...frontImg, rotation: (frontImg.rotation + 90) % 360 });
    } else if (side === 'back' && backImg) {
      setBackImg({ ...backImg, rotation: (backImg.rotation + 90) % 360 });
    }
  };

  const loadHtmlImage = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = url;
    });

  const createOrientedCanvas = (img: HTMLImageElement, rotation: number): HTMLCanvasElement => {
    const temp = document.createElement('canvas');
    const isSideways = rotation === 90 || rotation === 270;
    temp.width = isSideways ? img.naturalHeight : img.naturalWidth;
    temp.height = isSideways ? img.naturalWidth : img.naturalHeight;
    const tCtx = temp.getContext('2d')!;
    tCtx.translate(temp.width / 2, temp.height / 2);
    tCtx.rotate((rotation * Math.PI) / 180);
    tCtx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    return temp;
  };

  const drawFittedCard = (
    ctx: CanvasRenderingContext2D,
    src: HTMLCanvasElement,
    x: number,
    y: number,
    slotW: number,
    slotH: number,
    filterStr: string,
    useFit: FitMode,
    drawOutline: boolean,
    useDashed: boolean,
    scale: number,
    label?: string
  ) => {
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x, y, slotW, slotH);

    // Clip to slot bounds
    ctx.beginPath();
    ctx.rect(x, y, slotW, slotH);
    ctx.clip();
    ctx.filter = filterStr;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const srcRatio = src.width / src.height;
    const slotRatio = slotW / slotH;
    let drawW = slotW;
    let drawH = slotH;
    let drawX = x;
    let drawY = y;

    if (useFit === 'cover') {
      if (srcRatio > slotRatio) {
        drawH = slotH;
        drawW = slotH * srcRatio;
        drawX = x - (drawW - slotW) / 2;
      } else {
        drawW = slotW;
        drawH = slotW / srcRatio;
        drawY = y - (drawH - slotH) / 2;
      }
    } else {
      if (srcRatio > slotRatio) {
        drawW = slotW;
        drawH = slotW / srcRatio;
        drawY = y + (slotH - drawH) / 2;
      } else {
        drawH = slotH;
        drawW = slotH * srcRatio;
        drawX = x + (slotW - drawW) / 2;
      }
    }

    ctx.drawImage(src, drawX, drawY, drawW, drawH);
    ctx.restore();

    if (drawOutline) {
      ctx.save();
      ctx.filter = 'none';
      ctx.strokeStyle = useDashed ? '#64748B' : '#94A3B8';
      ctx.lineWidth = Math.max(1.5, Math.round(2.5 * scale));
      if (useDashed) {
        const dash = Math.max(6, Math.round(12 * scale));
        const gap = Math.max(4, Math.round(8 * scale));
        ctx.setLineDash([dash, gap]);
      }
      ctx.strokeRect(x, y, slotW, slotH);
      ctx.restore();
    }

    if (label) {
      ctx.save();
      ctx.filter = 'none';
      ctx.fillStyle = '#64748B';
      const fontSize = Math.max(12, Math.round(22 * scale));
      ctx.font = `600 ${fontSize}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(label, x + slotW / 2, y - Math.round(10 * scale));
      ctx.restore();
    }
  };

  const getCanvasFilter = () => {
    const parts = [`brightness(${brightness}%)`, `contrast(${contrast}%)`];
    if (bwXeroxMode) parts.push('grayscale(100%)');
    return parts.join(' ');
  };

  const handleMerge = async () => {
    if (!frontImg || !backImg) {
      setErrorMsg('Please upload both Front Side and Back Side images of your ID Card first.');
      return;
    }

    setIsProcessing(true);
    setErrorMsg(null);
    await new Promise((r) => setTimeout(r, 40));

    try {
      const [fRaw, bRaw] = await Promise.all([
        loadHtmlImage(frontImg.url),
        loadHtmlImage(backImg.url),
      ]);

      const fCanvas = createOrientedCanvas(fRaw, frontImg.rotation);
      const bCanvas = createOrientedCanvas(bRaw, backImg.rotation);
      const filterStr = getCanvasFilter();

      // Mode A: True 300 DPI A4 Print Sheet (210 × 297 mm, CR80 85.6 × 54 mm, 1–4 copies)
      if (layout === 'a4-print-sheet') {
        const pxPerMm = 300 / 25.4; // 11.811 px/mm
        const pageW = Math.round(210 * pxPerMm); // 2480 px
        const pageH = Math.round(297 * pxPerMm); // 3508 px
        const cardW = Math.round(85.6 * pxPerMm); // 1011 px
        const cardH = Math.round(54.0 * pxPerMm); // 638 px
        const colGap = Math.round(8 * pxPerMm); // 94 px
        const rowGap = Math.round(10 * pxPerMm); // 118 px

        const canvas = document.createElement('canvas');
        canvas.width = pageW;
        canvas.height = pageH;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, pageW, pageH);

        const totalRowW = cardW * 2 + colGap;
        const startX = Math.round((pageW - totalRowW) / 2);
        const startY =
          copiesPerSheet === 1
            ? Math.round(28 * pxPerMm)
            : Math.round((pageH - (copiesPerSheet * cardH + (copiesPerSheet - 1) * rowGap)) / 2);

        for (let r = 0; r < copiesPerSheet; r++) {
          const y = startY + r * (cardH + rowGap);
          drawFittedCard(
            ctx,
            fCanvas,
            startX,
            y,
            cardW,
            cardH,
            filterStr,
            fitMode,
            addBorder,
            dashedCutLines,
            1,
            showCardLabels ? `FRONT SIDE (85.6 × 54 mm)` : undefined
          );
          drawFittedCard(
            ctx,
            bCanvas,
            startX + cardW + colGap,
            y,
            cardW,
            cardH,
            filterStr,
            fitMode,
            addBorder,
            dashedCutLines,
            1,
            showCardLabels ? `BACK SIDE (85.6 × 54 mm)` : undefined
          );
        }

        const previewBlob = await new Promise<Blob | null>((res) =>
          canvas.toBlob(res, outputType === 'png' ? 'image/png' : 'image/jpeg', 0.92)
        );
        if (!previewBlob) throw new Error('Could not generate A4 print sheet.');

        const previewImageUrl = registerUrl(URL.createObjectURL(previewBlob));
        const inputKb = Math.round((frontImg.file.size + backImg.file.size) / 1024);

        if (outputType === 'pdf') {
          const imgDataUrl = canvas.toDataURL('image/jpeg', 0.94);
          const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
          pdf.addImage(imgDataUrl, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
          const pdfBlob = pdf.output('blob');
          const pdfUrl = registerUrl(URL.createObjectURL(pdfBlob));
          const outputKb = Math.round(pdfBlob.size / 1024);

          setResult({
            blob: pdfBlob,
            url: pdfUrl,
            size: pdfBlob.size,
            width: pageW,
            height: pageH,
            outputType: 'pdf',
            filename: `id-card-a4-print-${copiesPerSheet}copy-300dpi-sizesnap.pdf`,
            previewImageUrl,
            dpiLabel: `A4 • 300 DPI • ${copiesPerSheet} ${copiesPerSheet === 1 ? 'Copy' : 'Copies'} • Exact CR80`,
          });

          trackProcessingSuccess({
            tool: 'id-card-front-back-merger',
            toolName: 'ID Card A4 Print & Merger',
            fileType: 'pdf',
            inputKb,
            outputKb,
          })
            .then((id) => {
              if (id) lastActivityIdRef.current = id;
            })
            .catch(() => {});
        } else {
          const outputKb = Math.round(previewBlob.size / 1024);
          setResult({
            blob: previewBlob,
            url: previewImageUrl,
            size: previewBlob.size,
            width: pageW,
            height: pageH,
            outputType: 'png',
            filename: `id-card-a4-print-${copiesPerSheet}copy-300dpi-sizesnap.png`,
            previewImageUrl,
            dpiLabel: `A4 • 300 DPI • ${copiesPerSheet} ${copiesPerSheet === 1 ? 'Copy' : 'Copies'} • Exact CR80`,
          });

          trackProcessingSuccess({
            tool: 'id-card-front-back-merger',
            toolName: 'ID Card A4 Print & Merger',
            fileType: 'image',
            inputKb,
            outputKb,
          })
            .then((id) => {
              if (id) lastActivityIdRef.current = id;
            })
            .catch(() => {});
        }
        return;
      }

      // Mode B: Compact Upload / Legacy A4 Portrait (Exact KB Lock)
      const cardW = 1011; // ~85.6mm at 300 DPI
      const cardH = 638;  // ~54.0mm at 300 DPI

      let canvasW = 1200;
      let canvasH = 1500;
      if (layout === 'a4-portrait') {
        canvasW = 1654;
        canvasH = 2339;
      } else if (layout === 'compact-vertical') {
        canvasW = cardW + 80;
        canvasH = cardH * 2 + 120;
      } else {
        canvasW = cardW * 2 + 120;
        canvasH = cardH + 80;
      }

      const renderMergedCanvas = (scale: number): HTMLCanvasElement => {
        const w = Math.max(300, Math.round(canvasW * scale));
        const h = Math.max(300, Math.round(canvasH * scale));
        const cW = Math.round(cardW * scale);
        const cH = Math.round(cardH * scale);

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);

        if (layout === 'a4-portrait') {
          const x = Math.round((w - cW) / 2);
          const topY = Math.round(180 * scale);
          const bottomY = topY + cH + Math.round(110 * scale);
          drawFittedCard(ctx, fCanvas, x, topY, cW, cH, filterStr, fitMode, addBorder, dashedCutLines, scale);
          drawFittedCard(ctx, bCanvas, x, bottomY, cW, cH, filterStr, fitMode, addBorder, dashedCutLines, scale);
        } else if (layout === 'compact-vertical') {
          const pad = Math.round(40 * scale);
          const x = Math.round((w - cW) / 2);
          drawFittedCard(ctx, fCanvas, x, pad, cW, cH, filterStr, fitMode, addBorder, dashedCutLines, scale);
          drawFittedCard(ctx, bCanvas, x, pad * 2 + cH, cW, cH, filterStr, fitMode, addBorder, dashedCutLines, scale);
        } else {
          const pad = Math.round(40 * scale);
          const y = Math.round((h - cH) / 2);
          drawFittedCard(ctx, fCanvas, pad, y, cW, cH, filterStr, fitMode, addBorder, dashedCutLines, scale);
          drawFittedCard(ctx, bCanvas, pad * 2 + cW, y, cW, cH, filterStr, fitMode, addBorder, dashedCutLines, scale);
        }

        return canvas;
      };

      const canvasToBlobAsync = (c: HTMLCanvasElement, q: number) =>
        new Promise<Blob | null>((resolve) => c.toBlob((b) => resolve(b), 'image/jpeg', q));

      const maxBytes = targetKb * 1024;
      const jpegBudgetBytes = outputType === 'pdf' ? Math.max(10240, maxBytes - 4500) : maxBytes;
      const minDesiredBytes = Math.max(8192, Math.floor(jpegBudgetBytes * 0.85));

      let activeCanvas = renderMergedCanvas(1);
      let bestJpeg: Blob | null = null;

      for (const scaleStep of [1, 0.85, 0.72, 0.6]) {
        activeCanvas = renderMergedCanvas(scaleStep);
        let low = 0.25;
        let high = 0.95;
        let candidateBest: Blob | null = null;

        for (let i = 0; i < 7; i++) {
          const mid = (low + high) / 2;
          const b = await canvasToBlobAsync(activeCanvas, mid);
          if (!b) break;
          if (b.size <= jpegBudgetBytes) {
            candidateBest = b;
            low = mid;
          } else {
            high = mid;
          }
        }

        if (candidateBest) {
          bestJpeg = candidateBest;
          break;
        }
      }

      if (!bestJpeg) {
        bestJpeg = await canvasToBlobAsync(activeCanvas, 0.2);
      }
      if (!bestJpeg) {
        throw new Error('Could not generate merged ID card image.');
      }

      if (outputType === 'jpg' && bestJpeg.size < minDesiredBytes) {
        bestJpeg = await padJpegBlob(bestJpeg, minDesiredBytes);
      }

      const previewImageUrl = registerUrl(URL.createObjectURL(bestJpeg));
      const inputKb = Math.round((frontImg.file.size + backImg.file.size) / 1024);

      if (outputType === 'pdf') {
        const pdfDoc = await PDFDocument.create();
        const jpgBytes = await bestJpeg.arrayBuffer();
        const embeddedJpg = await pdfDoc.embedJpg(jpgBytes);

        const pageW = layout === 'compact-horizontal' ? 841.89 : 595.28;
        const pageH = layout === 'compact-horizontal' ? 595.28 : 841.89;
        const page = pdfDoc.addPage([pageW, pageH]);

        const imgRatio = activeCanvas.width / activeCanvas.height;
        const margin = 24;
        const availW = pageW - margin * 2;
        const availH = pageH - margin * 2;

        let drawW = availW;
        let drawH = drawW / imgRatio;
        if (drawH > availH) {
          drawH = availH;
          drawW = drawH * imgRatio;
        }

        const drawX = (pageW - drawW) / 2;
        const drawY = pageH - drawH - margin;

        page.drawImage(embeddedJpg, { x: drawX, y: drawY, width: drawW, height: drawH });

        const pdfBytes = await pdfDoc.save();
        const pdfBlob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
        const pdfUrl = registerUrl(URL.createObjectURL(pdfBlob));

        setResult({
          blob: pdfBlob,
          url: pdfUrl,
          size: pdfBlob.size,
          width: activeCanvas.width,
          height: activeCanvas.height,
          outputType: 'pdf',
          filename: `id-card-front-back-${targetKb}kb-sizesnap.pdf`,
          previewImageUrl,
          dpiLabel: `Target ≤ ${targetKb} KB`,
        });

        trackProcessingSuccess({
          tool: 'id-card-front-back-merger',
          toolName: 'ID Card A4 Print & Merger',
          fileType: 'pdf',
          inputKb,
          outputKb: Math.round(pdfBlob.size / 1024),
          targetKb,
        })
          .then((id) => {
            if (id) lastActivityIdRef.current = id;
          })
          .catch(() => {});
      } else {
        setResult({
          blob: bestJpeg,
          url: previewImageUrl,
          size: bestJpeg.size,
          width: activeCanvas.width,
          height: activeCanvas.height,
          outputType: 'jpg',
          filename: `id-card-front-back-${targetKb}kb-sizesnap.jpg`,
          previewImageUrl,
          dpiLabel: `Target ≤ ${targetKb} KB`,
        });

        trackProcessingSuccess({
          tool: 'id-card-front-back-merger',
          toolName: 'ID Card A4 Print & Merger',
          fileType: 'image',
          inputKb,
          outputKb: Math.round(bestJpeg.size / 1024),
          targetKb,
        })
          .then((id) => {
            if (id) lastActivityIdRef.current = id;
          })
          .catch(() => {});
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to merge ID card images.';
      trackProcessingError('id-card-front-back-merger', message);
      setErrorMsg(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    trackDownload('id-card-front-back-merger', lastActivityIdRef.current || undefined);
    const a = document.createElement('a');
    a.href = result.url;
    a.download = result.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handlePrint = () => {
    if (!result) return;
    trackDownload('id-card-front-back-merger', lastActivityIdRef.current || undefined);
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) return;
    doc.open();
    doc.write(`
      <html>
        <head>
          <title>Print ID Card Front & Back (A4)</title>
          <style>
            @page { size: A4 portrait; margin: 0; }
            body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: flex-start; }
            img { width: 100%; height: auto; display: block; }
          </style>
        </head>
        <body>
          <img src="${result.previewImageUrl}" alt="Merged ID Card Print Sheet" onload="window.print();setTimeout(()=>window.frameElement.remove(),500);" />
        </body>
      </html>
    `);
    doc.close();
  };

  const handleReset = () => {
    setFrontImg(null);
    setBackImg(null);
    setResult(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-5">
      {errorMsg && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-[4px]">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <p className="flex-1">{errorMsg}</p>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-xs font-semibold text-red-800 hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Dual Upload Cards: Front Side & Back Side */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Front Side Box */}
        <div className="bg-white p-4 rounded-[4px] border border-gray-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#414FA8] text-white text-[11px] font-bold">
                1
              </span>
              <h3 className="text-xs sm:text-sm font-bold text-gray-900">
                Front Side (Aadhaar / PAN / Voter / Ayushman)
              </h3>
            </div>
            {frontImg && (
              <button
                type="button"
                onClick={() => rotateSide('front')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#414FA8] hover:underline"
              >
                <RotateCw className="h-3.5 w-3.5" /> Rotate 90°
              </button>
            )}
          </div>

          <input
            ref={frontInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleSideUpload('front', e.target.files?.[0])}
          />

          {frontImg ? (
            <div className="space-y-3">
              <div className="relative h-44 w-full rounded border border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={frontImg.url}
                  alt="Front Side Preview"
                  style={{
                    transform: `rotate(${frontImg.rotation}deg)`,
                    filter: getCanvasFilter(),
                  }}
                  className="max-h-full max-w-full object-contain transition-transform"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span className="truncate max-w-[180px] font-medium">{frontImg.file.name}</span>
                <button
                  type="button"
                  onClick={() => frontInputRef.current?.click()}
                  className="text-[#414FA8] font-semibold hover:underline"
                >
                  Change Front Photo
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => frontInputRef.current?.click()}
              className="h-44 w-full rounded-[4px] border-2 border-dashed border-[#9AA3C8] bg-[#F8FAFF] hover:bg-[#EEF1FB]/60 transition-colors flex flex-col items-center justify-center p-4 text-center cursor-pointer"
            >
              <Upload className="h-7 w-7 text-[#414FA8] mb-2" />
              <span className="text-xs sm:text-sm font-bold text-gray-800">
                Upload ID Card Front Side
              </span>
              <span className="text-[11px] text-gray-500 mt-1">
                JPG, PNG, or WebP • 100% Private Browser Processing
              </span>
            </button>
          )}
        </div>

        {/* Back Side Box */}
        <div className="bg-white p-4 rounded-[4px] border border-gray-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#414FA8] text-white text-[11px] font-bold">
                2
              </span>
              <h3 className="text-xs sm:text-sm font-bold text-gray-900">
                Back Side (Address / QR Code Side)
              </h3>
            </div>
            {backImg && (
              <button
                type="button"
                onClick={() => rotateSide('back')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#414FA8] hover:underline"
              >
                <RotateCw className="h-3.5 w-3.5" /> Rotate 90°
              </button>
            )}
          </div>

          <input
            ref={backInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleSideUpload('back', e.target.files?.[0])}
          />

          {backImg ? (
            <div className="space-y-3">
              <div className="relative h-44 w-full rounded border border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={backImg.url}
                  alt="Back Side Preview"
                  style={{
                    transform: `rotate(${backImg.rotation}deg)`,
                    filter: getCanvasFilter(),
                  }}
                  className="max-h-full max-w-full object-contain transition-transform"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span className="truncate max-w-[180px] font-medium">{backImg.file.name}</span>
                <button
                  type="button"
                  onClick={() => backInputRef.current?.click()}
                  className="text-[#414FA8] font-semibold hover:underline"
                >
                  Change Back Photo
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => backInputRef.current?.click()}
              className="h-44 w-full rounded-[4px] border-2 border-dashed border-[#9AA3C8] bg-[#F8FAFF] hover:bg-[#EEF1FB]/60 transition-colors flex flex-col items-center justify-center p-4 text-center cursor-pointer"
            >
              <Upload className="h-7 w-7 text-[#414FA8] mb-2" />
              <span className="text-xs sm:text-sm font-bold text-gray-800">
                Upload ID Card Back Side
              </span>
              <span className="text-[11px] text-gray-500 mt-1">
                JPG, PNG, or WebP • Combine Front &amp; Back on 1 Page
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Layout, Print Options & Enhancement Controls */}
      <div className="bg-white p-4 sm:p-5 rounded-[4px] border border-gray-200 shadow-xs space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-gray-100 pb-2.5">
          <div className="flex items-center gap-2">
            <Sliders className="h-4 w-4 text-[#414FA8]" />
            <h3 className="text-sm font-bold text-gray-900">
              Page Layout, Print Copies &amp; Scan Settings
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
            Exact CR80 Size: 85.6 × 54 mm
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Layout Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 block">
              1. Page Mode / Layout:
            </label>
            <div className="space-y-1.5">
              {(
                [
                  {
                    id: 'a4-print-sheet',
                    title: 'A4 Print Sheet (300 DPI • 1–4 Copies)',
                    desc: 'Best for Cyber Cafes & Xerox — Front + Back side-by-side at real CR80 card size',
                  },
                  {
                    id: 'compact-vertical',
                    title: 'Top & Bottom (Compact Upload)',
                    desc: 'Best for SSC, UPSC, Bank & KYC form uploads under 100/200 KB',
                  },
                  {
                    id: 'a4-portrait',
                    title: 'A4 Vertical (Centered Stack)',
                    desc: 'Front on top, Back below on single A4 page with KB limit',
                  },
                  {
                    id: 'compact-horizontal',
                    title: 'Side-by-Side (Compact Upload)',
                    desc: 'Landscape combined image with exact KB lock',
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleLayoutChange(opt.id)}
                  className={`w-full text-left p-2.5 rounded-[4px] border transition-all cursor-pointer ${
                    layout === opt.id
                      ? 'border-[#414FA8] bg-[#EEF1FB] text-[#414FA8]'
                      : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-xs font-bold">{opt.title}</div>
                  <div className="text-[11px] text-gray-500 leading-snug mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Output Format + Copies / KB Limit */}
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">
                2. Output Format:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOutputType('pdf');
                    setResult(null);
                  }}
                  className={`p-2.5 rounded-[4px] border flex items-center justify-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    outputType === 'pdf'
                      ? 'border-[#414FA8] bg-[#414FA8] text-white'
                      : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <FileText className="h-4 w-4" />
                  {layout === 'a4-print-sheet' ? 'A4 PDF (300 DPI)' : 'PDF Document'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOutputType(layout === 'a4-print-sheet' ? 'png' : 'jpg');
                    setResult(null);
                  }}
                  className={`p-2.5 rounded-[4px] border flex items-center justify-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    outputType === 'jpg' || outputType === 'png'
                      ? 'border-[#414FA8] bg-[#414FA8] text-white'
                      : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <ImageIcon className="h-4 w-4" />
                  {layout === 'a4-print-sheet' ? 'A4 PNG (300 DPI)' : 'JPG Image'}
                </button>
              </div>
            </div>

            {layout === 'a4-print-sheet' ? (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                  <Copy className="h-3.5 w-3.5 text-[#414FA8]" />
                  <span>3. Cards Per A4 Sheet:</span>
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {COPY_OPTIONS.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        setCopiesPerSheet(num);
                        setResult(null);
                      }}
                      className={`py-2 px-2 rounded border text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                        copiesPerSheet === num
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-500'
                      }`}
                    >
                      {num} {num === 1 ? 'Copy' : 'Copies'}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed">
                  Print up to <strong>4 Front + Back sets</strong> on a single A4 page without wasting paper — exact lamination / PVC size.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 block">
                  3. Max File Size Limit (KB Lock):
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {KB_TARGETS.map((kb) => (
                    <button
                      key={kb}
                      type="button"
                      onClick={() => {
                        setTargetKb(kb);
                        setResult(null);
                      }}
                      className={`py-2 px-2 rounded border text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                        targetKb === kb
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-500'
                      }`}
                    >
                      ≤ {kb} KB
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed">
                  SSC, UPSC, GDS &amp; Bank KYC portals require single-file ID proof under <strong>100 KB</strong> or <strong>200 KB</strong>.
                </p>
              </div>
            )}
          </div>

          {/* Scan Clarity & Cutting Guides */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
              <SunMedium className="h-3.5 w-3.5 text-[#414FA8]" />
              <span>4. Clarity, Xerox &amp; Cut Marks:</span>
            </label>

            <div className="space-y-2 bg-gray-50 border border-gray-200 rounded-[4px] p-2.5">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-medium text-gray-700">
                  <span>Brightness</span>
                  <span className="font-mono text-[#414FA8]">{brightness}%</span>
                </div>
                <input
                  type="range"
                  min={75}
                  max={145}
                  value={brightness}
                  onChange={(e) => {
                    setBrightness(Number(e.target.value));
                    setResult(null);
                  }}
                  className="w-full accent-[#414FA8] cursor-pointer"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-medium text-gray-700">
                  <span>Contrast</span>
                  <span className="font-mono text-[#414FA8]">{contrast}%</span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={160}
                  value={contrast}
                  onChange={(e) => {
                    setContrast(Number(e.target.value));
                    setResult(null);
                  }}
                  className="w-full accent-[#414FA8] cursor-pointer"
                />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setFitMode('cover');
                    setResult(null);
                  }}
                  className={`flex-1 py-1 text-[11px] font-semibold rounded border cursor-pointer ${
                    fitMode === 'cover'
                      ? 'bg-[#414FA8] text-white border-[#414FA8]'
                      : 'bg-white text-gray-700 border-gray-200'
                  }`}
                >
                  Fill Card
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFitMode('contain');
                    setResult(null);
                  }}
                  className={`flex-1 py-1 text-[11px] font-semibold rounded border cursor-pointer ${
                    fitMode === 'contain'
                      ? 'bg-[#414FA8] text-white border-[#414FA8]'
                      : 'bg-white text-gray-700 border-gray-200'
                  }`}
                >
                  Fit (No Crop)
                </button>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-gray-700">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={bwXeroxMode}
                  onChange={(e) => {
                    setBwXeroxMode(e.target.checked);
                    setResult(null);
                  }}
                  className="h-4 w-4 rounded text-[#414FA8]"
                />
                <span>B&amp;W Xerox / Photocopy Mode</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={addBorder}
                  onChange={(e) => {
                    setAddBorder(e.target.checked);
                    setResult(null);
                  }}
                  className="h-4 w-4 rounded text-[#414FA8]"
                />
                <span>Add border outline</span>
              </label>
              {addBorder && (
                <label className="flex items-center gap-2 cursor-pointer pl-5">
                  <input
                    type="checkbox"
                    checked={dashedCutLines}
                    onChange={(e) => {
                      setDashedCutLines(e.target.checked);
                      setResult(null);
                    }}
                    className="h-3.5 w-3.5 rounded text-[#414FA8]"
                  />
                  <span className="flex items-center gap-1 text-[11px] text-gray-600">
                    <Scissors className="h-3 w-3 text-[#414FA8]" /> Dashed scissor cut border
                  </span>
                </label>
              )}
              {layout === 'a4-print-sheet' && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showCardLabels}
                    onChange={(e) => {
                      setShowCardLabels(e.target.checked);
                      setResult(null);
                    }}
                    className="h-4 w-4 rounded text-[#414FA8]"
                  />
                  <span>Show Front / Back size label</span>
                </label>
              )}
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleMerge}
            disabled={!frontImg || !backImg || isProcessing}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#414FA8] hover:bg-[#343f88] disabled:bg-gray-300 text-white font-bold text-xs sm:text-sm rounded-[4px] shadow-xs transition-colors cursor-pointer disabled:cursor-not-allowed tabular-nums"
          >
            {isProcessing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Generating Print-Ready Sheet...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 text-amber-300" />
                <span>
                  {layout === 'a4-print-sheet'
                    ? `Generate A4 Print Sheet (${copiesPerSheet} ${copiesPerSheet === 1 ? 'Copy' : 'Copies'} • 300 DPI ${outputType.toUpperCase()})`
                    : `Merge Front & Back to Single ${outputType.toUpperCase()} (Under ${targetKb} KB)`}
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Result Preview & Download */}
      {result && (
        <div className="bg-white p-4 sm:p-6 rounded-[4px] border border-emerald-200 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
              <div>
                <h3 className="text-sm sm:text-base font-bold text-gray-900">
                  {layout === 'a4-print-sheet'
                    ? 'A4 Print Sheet Ready (Exact CR80 Size)!'
                    : 'ID Card Front & Back Merged on 1 Page!'}
                </h3>
                <p className="text-xs text-gray-500 tabular-nums">
                  Format: {result.outputType.toUpperCase()} • Final Size: <strong>{formatBytes(result.size)}</strong>
                  {result.dpiLabel ? ` • ${result.dpiLabel}` : ''}
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 text-xs font-bold text-emerald-800 bg-emerald-100 rounded-full tabular-nums">
              {formatBytes(result.size)} • Ready
            </span>
          </div>

          <div className="rounded-[4px] border border-gray-200 bg-gray-100 p-4 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={result.previewImageUrl}
              alt="Merged ID Card Front and Back Preview"
              className="max-h-[480px] max-w-full mx-auto rounded shadow-xs border border-gray-300 bg-white object-contain"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              onClick={handleDownload}
              className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-[4px] shadow-xs transition-colors cursor-pointer tabular-nums"
            >
              <Download className="h-4 w-4" />
              <span>
                Download {result.outputType.toUpperCase()} ({formatBytes(result.size)})
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-3 rounded-[4px] border border-[#414FA8] bg-[#EEF1FB] hover:bg-[#E2E7F8] text-[#414FA8] text-xs font-bold transition-colors cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Print A4 Directly</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-3 rounded-[4px] border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-medium transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Start Over</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2 text-[11px] text-gray-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span>100% Client-Side Privacy: Your Aadhaar, PAN, or Voter ID never leaves your device.</span>
            </div>
            <WhatsAppShareButton
              url="https://www.sizesnap.in/tools/id-card-front-back-merger"
              title="Aadhaar, PAN & Voter ID Card A4 Print Maker"
              message="Aadhaar / PAN / Voter ID card ko Front + Back ek hi A4 sheet par (1 se 4 copy, 300 DPI) print ya 100KB PDF banane ke liye ye free & private tool use karo:"
              showCopyLink
            />
          </div>
        </div>
      )}
    </div>
  );
}
