'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookmarkCheck, Plus, Trash2, ArrowUpRight, AlertCircle, RotateCcw } from 'lucide-react';

export interface CyberPreset {
  id: string;
  name: string;
  photoKb: number;
  signatureKb: number;
  pdfKb: number;
  isDefault?: boolean;
}

const STORAGE_KEY = 'sizesnap_cyber_presets_v1';
const MAX_PRESETS = 12;

const DEFAULT_PRESETS: CyberPreset[] = [
  {
    id: 'default-ssc-police',
    name: 'SSC / UP Police Pack',
    photoKb: 50,
    signatureKb: 20,
    pdfKb: 140,
    isDefault: true,
  },
  {
    id: 'default-scholarship',
    name: 'Scholarship / NSP Pack',
    photoKb: 100,
    signatureKb: 20,
    pdfKb: 100,
    isDefault: true,
  },
];

interface CyberCafePresetBarProps {
  locale?: 'en' | 'hi';
}

export function CyberCafePresetBar({ locale = 'en' }: CyberCafePresetBarProps) {
  const isHi = locale === 'hi';
  const [presets, setPresets] = useState<CyberPreset[]>(DEFAULT_PRESETS);
  const [isAdding, setIsAdding] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [photoKbInput, setPhotoKbInput] = useState('50');
  const [signKbInput, setSignKbInput] = useState('20');
  const [pdfKbInput, setPdfKbInput] = useState('140');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed) && parsed.length > 0) {
          const valid = parsed.filter(
            (item): item is CyberPreset =>
              Boolean(item) &&
              typeof item === 'object' &&
              typeof (item as CyberPreset).id === 'string' &&
              typeof (item as CyberPreset).name === 'string' &&
              typeof (item as CyberPreset).photoKb === 'number' &&
              typeof (item as CyberPreset).signatureKb === 'number' &&
              typeof (item as CyberPreset).pdfKb === 'number'
          );
          if (valid.length > 0) {
            setPresets(valid.slice(0, MAX_PRESETS));
          }
        }
      } catch {
        // Ignore corrupted localStorage values gracefully
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const persistPresets = (next: CyberPreset[]) => {
    setPresets(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota / privacy mode storage errors
    }
  };

  const handleAddPreset = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = nameInput.trim();
    if (!trimmedName || trimmedName.length < 2) {
      setFormError(
        isHi
          ? 'कृपया फॉर्म का नाम लिखें (कम से कम 2 अक्षर, जैसे UP Scholarship)।'
          : 'Enter a preset name (at least 2 characters, e.g. State Scholarship).'
      );
      return;
    }
    if (trimmedName.length > 48) {
      setFormError(
        isHi
          ? 'नाम 48 अक्षरों से छोटा रखें।'
          : 'Keep preset name under 48 characters.'
      );
      return;
    }

    const photoKb = Number.parseInt(photoKbInput, 10);
    const signatureKb = Number.parseInt(signKbInput, 10);
    const pdfKb = Number.parseInt(pdfKbInput, 10);

    if (
      !Number.isFinite(photoKb) ||
      photoKb < 5 ||
      photoKb > 500 ||
      !Number.isFinite(signatureKb) ||
      signatureKb < 5 ||
      signatureKb > 200 ||
      !Number.isFinite(pdfKb) ||
      pdfKb < 20 ||
      pdfKb > 1500
    ) {
      setFormError(
        isHi
          ? 'सही साइज भरें: फोटो 5–500 KB, सिग्नेचर 5–200 KB, PDF 20–1500 KB।'
          : 'Enter valid limits: Photo 5–500 KB, Signature 5–200 KB, PDF 20–1500 KB.'
      );
      return;
    }

    if (presets.length >= MAX_PRESETS) {
      setFormError(
        isHi
          ? `अधिकतम ${MAX_PRESETS} प्रीसेट सेव हो सकते हैं—नया जोड़ने के लिए एक पुराना हटाएं।`
          : `You can save up to ${MAX_PRESETS} presets. Remove one before adding another.`
      );
      return;
    }

    const newPreset: CyberPreset = {
      id: `custom-${Date.now()}`,
      name: trimmedName,
      photoKb,
      signatureKb,
      pdfKb,
      isDefault: false,
    };

    persistPresets([newPreset, ...presets]);
    setNameInput('');
    setIsAdding(false);
  };

  const handleDeletePreset = (id: string) => {
    const next = presets.filter((p) => p.id !== id);
    persistPresets(next.length > 0 ? next : DEFAULT_PRESETS);
  };

  const handleResetDefaults = () => {
    setFormError(null);
    persistPresets(DEFAULT_PRESETS);
  };

  const imgBase = isHi ? '/hi/tools/reduce-image-size-in-kb' : '/tools/reduce-image-size-in-kb';

  return (
    <section
      aria-label={isHi ? 'साइबर कैफे कस्टम फॉर्म प्रीसेट' : 'Cyber Cafe Saved Form Presets'}
      className="bg-white p-4 sm:p-5 rounded-[6px] border border-gray-200 shadow-xs space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-3">
        <div className="space-y-1">
          <h2 className="text-sm sm:text-base font-bold text-gray-900 flex items-center gap-2">
            <BookmarkCheck className="h-4 w-4 text-[#414FA8] shrink-0" />
            <span>
              {isHi
                ? 'साइबर कैफे व डेली फॉर्म प्रीसेट (1-क्लिक लॉन्च)'
                : 'Cyber Cafe & Daily Form Presets (Saved Locally)'}
            </span>
          </h2>
          <p className="text-xs text-gray-600 leading-relaxed">
            {isHi
              ? 'अपने रोज़ाना के फॉर्म (स्कॉलरशिप, राज्य भर्ती, पासपोर्ट) की फोटो/सिग्नेचर/PDF KB सीमा सेव करें और 1 क्लिक में सीधे टूल खोलें।'
              : 'Save custom Photo, Signature & PDF KB presets in your browser for repeat CSC / Cyber Cafe or exam workflows.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {presets.some((p) => !p.isDefault) && (
            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-[4px] border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              title={isHi ? 'डिफ़ॉल्ट प्रीसेट वापस लाएं' : 'Reset presets to defaults'}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{isHi ? 'रीसेट' : 'Reset'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setFormError(null);
              setIsAdding((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-[4px] bg-[#414FA8] hover:bg-[#35418D] text-white text-xs font-semibold transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{isAdding ? (isHi ? 'बंद करें' : 'Close') : (isHi ? 'नया प्रीसेट जोड़ें' : 'Add Preset')}</span>
          </button>
        </div>
      </div>

      {isAdding && (
        <form
          onSubmit={handleAddPreset}
          className="p-3.5 sm:p-4 rounded-[4px] bg-gray-50 border border-gray-200 space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-1">
              <label htmlFor="preset-name" className="block text-[11px] font-semibold text-gray-700 mb-1">
                {isHi ? 'फॉर्म / पोर्टल का नाम' : 'Form / Portal Name'}
              </label>
              <input
                id="preset-name"
                type="text"
                maxLength={48}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder={isHi ? 'जैसे: UP Scholarship 2026' : 'e.g. State Police 2026'}
                className="w-full min-h-[40px] px-3 py-1.5 text-xs bg-white border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>
            <div>
              <label htmlFor="preset-photo-kb" className="block text-[11px] font-semibold text-gray-700 mb-1">
                {isHi ? 'फोटो टारगेट (KB)' : 'Photo Target (KB)'}
              </label>
              <input
                id="preset-photo-kb"
                type="number"
                min={5}
                max={500}
                value={photoKbInput}
                onChange={(e) => setPhotoKbInput(e.target.value)}
                className="w-full min-h-[40px] px-3 py-1.5 text-xs tabular-nums bg-white border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>
            <div>
              <label htmlFor="preset-sign-kb" className="block text-[11px] font-semibold text-gray-700 mb-1">
                {isHi ? 'सिग्नेचर टारगेट (KB)' : 'Signature Target (KB)'}
              </label>
              <input
                id="preset-sign-kb"
                type="number"
                min={5}
                max={200}
                value={signKbInput}
                onChange={(e) => setSignKbInput(e.target.value)}
                className="w-full min-h-[40px] px-3 py-1.5 text-xs tabular-nums bg-white border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>
            <div>
              <label htmlFor="preset-pdf-kb" className="block text-[11px] font-semibold text-gray-700 mb-1">
                {isHi ? 'PDF टारगेट (KB)' : 'PDF Target (KB)'}
              </label>
              <input
                id="preset-pdf-kb"
                type="number"
                min={20}
                max={1500}
                value={pdfKbInput}
                onChange={(e) => setPdfKbInput(e.target.value)}
                className="w-full min-h-[40px] px-3 py-1.5 text-xs tabular-nums bg-white border border-gray-300 rounded-[4px] focus:outline-none focus:border-[#414FA8]"
              />
            </div>
          </div>

          {formError && (
            <div className="flex items-start gap-2 text-xs text-red-700 bg-red-50 border border-red-200 rounded-[4px] px-3 py-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setFormError(null);
                setIsAdding(false);
              }}
              className="px-3 py-2 min-h-[40px] rounded-[4px] border border-gray-300 bg-white text-xs font-medium text-gray-700 hover:bg-gray-100"
            >
              {isHi ? 'रद्द करें' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="px-4 py-2 min-h-[40px] rounded-[4px] bg-[#414FA8] hover:bg-[#35418D] text-white text-xs font-semibold"
            >
              {isHi ? 'ब्राउज़र में सेव करें' : 'Save Preset'}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {presets.map((preset) => (
          <div
            key={preset.id}
            className="p-3.5 rounded-[4px] border border-gray-200 bg-gray-50/70 flex flex-col justify-between gap-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                {preset.name}
              </h3>
              {!preset.isDefault && (
                <button
                  type="button"
                  onClick={() => handleDeletePreset(preset.id)}
                  aria-label={`${isHi ? 'हटाएं' : 'Delete'} ${preset.name}`}
                  className="p-1.5 min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-[4px] text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <Link
                prefetch={false}
                href={`${imgBase}?kb=${preset.photoKb}`}
                className="min-h-[40px] px-2.5 py-1.5 rounded-[4px] border border-gray-200 bg-white hover:border-[#414FA8] hover:text-[#414FA8] text-gray-800 font-semibold flex items-center justify-between gap-1 transition-colors tabular-nums"
              >
                <span className="truncate">{isHi ? 'फोटो' : 'Photo'} {preset.photoKb}KB</span>
                <ArrowUpRight className="h-3 w-3 shrink-0 text-gray-400" />
              </Link>
              <Link
                prefetch={false}
                href={`${imgBase}?kb=${preset.signatureKb}`}
                className="min-h-[40px] px-2.5 py-1.5 rounded-[4px] border border-gray-200 bg-white hover:border-[#414FA8] hover:text-[#414FA8] text-gray-800 font-semibold flex items-center justify-between gap-1 transition-colors tabular-nums"
              >
                <span className="truncate">{isHi ? 'साइन' : 'Sign'} {preset.signatureKb}KB</span>
                <ArrowUpRight className="h-3 w-3 shrink-0 text-gray-400" />
              </Link>
              <Link
                prefetch={false}
                href={`/tools/compress-pdf?kb=${preset.pdfKb}`}
                className="min-h-[40px] px-2.5 py-1.5 rounded-[4px] border border-gray-200 bg-white hover:border-[#414FA8] hover:text-[#414FA8] text-gray-800 font-semibold flex items-center justify-between gap-1 transition-colors tabular-nums"
              >
                <span className="truncate">PDF {preset.pdfKb}KB</span>
                <ArrowUpRight className="h-3 w-3 shrink-0 text-gray-400" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
