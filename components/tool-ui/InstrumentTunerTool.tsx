'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Mic, Square, Music, Volume2, AlertCircle } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

interface TuningPreset {
  name: string;
  strings: Array<{ label: string; hz: number }>;
}

const TUNING_PRESETS: TuningPreset[] = [
  {
    name: 'Guitar (Standard EADGBE)',
    strings: [
      { label: 'E2', hz: 82.41 },
      { label: 'A2', hz: 110.0 },
      { label: 'D3', hz: 146.83 },
      { label: 'G3', hz: 196.0 },
      { label: 'B3', hz: 246.94 },
      { label: 'E4', hz: 329.63 },
    ],
  },
  {
    name: 'Ukulele (Standard GCEA)',
    strings: [
      { label: 'G4', hz: 392.0 },
      { label: 'C4', hz: 261.63 },
      { label: 'E4', hz: 329.63 },
      { label: 'A4', hz: 440.0 },
    ],
  },
  {
    name: 'Violin (GDAE)',
    strings: [
      { label: 'G3', hz: 196.0 },
      { label: 'D4', hz: 293.66 },
      { label: 'A4', hz: 440.0 },
      { label: 'E5', hz: 659.25 },
    ],
  },
];

// Normalized autocorrelation pitch detector for musical instruments (65 Hz – 1100 Hz)
function detectPitchAutocorrelation(buf: Float32Array, sampleRate: number): number | null {
  const size = buf.length;
  let rms = 0;
  for (let i = 0; i < size; i++) {
    rms += buf[i] * buf[i];
  }
  rms = Math.sqrt(rms / size);
  if (rms < 0.012) return null; // Too quiet

  const minLag = Math.floor(sampleRate / 1100);
  const maxLag = Math.min(Math.floor(size / 2), Math.floor(sampleRate / 65));

  let bestLag = -1;
  let bestCorr = 0;

  for (let lag = minLag; lag <= maxLag; lag++) {
    let corr = 0;
    let norm1 = 0;
    let norm2 = 0;
    for (let i = 0; i < size - lag; i++) {
      corr += buf[i] * buf[i + lag];
      norm1 += buf[i] * buf[i];
      norm2 += buf[i + lag] * buf[i + lag];
    }
    const denom = Math.sqrt(norm1 * norm2);
    const normalized = denom > 0 ? corr / denom : 0;
    if (normalized > bestCorr) {
      bestCorr = normalized;
      bestLag = lag;
    }
  }

  if (bestCorr < 0.72 || bestLag <= 0) return null;
  return sampleRate / bestLag;
}

function frequencyToNote(freq: number) {
  const midiFloat = 12 * Math.log2(freq / 440) + 69;
  const midi = Math.round(midiFloat);
  const cents = Math.round((midiFloat - midi) * 100);
  const noteName = NOTE_NAMES[((midi % 12) + 12) % 12];
  const octave = Math.floor(midi / 12) - 1;
  return { note: `${noteName}${octave}`, cents };
}

export function InstrumentTunerTool() {
  const [listening, setListening] = useState(false);
  const [detectedHz, setDetectedHz] = useState<number | null>(null);
  const [detectedNote, setDetectedNote] = useState<string>('--');
  const [cents, setCents] = useState<number>(0);
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const [playingTone, setPlayingTone] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const toneOscRef = useRef<OscillatorNode | null>(null);

  const stopTuner = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setListening(false);
  }, []);

  const stopReferenceTone = useCallback(() => {
    if (toneOscRef.current) {
      try {
        toneOscRef.current.stop();
        toneOscRef.current.disconnect();
      } catch {
        // Already stopped
      }
      toneOscRef.current = null;
    }
    setPlayingTone(null);
  }, []);

  useEffect(() => {
    return () => {
      stopTuner();
      stopReferenceTone();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopTuner, stopReferenceTone]);

  const getAudioCtx = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  };

  const startTuner = async () => {
    stopTuner();
    stopReferenceTone();
    setErrorMsg(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg('Microphone API is unavailable in this browser.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      const ctx = getAudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);

      streamRef.current = stream;
      setListening(true);

      const buffer = new Float32Array(analyser.fftSize);
      let lastUpdate = 0;

      const loop = () => {
        if (!streamRef.current) return;
        const now = performance.now();
        if (now - lastUpdate >= 90) {
          lastUpdate = now;
          analyser.getFloatTimeDomainData(buffer);
          const pitch = detectPitchAutocorrelation(buffer, ctx.sampleRate);
          if (pitch) {
            const info = frequencyToNote(pitch);
            setDetectedHz(Number(pitch.toFixed(1)));
            setDetectedNote(info.note);
            setCents(Math.max(-50, Math.min(50, info.cents)));
          }
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
    } catch {
      setErrorMsg('Microphone permission was denied. Allow mic access to tune your guitar or instrument.');
      stopTuner();
    }
  };

  const playReferenceTone = (label: string, hz: number) => {
    if (playingTone === label) {
      stopReferenceTone();
      return;
    }
    stopReferenceTone();
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(hz, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.4);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 2.5);
    toneOscRef.current = osc;
    setPlayingTone(label);
    osc.onended = () => {
      setPlayingTone((curr) => (curr === label ? null : curr));
    };
  };

  const inTune = detectedHz !== null && Math.abs(cents) <= 5;
  const indicatorPct = ((cents + 50) / 100) * 100;
  const activePreset = TUNING_PRESETS[presetIdx];

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      <div className="p-5 sm:p-8 flex flex-col items-center space-y-6">
        {/* Main Chromatic Pitch Display */}
        <div className="w-full max-w-xl p-6 rounded-[8px] bg-slate-950 text-white text-center space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono">A4 = 440 Hz</span>
            <span className={inTune ? 'text-emerald-400 font-bold' : 'text-slate-300'}>
              {detectedHz === null
                ? 'Pluck a string clearly'
                : inTune
                ? 'IN TUNE!'
                : cents < 0
                ? 'Too Flat (Tighten String ↑)'
                : 'Too Sharp (Loosen String ↓)'}
            </span>
          </div>

          <div
            className={`text-6xl sm:text-7xl font-extrabold font-mono transition-colors ${
              inTune ? 'text-emerald-400' : 'text-white'
            }`}
          >
            {detectedNote}
          </div>

          <div className="text-sm font-mono text-sky-300">
            {detectedHz !== null ? `${detectedHz} Hz  (${cents > 0 ? `+${cents}` : cents} cents)` : '-- Hz'}
          </div>

          {/* Cents Tuning Bar */}
          <div className="relative pt-3 pb-1">
            <div className="h-3 rounded-full bg-slate-800 relative overflow-hidden">
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-emerald-500/35" />
              <div className="absolute inset-y-0 left-1/2 w-0.5 bg-emerald-400" />
              {detectedHz !== null && (
                <div
                  className={`absolute top-0 bottom-0 w-3 -ml-1.5 rounded-full transition-all duration-75 ${
                    inTune ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]' : 'bg-amber-400'
                  }`}
                  style={{ left: `${indicatorPct}%` }}
                />
              )}
            </div>
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1.5">
              <span>-50¢ Flat (♭)</span>
              <span className="text-emerald-400 font-bold">0¢ Perfect</span>
              <span>+50¢ Sharp (♯)</span>
            </div>
          </div>

          <button
            type="button"
            onClick={listening ? stopTuner : startTuner}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-[6px] text-sm font-bold shadow cursor-pointer ${
              listening
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-[#6366F1] hover:bg-[#4F46E5] text-white'
            }`}
          >
            {listening ? (
              <>
                <Square className="h-4 w-4 fill-current" />
                Stop Mic Tuner
              </>
            ) : (
              <>
                <Mic className="h-4 w-4" />
                Start Chromatic Mic Tuner
              </>
            )}
          </button>
        </div>

        {errorMsg && (
          <div className="w-full max-w-xl p-3 rounded bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Reference String Tone Generator */}
        <div className="w-full max-w-xl p-4 rounded-[6px] bg-slate-50 border border-gray-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
              <Music className="h-3.5 w-3.5 text-[#414FA8]" />
              Play Reference Tuning Notes (Tune by Ear)
            </span>
            <div className="flex flex-wrap gap-1">
              {TUNING_PRESETS.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setPresetIdx(idx)}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                    presetIdx === idx
                      ? 'bg-[#414FA8] text-white border-[#414FA8]'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {p.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {activePreset.strings.map((str) => {
              const active = playingTone === str.label;
              return (
                <button
                  key={str.label}
                  type="button"
                  onClick={() => playReferenceTone(str.label, str.hz)}
                  className={`p-2.5 rounded-[6px] border text-center transition-all cursor-pointer ${
                    active
                      ? 'bg-[#414FA8] text-white border-[#414FA8] shadow-sm'
                      : 'bg-white text-gray-900 border-gray-200 hover:border-[#414FA8]'
                  }`}
                >
                  <Volume2 className={`h-3.5 w-3.5 mx-auto mb-1 ${active ? 'text-sky-200' : 'text-[#414FA8]'}`} />
                  <span className="text-sm font-extrabold block">{str.label}</span>
                  <span className={`text-[10px] font-mono ${active ? 'text-indigo-100' : 'text-gray-500'}`}>
                    {str.hz} Hz
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Tune acoustic guitar, electric guitar, ukulele, or violin online with zero app install:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/instrument-tuner"
            title="Online Guitar & Chromatic Instrument Tuner"
            message="Tune your guitar, ukulele, or violin accurately right in your browser using mic pitch detection:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
