'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Square, Minus, Plus, Hand, Volume2 } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

type SoundStyle = 'woodblock' | 'click' | 'hihat';

const TIME_SIGNATURES = [
  { label: '2/4', beats: 2 },
  { label: '3/4', beats: 3 },
  { label: '4/4', beats: 4 },
  { label: '6/8', beats: 6 },
];

function getTempoMarking(bpm: number): string {
  if (bpm < 60) return 'Largo (Very Slow)';
  if (bpm < 76) return 'Adagio (Slow)';
  if (bpm < 108) return 'Andante (Walking Pace)';
  if (bpm < 120) return 'Moderato (Moderate)';
  if (bpm < 156) return 'Allegro (Fast & Bright)';
  if (bpm < 176) return 'Vivace (Lively)';
  return 'Presto (Very Fast)';
}

export function MetronomeTool() {
  const [bpm, setBpm] = useState<number>(100);
  const [beatsPerMeasure, setBeatsPerMeasure] = useState<number>(4);
  const [soundStyle, setSoundStyle] = useState<SoundStyle>('woodblock');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentBeat, setCurrentBeat] = useState<number>(0);
  const [tapCount, setTapCount] = useState<number>(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerIdRef = useRef<number | null>(null);
  const nextNoteTimeRef = useRef<number>(0);
  const beatIndexRef = useRef<number>(0);
  const bpmRef = useRef<number>(100);
  const beatsRef = useRef<number>(4);
  const styleRef = useRef<SoundStyle>('woodblock');
  const tapTimestampsRef = useRef<number[]>([]);

  useEffect(() => {
    bpmRef.current = bpm;
  }, [bpm]);

  useEffect(() => {
    beatsRef.current = beatsPerMeasure;
  }, [beatsPerMeasure]);

  useEffect(() => {
    styleRef.current = soundStyle;
  }, [soundStyle]);

  const stopMetronome = useCallback(() => {
    if (timerIdRef.current !== null) {
      window.clearInterval(timerIdRef.current);
      timerIdRef.current = null;
    }
    setIsPlaying(false);
    setCurrentBeat(0);
  }, []);

  useEffect(() => {
    return () => {
      stopMetronome();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopMetronome]);

  const scheduleClick = useCallback((time: number, isAccent: boolean) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const style = styleRef.current;

    if (style === 'woodblock') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(isAccent ? 1180 : 820, time);
      osc.frequency.exponentialRampToValueAtTime(isAccent ? 620 : 420, time + 0.045);
      gain.gain.setValueAtTime(isAccent ? 0.75 : 0.45, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.055);
    } else if (style === 'click') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(isAccent ? 1500 : 1000, time);
      gain.gain.setValueAtTime(isAccent ? 0.65 : 0.4, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.03);
    } else {
      osc.type = 'square';
      osc.frequency.setValueAtTime(isAccent ? 2200 : 1650, time);
      gain.gain.setValueAtTime(isAccent ? 0.35 : 0.2, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.025);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.07);
  }, []);

  const startMetronome = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    beatIndexRef.current = 0;
    nextNoteTimeRef.current = ctx.currentTime + 0.05;
    setIsPlaying(true);

    // High-accuracy Web Audio lookahead scheduler (25ms tick, 100ms lookahead)
    timerIdRef.current = window.setInterval(() => {
      if (!audioCtxRef.current) return;
      const now = audioCtxRef.current.currentTime;
      while (nextNoteTimeRef.current < now + 0.1) {
        const beatNum = beatIndexRef.current;
        const isAccent = beatNum === 0;
        const scheduledTime = nextNoteTimeRef.current;
        scheduleClick(scheduledTime, isAccent);

        const delayMs = Math.max(0, (scheduledTime - now) * 1000);
        window.setTimeout(() => {
          setCurrentBeat(beatNum + 1);
        }, delayMs);

        const secondsPerBeat = 60.0 / bpmRef.current;
        nextNoteTimeRef.current += secondsPerBeat;
        beatIndexRef.current = (beatIndexRef.current + 1) % beatsRef.current;
      }
    }, 25);
  };

  const handleTapTempo = () => {
    const now = performance.now();
    const taps = tapTimestampsRef.current;
    if (taps.length > 0 && now - taps[taps.length - 1] > 2200) {
      tapTimestampsRef.current = [now];
      setTapCount(1);
      return;
    }
    taps.push(now);
    if (taps.length > 8) taps.shift();
    setTapCount(taps.length);

    if (taps.length >= 2) {
      let sumDiff = 0;
      for (let i = 1; i < taps.length; i++) {
        sumDiff += taps[i] - taps[i - 1];
      }
      const avgMs = sumDiff / (taps.length - 1);
      const calcBpm = Math.round(60000 / avgMs);
      setBpm(Math.min(240, Math.max(30, calcBpm)));
    }
  };

  const adjustBpm = (delta: number) => {
    setBpm((prev) => Math.min(240, Math.max(30, prev + delta)));
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      <div className="p-5 sm:p-8 flex flex-col items-center space-y-6">
        {/* Beat Visual Dots */}
        <div className="flex items-center justify-center gap-3">
          {Array.from({ length: beatsPerMeasure }).map((_, idx) => {
            const beatNumber = idx + 1;
            const active = isPlaying && currentBeat === beatNumber;
            const isFirst = idx === 0;
            return (
              <div
                key={idx}
                className={`h-10 w-10 sm:h-12 sm:w-12 rounded-full flex items-center justify-center font-extrabold text-sm border-2 transition-all duration-75 ${
                  active
                    ? isFirst
                      ? 'bg-rose-600 border-rose-700 text-white scale-115 shadow-lg'
                      : 'bg-[#414FA8] border-indigo-700 text-white scale-110 shadow-md'
                    : 'bg-gray-100 border-gray-300 text-gray-500'
                }`}
              >
                {beatNumber}
              </div>
            );
          })}
        </div>

        {/* BPM Big Readout + +/- */}
        <div className="text-center space-y-1">
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => adjustBpm(-1)}
              className="h-11 w-11 rounded-full bg-gray-100 hover:bg-gray-200 border border-gray-300 flex items-center justify-center text-gray-800 cursor-pointer"
              aria-label="Decrease BPM by 1"
            >
              <Minus className="h-5 w-5" />
            </button>

            <div className="min-w-[130px]">
              <span className="text-5xl sm:text-6xl font-extrabold font-mono text-gray-900">
                {bpm}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#414FA8] block">
                BPM • {getTempoMarking(bpm)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => adjustBpm(1)}
              className="h-11 w-11 rounded-full bg-gray-100 hover:bg-gray-200 border border-gray-300 flex items-center justify-center text-gray-800 cursor-pointer"
              aria-label="Increase BPM by 1"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* BPM Slider */}
        <div className="w-full max-w-md space-y-2">
          <input
            type="range"
            min={30}
            max={240}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="w-full accent-[#414FA8] cursor-pointer"
            aria-label="Tempo BPM slider"
          />
          <div className="flex justify-between text-[11px] font-mono text-gray-500">
            <span>30 BPM</span>
            <span>120 BPM</span>
            <span>240 BPM</span>
          </div>
        </div>

        {/* Play & Tap Tempo Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={isPlaying ? stopMetronome : startMetronome}
            className={`inline-flex items-center gap-2 px-7 py-3 rounded-[6px] text-sm font-bold shadow cursor-pointer ${
              isPlaying
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-[#414FA8] hover:bg-[#35408D] text-white'
            }`}
          >
            {isPlaying ? (
              <>
                <Square className="h-4 w-4 fill-current" />
                Stop Metronome
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                Start Metronome
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleTapTempo}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[6px] bg-amber-50 hover:bg-amber-100 border-2 border-amber-300 text-amber-950 text-sm font-extrabold active:scale-95 transition-transform cursor-pointer"
          >
            <Hand className="h-4 w-4 text-amber-700" />
            Tap Tempo {tapCount > 1 ? `(${tapCount} taps)` : ''}
          </button>
        </div>

        {/* Time Signature & Sound Style */}
        <div className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 space-y-2">
            <span className="text-xs font-bold text-gray-800 block">Time Signature</span>
            <div className="grid grid-cols-4 gap-1.5">
              {TIME_SIGNATURES.map((ts) => (
                <button
                  key={ts.label}
                  type="button"
                  onClick={() => setBeatsPerMeasure(ts.beats)}
                  className={`py-1.5 rounded text-xs font-bold border cursor-pointer ${
                    beatsPerMeasure === ts.beats
                      ? 'bg-[#414FA8] text-white border-[#414FA8]'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {ts.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-[6px] bg-gray-50 border border-gray-200 space-y-2">
            <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
              <Volume2 className="h-3.5 w-3.5 text-[#414FA8]" />
              Click Tone
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(['woodblock', 'click', 'hihat'] as SoundStyle[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSoundStyle(st)}
                  className={`py-1.5 rounded text-xs font-bold border capitalize cursor-pointer ${
                    soundStyle === st
                      ? 'bg-[#414FA8] text-white border-[#414FA8]'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Practice guitar, tabla, piano, vocals, or find any song&apos;s exact BPM:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/metronome"
            title="Online Metronome & Tap BPM Counter"
            message="Zero-drift online metronome with Tap BPM counter for guitar, piano & tabla practice:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
