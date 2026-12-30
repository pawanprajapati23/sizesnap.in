'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Upload,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Trash2,
  ShieldCheck,
  ScanEye,
  AlertCircle,
} from 'lucide-react';
import { formatBytes } from '@/lib/format-utils';

type ExamStandardId = 'upsc' | 'ssc' | 'neet' | 'ibps' | 'pan' | 'passport';

interface ExamStandard {
  id: ExamStandardId;
  name: string;
  sublabel: string;
  minKb: number;
  maxKb: number;
  minWidth: number;
  minHeight: number;
  expectedAspectMin: number;
  expectedAspectMax: number;
  aspectLabel: string;
  requireWhiteBg: boolean;
  fixHref: string;
  fixLabel: string;
}

const STANDARDS: Record<ExamStandardId, ExamStandard> = {
  upsc: {
    id: 'upsc',
    name: 'UPSC OTR (CSE, NDA, CDS)',
    sublabel: '20–200 KB · Min 350 px · White BG',
    minKb: 20,
    maxKb: 200,
    minWidth: 350,
    minHeight: 350,
    expectedAspectMin: 0.72,
    expectedAspectMax: 1.05,
    aspectLabel: '3.5×4.5 cm or Square (350–1000 px)',
    requireWhiteBg: true,
    fixHref: '/exams/upsc-photo-signature-resizer',
    fixLabel: 'Open UPSC Photo & Sign Resizer',
  },
  ssc: {
    id: 'ssc',
    name: 'SSC (CGL, CHSL, GD, MTS)',
    sublabel: '20–50 KB · 3.5×4.5 cm · Plain BG',
    minKb: 20,
    maxKb: 50,
    minWidth: 160,
    minHeight: 200,
    expectedAspectMin: 0.7,
    expectedAspectMax: 0.86,
    aspectLabel: '3.5 × 4.5 cm Portrait (~0.78 ratio)',
    requireWhiteBg: true,
    fixHref: '/exams/ssc-photo-signature-resizer',
    fixLabel: 'Open SSC Photo Resizer',
  },
  neet: {
    id: 'neet',
    name: 'NTA (NEET UG, CUET, JEE)',
    sublabel: '10–200 KB · White BG · 80% Face',
    minKb: 10,
    maxKb: 200,
    minWidth: 180,
    minHeight: 220,
    expectedAspectMin: 0.65,
    expectedAspectMax: 0.88,
    aspectLabel: 'Passport Portrait (2.5×3.5 or 3.5×4.5 cm)',
    requireWhiteBg: true,
    fixHref: '/exams/neet-jee-photo-signature-resizer',
    fixLabel: 'Open NEET / NTA Photo Resizer',
  },
  ibps: {
    id: 'ibps',
    name: 'IBPS / SBI Bank Exams',
    sublabel: '20–50 KB · 200×230 px Preferred',
    minKb: 20,
    maxKb: 50,
    minWidth: 180,
    minHeight: 200,
    expectedAspectMin: 0.76,
    expectedAspectMax: 0.94,
    aspectLabel: '200 × 230 px Portrait (~0.87 ratio)',
    requireWhiteBg: true,
    fixHref: '/exams/ibps-bank-photo-signature-resizer',
    fixLabel: 'Open IBPS 4-in-1 Resizer',
  },
  pan: {
    id: 'pan',
    name: 'PAN Card (UTIITSL / NSDL)',
    sublabel: 'Under 30 KB · 213×213 px Square',
    minKb: 5,
    maxKb: 30,
    minWidth: 200,
    minHeight: 200,
    expectedAspectMin: 0.92,
    expectedAspectMax: 1.08,
    aspectLabel: '1:1 Square (213×213 px, 300 DPI)',
    requireWhiteBg: true,
    fixHref: '/tools/pan-card-photo-resizer',
    fixLabel: 'Open PAN Card Photo Resizer',
  },
  passport: {
    id: 'passport',
    name: 'Indian Passport / Visa',
    sublabel: '10–300 KB · 3.5×4.5 cm (413×531 px)',
    minKb: 10,
    maxKb: 300,
    minWidth: 350,
    minHeight: 450,
    expectedAspectMin: 0.72,
    expectedAspectMax: 0.85,
    aspectLabel: '3.5 × 4.5 cm Portrait (413×531 px)',
    requireWhiteBg: true,
    fixHref: '/tools/visa-photo-maker',
    fixLabel: 'Open Passport & Visa Photo Maker',
  },
};

type CheckStatus = 'pass' | 'warn' | 'fail';

interface CheckItem {
  id: string;
  label: string;
  status: CheckStatus;
  measured: string;
  detail: string;
  fixHref?: string;
  fixLabel?: string;
}

interface AuditReport {
  width: number;
  height: number;
  fileSize: number;
  mimeType: string;
  bgBrightness: number;
  topEdgeClearPct: number;
  subjectFillPct: number;
  checks: CheckItem[];
  passCount: number;
  warnCount: number;
  failCount: number;
}

export function PhotoComplianceCheckerTool() {
  const [examId, setExamId] = useState<ExamStandardId>('upsc');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [report, setReport] = useState<AuditReport | null>(null);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const previewUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = null;
      }
    };
  }, []);

  const analyzePhoto = useCallback(
    async (selectedFile: File, url: string, targetExamId: ExamStandardId) => {
      setAnalyzing(true);
      setErrorMsg(null);
      const standard = STANDARDS[targetExamId];

      try {
        const img = new window.Image();
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error('Could not decode this image in the browser.'));
          img.src = url;
        });

        const width = img.naturalWidth || img.width;
        const height = img.naturalHeight || img.height;

        // Draw downsampled analysis buffer
        const sampleW = 160;
        const sampleH = Math.max(80, Math.round((height / Math.max(1, width)) * sampleW));
        const canvas = document.createElement('canvas');
        canvas.width = sampleW;
        canvas.height = sampleH;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) throw new Error('Canvas analysis context unavailable');

        ctx.drawImage(img, 0, 0, sampleW, sampleH);
        const { data } = ctx.getImageData(0, 0, sampleW, sampleH);

        // 1. Sample top/left/right margin border pixels for background whiteness & uniformity
        let bgLumSum = 0;
        let bgCount = 0;
        let bgBrightCount = 0;
        let bgChromaSum = 0;

        for (let y = 0; y < sampleH; y++) {
          for (let x = 0; x < sampleW; x++) {
            const isTopBand = y < Math.floor(sampleH * 0.1);
            const isLeftRightUpper =
              y < Math.floor(sampleH * 0.55) &&
              (x < Math.floor(sampleW * 0.12) || x >= Math.floor(sampleW * 0.88));
            if (!isTopBand && !isLeftRightUpper) continue;

            const idx = (y * sampleW + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            const chroma = Math.max(r, g, b) - Math.min(r, g, b);

            bgLumSum += lum;
            bgChromaSum += chroma;
            bgCount++;
            if (lum >= 205 && chroma <= 35) {
              bgBrightCount++;
            }
          }
        }

        const avgBgLum = bgCount > 0 ? Math.round(bgLumSum / bgCount) : 0;
        const avgBgChroma = bgCount > 0 ? Math.round(bgChromaSum / bgCount) : 0;
        const topEdgeClearPct = bgCount > 0 ? Math.round((bgBrightCount / bgCount) * 100) : 0;

        // 2. Estimate center subject framing & exposure contrast (center 64% x 72% region)
        let centerNonBg = 0;
        let centerTotal = 0;
        let lumMin = 255;
        let lumMax = 0;
        let centerLumSum = 0;

        const cxStart = Math.floor(sampleW * 0.18);
        const cxEnd = Math.floor(sampleW * 0.82);
        const cyStart = Math.floor(sampleH * 0.14);
        const cyEnd = Math.floor(sampleH * 0.88);

        for (let y = cyStart; y < cyEnd; y++) {
          for (let x = cxStart; x < cxEnd; x++) {
            const idx = (y * sampleW + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            centerTotal++;
            centerLumSum += lum;
            if (lum < lumMin) lumMin = lum;
            if (lum > lumMax) lumMax = lum;
            if (Math.abs(lum - avgBgLum) > 22 || lum < 195) {
              centerNonBg++;
            }
          }
        }

        const subjectFillPct =
          centerTotal > 0 ? Math.round((centerNonBg / centerTotal) * 100) : 0;
        const avgCenterLum = centerTotal > 0 ? Math.round(centerLumSum / centerTotal) : 0;
        const contrastSpread = Math.round(lumMax - lumMin);

        // Build exact check items
        const checks: CheckItem[] = [];

        // Check A: File Format
        const lowerName = selectedFile.name.toLowerCase();
        const isJpeg =
          selectedFile.type === 'image/jpeg' ||
          lowerName.endsWith('.jpg') ||
          lowerName.endsWith('.jpeg');
        checks.push({
          id: 'format',
          label: 'File Format (.JPG / .JPEG)',
          status: isJpeg ? 'pass' : 'fail',
          measured: selectedFile.type ? selectedFile.type.replace('image/', '').toUpperCase() : 'UNKNOWN',
          detail: isJpeg
            ? 'Standard JPEG format accepted by Indian exam portals.'
            : 'Portals reject PNG/WebP/HEIC uploads. Convert to standard .JPG before uploading.',
          fixHref: !isJpeg ? '/tools/png-to-jpg' : undefined,
          fixLabel: !isJpeg ? 'Convert to JPG' : undefined,
        });

        // Check B: File Size KB Bounds
        const sizeKb = selectedFile.size / 1024;
        const sizePass = sizeKb >= standard.minKb && sizeKb <= standard.maxKb;
        checks.push({
          id: 'filesize',
          label: `File Size (${standard.minKb}–${standard.maxKb} KB)`,
          status: sizePass ? 'pass' : 'fail',
          measured: formatBytes(selectedFile.size),
          detail: sizePass
            ? `Inside allowed ${standard.minKb} KB to ${standard.maxKb} KB range.`
            : sizeKb < standard.minKb
            ? `Too small (below ${standard.minKb} KB minimum). Increase file KB safely without blurring.`
            : `Too large (exceeds ${standard.maxKb} KB cap). Compress closer to ${Math.round(
                (standard.minKb + standard.maxKb) / 2
              )} KB.`,
          fixHref: !sizePass
            ? sizeKb < standard.minKb
              ? '/tools/increase-image-size-in-kb'
              : standard.fixHref
            : undefined,
          fixLabel: !sizePass
            ? sizeKb < standard.minKb
              ? 'Increase Image KB'
              : 'Compress to Exact KB'
            : undefined,
        });

        // Check C: Pixel Resolution & Aspect Ratio
        const ratio = width / Math.max(1, height);
        const minResPass = width >= standard.minWidth && height >= standard.minHeight;
        const ratioPass =
          ratio >= standard.expectedAspectMin && ratio <= standard.expectedAspectMax;

        let dimStatus: CheckStatus = 'pass';
        let dimDetail = `Matches ${standard.aspectLabel}.`;
        if (!minResPass || !ratioPass) {
          dimStatus = !minResPass ? 'fail' : 'warn';
          dimDetail = !minResPass
            ? `Resolution (${width}×${height} px) is below ${standard.minWidth}×${standard.minHeight} px minimum.`
            : `Aspect ratio (${ratio.toFixed(2)}) differs from expected ${standard.aspectLabel}. Crop or resize to avoid stretching.`;
        }
        checks.push({
          id: 'dimensions',
          label: 'Pixel Resolution & Aspect Ratio',
          status: dimStatus,
          measured: `${width} × ${height} px`,
          detail: dimDetail,
          fixHref: dimStatus !== 'pass' ? standard.fixHref : undefined,
          fixLabel: dimStatus !== 'pass' ? standard.fixLabel : undefined,
        });

        // Check D: White / Plain Light Background
        let bgStatus: CheckStatus = 'pass';
        let bgDetail = 'Upper and side borders look bright and clean white/off-white.';
        if (avgBgLum < 165 || avgBgChroma > 42 || topEdgeClearPct < 45) {
          bgStatus = avgBgLum < 130 || avgBgChroma > 65 ? 'fail' : 'warn';
          bgDetail =
            avgBgChroma > 42
              ? 'Colored or tinted background detected along borders. Most 2026 forms require a plain white background.'
              : 'Dark shadow or gray wall detected behind head. Clean up to pure white before submitting.';
        }
        checks.push({
          id: 'background',
          label: 'White / Plain Background',
          status: bgStatus,
          measured: `${topEdgeClearPct}% border clean`,
          detail: bgDetail,
          fixHref: bgStatus !== 'pass' ? '/tools/white-background-passport-photo' : undefined,
          fixLabel: bgStatus !== 'pass' ? 'Make Background White' : undefined,
        });

        // Check E: Subject Framing & Exposure Contrast
        let frameStatus: CheckStatus = 'pass';
        let frameDetail = 'Good lighting contrast and centered subject framing in preview area.';
        if (contrastSpread < 70 || avgCenterLum < 55) {
          frameStatus = 'warn';
          frameDetail = 'Photo looks dark or low-contrast. Brighten lighting so face features stay sharp after portal compression.';
        } else if (subjectFillPct < 32) {
          frameStatus = 'warn';
          frameDetail = 'Subject looks too zoomed-out/distant (under ~35% frame). Crop closer so face fills ~75% of the passport frame.';
        } else if (subjectFillPct > 94 && topEdgeClearPct < 20) {
          frameStatus = 'warn';
          frameDetail = 'Photo is tightly cropped near top edge. Leave clean white space above hair.';
        }

        checks.push({
          id: 'framing',
          label: 'Framing & Lighting Contrast',
          status: frameStatus,
          measured: `${subjectFillPct}% center fill`,
          detail: frameDetail,
          fixHref: frameStatus !== 'pass' ? '/tools/crop-image' : undefined,
          fixLabel: frameStatus !== 'pass' ? 'Crop / Reframe Photo' : undefined,
        });

        const passCount = checks.filter((c) => c.status === 'pass').length;
        const warnCount = checks.filter((c) => c.status === 'warn').length;
        const failCount = checks.filter((c) => c.status === 'fail').length;

        setReport({
          width,
          height,
          fileSize: selectedFile.size,
          mimeType: selectedFile.type || 'unknown',
          bgBrightness: avgBgLum,
          topEdgeClearPct,
          subjectFillPct,
          checks,
          passCount,
          warnCount,
          failCount,
        });
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Unable to inspect image.');
      } finally {
        setAnalyzing(false);
      }
    },
    []
  );

  const handleFileChange = (incoming: File) => {
    if (!incoming.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    const nextUrl = URL.createObjectURL(incoming);
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }
    previewUrlRef.current = nextUrl;
    setPreviewUrl(nextUrl);
    setFile(incoming);
    void analyzePhoto(incoming, nextUrl, examId);
  };

  const handleExamSwitch = (nextExam: ExamStandardId) => {
    setExamId(nextExam);
    if (file && previewUrl) {
      void analyzePhoto(file, previewUrl, nextExam);
    }
  };

  const resetChecker = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setFile(null);
    setPreviewUrl(null);
    setReport(null);
    setErrorMsg(null);
  };

  const activeStandard = STANDARDS[examId];

  return (
    <div className="space-y-6">
      {/* Exam Standard Selector */}
      <div className="space-y-2">
        <span className="block text-xs font-bold text-gray-800 uppercase tracking-wider">
          1. Select Target Portal / Exam Rules
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {Object.values(STANDARDS).map((st) => {
            const active = st.id === examId;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => handleExamSwitch(st.id)}
                className={`text-left p-3 rounded-[4px] border transition-colors ${
                  active
                    ? 'border-[#414FA8] bg-[#EEF1FB] text-[#414FA8]'
                    : 'border-gray-200 bg-white hover:border-[#9AA3C8] text-gray-800'
                }`}
              >
                <span className="block text-xs font-bold leading-snug">{st.name}</span>
                <span className="block text-[11px] text-gray-500 mt-0.5">{st.sublabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3 rounded-[4px] bg-red-50 border border-red-200 text-xs text-red-800"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Upload Dropzone */}
      {!previewUrl ? (
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#9AA3C8] hover:border-[#414FA8] bg-[#F8F9FE] rounded-[4px] p-8 text-center cursor-pointer transition-colors">
          <ScanEye className="w-9 h-9 text-[#414FA8] mb-2" />
          <span className="text-sm font-bold text-gray-900">
            Upload Photo to Verify {activeStandard.name} Rules
          </span>
          <span className="text-xs text-gray-500 mt-1 max-w-md">
            Checks JPG format, exact KB bounds, pixel ratio, border whiteness, and framing contrast 100% locally in your browser.
          </span>
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFileChange(f);
            }}
          />
        </label>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Preview Column */}
          <div className="lg:col-span-4 bg-[#F8F9FA] p-4 rounded-[4px] border border-gray-200 space-y-3">
            <div className="flex items-center justify-between border-b border-gray-200 pb-2">
              <span className="text-xs font-bold text-gray-800">Uploaded Photo</span>
              <button
                type="button"
                onClick={resetChecker}
                className="inline-flex items-center gap-1 text-xs text-gray-600 hover:text-red-600 font-medium"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear
              </button>
            </div>

            <div className="aspect-[7/9] w-full max-w-[220px] mx-auto bg-white border border-gray-300 rounded-[4px] overflow-hidden flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Uploaded exam photo compliance preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <label className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-[4px] border border-gray-300 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-800 cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> Test Another Photo
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFileChange(f);
                }}
              />
            </label>

            <div className="flex items-center gap-1.5 text-[11px] text-gray-500 justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Inspected locally · Zero upload</span>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-8 space-y-4">
            {analyzing && (
              <div className="p-4 rounded-[4px] border border-gray-200 bg-white text-xs text-gray-600">
                Inspecting pixels, margins, dimensions, and file size...
              </div>
            )}

            {report && (
              <>
                {/* Verdict Summary */}
                <div
                  className={`p-4 rounded-[4px] border flex flex-wrap items-center justify-between gap-3 ${
                    report.failCount === 0 && report.warnCount === 0
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : report.failCount === 0
                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                      : 'bg-red-50 border-red-200 text-red-900'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {report.failCount === 0 && report.warnCount === 0 ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      ) : report.failCount === 0 ? (
                        <AlertTriangle className="w-4 h-4 text-amber-700" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-700" />
                      )}
                      <span>
                        {report.failCount === 0 && report.warnCount === 0
                          ? `Ready for ${activeStandard.name}`
                          : report.failCount === 0
                          ? `Passed Core Limits (${report.warnCount} Warning)`
                          : `${report.failCount} Rejection Risk Found`}
                      </span>
                    </div>
                    <p className="text-xs opacity-85 font-mono tabular-nums">
                      {report.passCount} Passed · {report.warnCount} Warnings · {report.failCount} Failed
                    </p>
                  </div>

                  <Link
                    prefetch={false}
                    href={activeStandard.fixHref}
                    className="inline-flex items-center gap-1.5 py-2 px-3.5 rounded-[4px] bg-[#414FA8] hover:bg-[#34408D] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    {activeStandard.fixLabel} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Individual Checks */}
                <div className="divide-y divide-gray-200 border border-gray-200 rounded-[4px] bg-white">
                  {report.checks.map((item) => (
                    <div key={item.id} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          {item.status === 'pass' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : item.status === 'warn' ? (
                            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                          )}
                          <span className="text-xs sm:text-sm font-bold text-gray-900">
                            {item.label}
                          </span>
                          <span className="text-xs font-mono tabular-nums text-gray-600">
                            · {item.measured}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 pl-6 leading-relaxed">{item.detail}</p>
                      </div>

                      {item.fixHref && item.fixLabel && (
                        <Link
                          prefetch={false}
                          href={item.fixHref}
                          className="ml-6 sm:ml-0 shrink-0 inline-flex items-center gap-1 py-1.5 px-3 rounded-[4px] border border-[#9AA3C8] hover:border-[#414FA8] bg-[#F8F9FE] text-[#414FA8] text-xs font-semibold transition-colors whitespace-nowrap"
                        >
                          {item.fixLabel} <ArrowRight className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
