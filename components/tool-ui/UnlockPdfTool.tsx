'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { PDFDocument } from 'pdf-lib';
import { getPdfJs, getPdfCMapConfig } from '@/lib/pdfjs';
import { formatBytes } from '@/lib/format-utils';
import { trackDownload } from '@/lib/firebase';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';
import {
  Upload,
  Unlock,
  Lock,
  Eye,
  EyeOff,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  FileText,
  Trash2,
  Info,
  Sparkles,
} from 'lucide-react';

interface UploadedPdf {
  file: File;
  name: string;
  size: number;
  needsPassword: boolean;
  pageCount: number | null;
}

export function UnlockPdfTool() {
  const [pdfMeta, setPdfMeta] = useState<UploadedPdf | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [qualityMode, setQualityMode] = useState<'standard' | 'hd'>('hd');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [progressPct, setProgressPct] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number>(0);
  const [resultPages, setResultPages] = useState<number>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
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

  const handleFileSelect = async (file: File) => {
    setErrorMsg(null);
    setResultUrl(null);
    setPassword('');

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMsg('Please select a valid PDF document (.pdf).');
      return;
    }

    setIsAnalyzing(true);
    try {
      const pdfjs = await getPdfJs();
      const buffer = await file.arrayBuffer();
      const task = pdfjs.getDocument({
        data: new Uint8Array(buffer),
        ...getPdfCMapConfig(),
      });

      try {
        const doc = await task.promise;
        const pageCount = doc.numPages;
        await doc.destroy();
        setPdfMeta({
          file,
          name: file.name,
          size: file.size,
          needsPassword: false,
          pageCount,
        });
      } catch (err: unknown) {
        const pdfErr = err as { name?: string; code?: number; message?: string };
        if (pdfErr?.name === 'PasswordException' || pdfErr?.code === 1 || pdfErr?.code === 2) {
          setPdfMeta({
            file,
            name: file.name,
            size: file.size,
            needsPassword: true,
            pageCount: null,
          });
        } else {
          setErrorMsg(`Could not open PDF: ${pdfErr?.message || 'File may be corrupted.'}`);
        }
      }
    } catch {
      setErrorMsg('Unable to initialize PDF reader in your browser. Please retry.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files?.[0]) {
      void handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfMeta) return;
    if (pdfMeta.needsPassword && !password.trim()) {
      setErrorMsg('Please enter the PDF password to unlock this document.');
      return;
    }

    setErrorMsg(null);
    setIsProcessing(true);
    setProgressPct(5);
    setProgressMsg('Decrypting PDF locally in your browser...');

    try {
      const pdfjs = await getPdfJs();
      const buffer = await pdfMeta.file.arrayBuffer();

      const loadingTask = pdfjs.getDocument({
        data: new Uint8Array(buffer),
        password: password || undefined,
        ...getPdfCMapConfig(),
      });

      let srcPdf;
      try {
        srcPdf = await loadingTask.promise;
      } catch (err: unknown) {
        const pdfErr = err as { name?: string; code?: number; message?: string };
        if (pdfErr?.name === 'PasswordException' || pdfErr?.code === 2) {
          setErrorMsg(
            'Incorrect password! Double-check caps/digits (e.g., e-Aadhaar uses FIRST 4 CAPITAL LETTERS of name + Birth Year like RAJU1998).'
          );
          setIsProcessing(false);
          return;
        }
        throw err;
      }

      const totalPages = srcPdf.numPages;
      const outPdf = await PDFDocument.create();
      const renderScale = qualityMode === 'hd' ? 2.2 : 1.6;
      const jpegQuality = qualityMode === 'hd' ? 0.92 : 0.84;

      for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        setProgressMsg(`Unlocking & rebuilding page ${pageNum} of ${totalPages}...`);
        setProgressPct(Math.round(10 + (pageNum / totalPages) * 80));

        const page = await srcPdf.getPage(pageNum);
        const origViewport = page.getViewport({ scale: 1.0 });
        const renderViewport = page.getViewport({ scale: renderScale });

        const canvas = document.createElement('canvas');
        canvas.width = Math.round(renderViewport.width);
        canvas.height = Math.round(renderViewport.height);
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Browser canvas unavailable.');

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({ canvasContext: ctx, viewport: renderViewport, canvas }).promise;

        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, 'image/jpeg', jpegQuality)
        );
        if (!blob) throw new Error(`Failed rendering page ${pageNum}.`);

        const imgBytes = await blob.arrayBuffer();
        const embeddedImg = await outPdf.embedJpg(imgBytes);
        const outPage = outPdf.addPage([origViewport.width, origViewport.height]);
        outPage.drawImage(embeddedImg, {
          x: 0,
          y: 0,
          width: origViewport.width,
          height: origViewport.height,
        });

        canvas.width = 0;
        canvas.height = 0;
      }

      await srcPdf.destroy();

      setProgressMsg('Finalizing unlocked PDF...');
      setProgressPct(96);

      const finalBytes = await outPdf.save();
      const finalBlob = new Blob([finalBytes as unknown as BlobPart], { type: 'application/pdf' });

      cleanupUrls();
      const url = URL.createObjectURL(finalBlob);
      urlsRef.current.push(url);

      setResultUrl(url);
      setResultSize(finalBlob.size);
      setResultPages(totalPages);
      setProgressPct(100);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to unlock this PDF.';
      setErrorMsg(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!resultUrl || !pdfMeta) return;
    trackDownload('unlock-pdf');
    const base = pdfMeta.name.replace(/\.pdf$/i, '');
    const a = document.createElement('a');
    a.href = resultUrl;
    a.download = `${base}-unlocked-sizesnap.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const resetAll = () => {
    cleanupUrls();
    setPdfMeta(null);
    setPassword('');
    setResultUrl(null);
    setErrorMsg(null);
    setProgressPct(0);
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
          if (f) void handleFileSelect(f);
        }}
      />

      {!pdfMeta && (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-[#9AA3C8] hover:border-[#414FA8] bg-[#F8F9FD] hover:bg-[#EEF1FB]/70 rounded-[4px] p-8 sm:p-10 text-center cursor-pointer transition-all"
        >
          {isAnalyzing ? (
            <div className="flex flex-col items-center gap-2 text-[#414FA8]">
              <Loader2 className="h-9 w-9 animate-spin" />
              <p className="text-sm font-semibold">Checking PDF encryption locally...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2.5">
              <div className="h-12 w-12 rounded-full bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center">
                <Unlock className="h-6 w-6" />
              </div>
              <p className="text-sm sm:text-base font-bold text-gray-800">
                Drop Locked PDF Here or Click to Browse
              </p>
              <p className="text-xs text-gray-500 max-w-md">
                Supports e-Aadhaar PDF, e-PAN, Bank Statements (SBI/HDFC/ICICI), Credit Card Bills &amp; encrypted office PDFs. 100% browser-side — zero server uploads.
              </p>
              <span className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#414FA8] text-white text-xs font-semibold">
                <Upload className="h-3.5 w-3.5" /> Select Locked PDF
              </span>
            </div>
          )}
        </div>
      )}

      {errorMsg && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-[4px] bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm">
          <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {pdfMeta && !resultUrl && (
        <form onSubmit={handleUnlock} className="space-y-4">
          {/* File Summary */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-[4px] bg-[#F9FAFB] border border-gray-200">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                {pdfMeta.needsPassword ? <Lock className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-gray-900 truncate">{pdfMeta.name}</p>
                <p className="text-[11px] text-gray-500">
                  {formatBytes(pdfMeta.size)} •{' '}
                  {pdfMeta.needsPassword ? (
                    <span className="text-amber-700 font-semibold">Password Protected</span>
                  ) : (
                    <span className="text-emerald-700 font-semibold">
                      {pdfMeta.pageCount} pages (Owner Restrictions / Ready to Clean)
                    </span>
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-gray-600 hover:text-red-600 border border-gray-200 rounded bg-white cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" /> Change File
            </button>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label htmlFor="pdf-unlock-password" className="block text-xs font-bold text-gray-800">
              {pdfMeta.needsPassword
                ? 'Enter Current PDF Password to Remove Protection Permanently'
                : 'PDF Password (Optional — leave blank to strip print/copy restrictions)'}
            </label>
            <div className="relative">
              <input
                id="pdf-unlock-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={pdfMeta.needsPassword ? 'e.g. RAJU1998 or DDMMYYYY' : 'Optional'}
                autoComplete="off"
                className="w-full pr-10 pl-3.5 py-2.5 text-sm border border-[#9AA3C8] rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#414FA8] text-gray-900"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 px-3 text-gray-500 hover:text-gray-800 cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {/* Indian Document Password Hints */}
            <div className="p-3 rounded bg-blue-50/70 border border-blue-100 text-[11px] text-blue-900 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                <span>Common Indian PDF Password Formats:</span>
              </div>
              <p>
                • <strong>e-Aadhaar PDF:</strong> First 4 CAPITAL letters of your name + Birth Year (e.g. Name: <em>Rahul Kumar</em>, Year: <em>1999</em> → <code>RAHU1999</code>)
              </p>
              <p>
                • <strong>e-PAN PDF:</strong> Date of Birth in <code>DDMMYYYY</code> format (e.g. <code>15081998</code>)
              </p>
            </div>
          </div>

          {/* Quality Selector */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-xs font-bold text-gray-700">Output Clarity:</span>
            <div className="inline-flex rounded-[4px] border border-gray-200 bg-gray-100 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setQualityMode('hd')}
                className={`px-3 py-1.5 rounded-[3px] font-semibold transition-colors cursor-pointer ${
                  qualityMode === 'hd' ? 'bg-white text-[#414FA8] shadow-2xs' : 'text-gray-600'
                }`}
              >
                HD Crisp (Recommended for Aadhaar/Bank)
              </button>
              <button
                type="button"
                onClick={() => setQualityMode('standard')}
                className={`px-3 py-1.5 rounded-[3px] font-semibold transition-colors cursor-pointer ${
                  qualityMode === 'standard' ? 'bg-white text-[#414FA8] shadow-2xs' : 'text-gray-600'
                }`}
              >
                Standard (Smaller File)
              </button>
            </div>
          </div>

          {isProcessing && (
            <div className="space-y-1.5 bg-[#EEF1FB]/60 p-3 rounded border border-[#9AA3C8]/40">
              <div className="flex items-center justify-between text-xs font-semibold text-[#414FA8]">
                <span className="flex items-center gap-1.5">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> {progressMsg}
                </span>
                <span>{progressPct}%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#414FA8] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-3 px-5 rounded-[4px] bg-[#414FA8] hover:bg-[#343f88] disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            {isProcessing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Unlocking PDF...
              </>
            ) : (
              <>
                <Unlock className="h-4 w-4" /> Unlock PDF Permanently (Free)
              </>
            )}
          </button>
        </form>
      )}

      {resultUrl && pdfMeta && (
        <div className="space-y-4">
          <div className="p-4 rounded-[4px] bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-emerald-950">PDF Unlocked Successfully!</h3>
                <p className="text-xs text-emerald-800">
                  {resultPages} {resultPages === 1 ? 'page' : 'pages'} • {formatBytes(resultSize)} • Password removed permanently
                </p>
              </div>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-white text-emerald-700 border border-emerald-200">
              Zero Password Prompt
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={handleDownload}
              className="flex-1 py-3 px-5 rounded-[4px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" /> Download Unlocked PDF ({formatBytes(resultSize)})
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="py-3 px-4 rounded-[4px] border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold cursor-pointer"
            >
              Unlock Another PDF
            </button>
          </div>

          {/* Next Step Workflow */}
          <div className="bg-[#F9FAFB] p-3.5 rounded-[4px] border border-gray-200 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-[#414FA8]" /> Next Helpful PDF Steps
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              <Link
                prefetch={false}
                href="/tools/compress-pdf-140kb"
                className="px-2.5 py-1 rounded bg-white border border-gray-200 hover:border-[#414FA8] hover:text-[#414FA8] font-semibold text-gray-700 transition-colors"
              >
                Compress PDF Under 140KB →
              </Link>
              <Link
                prefetch={false}
                href="/tools/sign-pdf"
                className="px-2.5 py-1 rounded bg-white border border-gray-200 hover:border-[#414FA8] hover:text-[#414FA8] font-semibold text-gray-700 transition-colors"
              >
                Sign This PDF Online →
              </Link>
              <Link
                prefetch={false}
                href="/tools/merge-pdf"
                className="px-2.5 py-1 rounded bg-white border border-gray-200 hover:border-[#414FA8] hover:text-[#414FA8] font-semibold text-gray-700 transition-colors"
              >
                Merge with Marksheet PDF →
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-[11px] text-gray-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Your password and PDF never left your device.
            </span>
            <WhatsAppShareButton
              title="Free Online PDF Password Remover (e-Aadhaar & Bank PDF)"
              message="Remove e-Aadhaar or Bank Statement PDF password safely in 2 seconds without uploading to any server:"
              showCopyLink
            />
          </div>
        </div>
      )}
    </div>
  );
}
