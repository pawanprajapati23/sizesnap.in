'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { jsPDF } from 'jspdf';
import { getPdfJs, getPdfCMapConfig } from '@/lib/pdfjs';
import { formatBytes } from '@/lib/format-utils';
import { trackDownload } from '@/lib/firebase';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';
import {
  Upload,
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
  KeyRound,
  Sparkles,
} from 'lucide-react';

interface LoadedPdf {
  file: File;
  name: string;
  size: number;
  pageCount: number;
}

export function ProtectPdfTool() {
  const [pdfMeta, setPdfMeta] = useState<LoadedPdf | null>(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Permissions
  const [allowPrint, setAllowPrint] = useState(true);
  const [allowCopy, setAllowCopy] = useState(false);
  const [allowModify, setAllowModify] = useState(false);
  const [qualityMode, setQualityMode] = useState<'standard' | 'hd'>('hd');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [progressPct, setProgressPct] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number>(0);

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

  const passwordStrength = (() => {
    if (!password) return { label: '', color: 'bg-gray-200', width: '0%' };
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (score <= 2) return { label: 'Weak', color: 'bg-red-500', width: '33%' };
    if (score <= 3) return { label: 'Medium', color: 'bg-amber-500', width: '66%' };
    return { label: 'Strong', color: 'bg-emerald-600', width: '100%' };
  })();

  const handleFileSelect = async (file: File) => {
    setErrorMsg(null);
    setResultUrl(null);

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMsg('Please select a valid PDF document (.pdf).');
      return;
    }

    setIsAnalyzing(true);
    try {
      const pdfjs = await getPdfJs();
      const buffer = await file.arrayBuffer();
      const doc = await pdfjs.getDocument({
        data: new Uint8Array(buffer),
        ...getPdfCMapConfig(),
      }).promise;
      const pageCount = doc.numPages;
      await doc.destroy();

      setPdfMeta({
        file,
        name: file.name,
        size: file.size,
        pageCount,
      });
    } catch (err: unknown) {
      const pdfErr = err as { name?: string; message?: string };
      if (pdfErr?.name === 'PasswordException') {
        setErrorMsg('This PDF is already password-protected. Use Unlock PDF first if you want to change its password.');
      } else {
        setErrorMsg(`Could not load PDF: ${pdfErr?.message || 'File may be corrupted.'}`);
      }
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

  const handleProtect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfMeta) return;

    if (password.length < 4) {
      setErrorMsg('Please enter a password with at least 4 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please verify both password fields.');
      return;
    }

    setErrorMsg(null);
    setIsProcessing(true);
    setProgressPct(5);
    setProgressMsg('Initializing local PDF encryption...');

    try {
      const pdfjs = await getPdfJs();
      const buffer = await pdfMeta.file.arrayBuffer();
      const srcPdf = await pdfjs.getDocument({
        data: new Uint8Array(buffer),
        ...getPdfCMapConfig(),
      }).promise;

      const totalPages = srcPdf.numPages;
      const renderScale = qualityMode === 'hd' ? 2.0 : 1.5;
      const jpegQuality = qualityMode === 'hd' ? 0.9 : 0.82;

      const permissions: ('print' | 'modify' | 'copy' | 'annot-forms')[] = [];
      if (allowPrint) permissions.push('print');
      if (allowCopy) permissions.push('copy');
      if (allowModify) permissions.push('modify', 'annot-forms');

      const ownerSecret = `${password}_SS_${Math.random().toString(36).slice(2, 10)}`;

      let outDoc: jsPDF | null = null;

      for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        setProgressMsg(`Encrypting page ${pageNum} of ${totalPages}...`);
        setProgressPct(Math.round(10 + (pageNum / totalPages) * 82));

        const page = await srcPdf.getPage(pageNum);
        const origViewport = page.getViewport({ scale: 1.0 });
        const renderViewport = page.getViewport({ scale: renderScale });

        const canvas = document.createElement('canvas');
        canvas.width = Math.round(renderViewport.width);
        canvas.height = Math.round(renderViewport.height);
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas context unavailable.');

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({ canvasContext: ctx, viewport: renderViewport, canvas }).promise;

        const dataUrl = canvas.toDataURL('image/jpeg', jpegQuality);
        const orientation = origViewport.width > origViewport.height ? 'landscape' : 'portrait';

        if (!outDoc) {
          outDoc = new jsPDF({
            orientation,
            unit: 'pt',
            format: [origViewport.width, origViewport.height],
            compress: true,
            encryption: {
              userPassword: password,
              ownerPassword: ownerSecret,
              userPermissions: permissions,
            },
          });
        } else {
          outDoc.addPage([origViewport.width, origViewport.height], orientation);
        }

        outDoc.addImage(dataUrl, 'JPEG', 0, 0, origViewport.width, origViewport.height, undefined, 'FAST');

        canvas.width = 0;
        canvas.height = 0;
      }

      await srcPdf.destroy();

      if (!outDoc) throw new Error('No pages found in PDF.');

      setProgressMsg('Applying encryption keys & saving...');
      setProgressPct(96);

      const finalBlob = outDoc.output('blob');
      cleanupUrls();
      const url = URL.createObjectURL(finalBlob);
      urlsRef.current.push(url);

      setResultUrl(url);
      setResultSize(finalBlob.size);
      setProgressPct(100);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to encrypt PDF.';
      setErrorMsg(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!resultUrl || !pdfMeta) return;
    trackDownload('protect-pdf');
    const base = pdfMeta.name.replace(/\.pdf$/i, '');
    const a = document.createElement('a');
    a.href = resultUrl;
    a.download = `${base}-protected-sizesnap.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const resetAll = () => {
    cleanupUrls();
    setPdfMeta(null);
    setPassword('');
    setConfirmPassword('');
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
              <p className="text-sm font-semibold">Reading PDF pages locally...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2.5">
              <div className="h-12 w-12 rounded-full bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center">
                <Lock className="h-6 w-6" />
              </div>
              <p className="text-sm sm:text-base font-bold text-gray-800">
                Drop PDF Here to Lock with a Password
              </p>
              <p className="text-xs text-gray-500 max-w-md">
                Protect salary slips, Aadhaar copies, bank records, contracts, and legal PDFs with real password encryption directly inside your browser.
              </p>
              <span className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#414FA8] text-white text-xs font-semibold">
                <Upload className="h-3.5 w-3.5" /> Select PDF File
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
        <form onSubmit={handleProtect} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-[4px] bg-[#F9FAFB] border border-gray-200">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded bg-[#EEF1FB] text-[#414FA8] flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-gray-900 truncate">{pdfMeta.name}</p>
                <p className="text-[11px] text-gray-500">
                  {formatBytes(pdfMeta.size)} • {pdfMeta.pageCount} {pdfMeta.pageCount === 1 ? 'page' : 'pages'}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label htmlFor="protect-pw" className="block text-xs font-bold text-gray-800">
                Set Open Password
              </label>
              <div className="relative">
                <input
                  id="protect-pw"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter strong password"
                  autoComplete="new-password"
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
              {password && (
                <div className="space-y-1 pt-0.5">
                  <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full transition-all ${passwordStrength.color}`} style={{ width: passwordStrength.width }} />
                  </div>
                  <span className="text-[11px] font-semibold text-gray-600">
                    Strength: {passwordStrength.label}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="protect-pw-confirm" className="block text-xs font-bold text-gray-800">
                Confirm Password
              </label>
              <input
                id="protect-pw-confirm"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-type password"
                autoComplete="new-password"
                className="w-full px-3.5 py-2.5 text-sm border border-[#9AA3C8] rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#414FA8] text-gray-900"
              />
            </div>
          </div>

          {/* Permissions & Quality */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            <div className="p-3 rounded-[4px] bg-[#F9FAFB] border border-gray-200 space-y-2">
              <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-[#414FA8]" /> Document Permissions
              </span>
              <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowPrint}
                  onChange={(e) => setAllowPrint(e.target.checked)}
                  className="rounded border-gray-300 text-[#414FA8]"
                />
                Allow Printing
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowCopy}
                  onChange={(e) => setAllowCopy(e.target.checked)}
                  className="rounded border-gray-300 text-[#414FA8]"
                />
                Allow Copying Content
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowModify}
                  onChange={(e) => setAllowModify(e.target.checked)}
                  className="rounded border-gray-300 text-[#414FA8]"
                />
                Allow Modifying / Annotations
              </label>
            </div>

            <div className="p-3 rounded-[4px] bg-[#F9FAFB] border border-gray-200 space-y-2">
              <span className="text-xs font-bold text-gray-800 block">Output Quality</span>
              <div className="flex flex-col gap-1.5 text-xs">
                <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
                  <input
                    type="radio"
                    name="protectQuality"
                    checked={qualityMode === 'hd'}
                    onChange={() => setQualityMode('hd')}
                  />
                  <span><strong>HD Crisp</strong> (Recommended for IDs &amp; Bills)</span>
                </label>
                <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
                  <input
                    type="radio"
                    name="protectQuality"
                    checked={qualityMode === 'standard'}
                    onChange={() => setQualityMode('standard')}
                  />
                  <span><strong>Standard</strong> (Smaller size for email/WhatsApp)</span>
                </label>
              </div>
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
                <Loader2 className="h-4 w-4 animate-spin" /> Encrypting PDF...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" /> Lock &amp; Encrypt PDF Now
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
                <h3 className="text-sm font-bold text-emerald-950">PDF Encrypted &amp; Password-Protected!</h3>
                <p className="text-xs text-emerald-800">
                  {pdfMeta.pageCount} {pdfMeta.pageCount === 1 ? 'page' : 'pages'} • {formatBytes(resultSize)} • Password required to open
                </p>
              </div>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-white text-emerald-700 border border-emerald-200">
              Encrypted PDF
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={handleDownload}
              className="flex-1 py-3 px-5 rounded-[4px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" /> Download Protected PDF ({formatBytes(resultSize)})
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="py-3 px-4 rounded-[4px] border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold cursor-pointer"
            >
              Lock Another PDF
            </button>
          </div>

          <div className="bg-[#F9FAFB] p-3.5 rounded-[4px] border border-gray-200 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-[#414FA8]" /> Related PDF Security Tools
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              <Link
                prefetch={false}
                href="/tools/unlock-pdf"
                className="px-2.5 py-1 rounded bg-white border border-gray-200 hover:border-[#414FA8] hover:text-[#414FA8] font-semibold text-gray-700 transition-colors"
              >
                Unlock / Remove PDF Password →
              </Link>
              <Link
                prefetch={false}
                href="/tools/sign-pdf"
                className="px-2.5 py-1 rounded bg-white border border-gray-200 hover:border-[#414FA8] hover:text-[#414FA8] font-semibold text-gray-700 transition-colors"
              >
                Sign PDF Online →
              </Link>
              <Link
                prefetch={false}
                href="/tools/add-watermark-pdf"
                className="px-2.5 py-1 rounded bg-white border border-gray-200 hover:border-[#414FA8] hover:text-[#414FA8] font-semibold text-gray-700 transition-colors"
              >
                Add Confidential Watermark →
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-[11px] text-gray-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Encrypted 100% locally in your browser — password never transmitted.
            </span>
            <WhatsAppShareButton
              title="Free Online Protect PDF with Password Tool"
              message="Lock any sensitive PDF (Aadhaar, Salary Slip, Contract) with a password privately in your browser:"
              showCopyLink
            />
          </div>
        </div>
      )}
    </div>
  );
}
