'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Radio, Play, Square, Copy, Check, AlertTriangle, Flashlight, Volume2 } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

const CHAR_TO_MORSE: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.',
  G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..',
  M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
  '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', '!': '-.-.--', '/': '-..-.',
  '-': '-....-', '@': '.--.-.',
};

const MORSE_TO_CHAR: Record<string, string> = Object.fromEntries(
  Object.entries(CHAR_TO_MORSE).map(([k, v]) => [v, k])
);

function encodeMorse(text: string): string {
  return text
    .toUpperCase()
    .trim()
    .split(/\s+/)
    .map((word) =>
      word
        .split('')
        .map((ch) => CHAR_TO_MORSE[ch] || '')
        .filter(Boolean)
        .join(' ')
    )
    .filter(Boolean)
    .join(' / ');
}

function decodeMorse(morse: string): string {
  return morse
    .trim()
    .split(/\s*\/\s*/)
    .map((word) =>
      word
        .trim()
        .split(/\s+/)
        .map((code) => MORSE_TO_CHAR[code] || '')
        .join('')
    )
    .join(' ');
}

export function MorseCodeTool() {
  const [textInput, setTextInput] = useState('SOS HELP');
  const [morseInput, setMorseInput] = useState(() => encodeMorse('SOS HELP'));
  const [wpm, setWpm] = useState<number>(14);
  const [enableSound, setEnableSound] = useState<boolean>(true);
  const [enableScreenFlash, setEnableScreenFlash] = useState<boolean>(true);
  const [isTransmitting, setIsTransmitting] = useState<boolean>(false);
  const [signalLit, setSignalLit] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const stopFlagRef = useRef<boolean>(false);

  const stopTransmission = useCallback(() => {
    stopFlagRef.current = true;
    setIsTransmitting(false);
    setSignalLit(false);
  }, []);

  useEffect(() => {
    return () => {
      stopTransmission();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopTransmission]);

  const handleTextChange = (val: string) => {
    setTextInput(val);
    setMorseInput(encodeMorse(val));
  };

  const handleMorseChange = (val: string) => {
    setMorseInput(val);
    setTextInput(decodeMorse(val));
  };

  const playBeep = (durationMs: number) => {
    if (!enableSound) return;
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
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(650, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 0.008);
    gain.gain.setValueAtTime(0.45, ctx.currentTime + durationMs / 1000 - 0.008);
    gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000 + 0.01);
  };

  const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

  const transmitMorse = async (codeToSend: string) => {
    stopFlagRef.current = false;
    setIsTransmitting(true);

    // PARIS standard: 1 dot unit in ms = 1200 / WPM
    const unitMs = Math.round(1200 / wpm);
    const symbols = codeToSend.trim().split('');

    for (let i = 0; i < symbols.length; i++) {
      if (stopFlagRef.current) break;
      const ch = symbols[i];

      if (ch === '.' || ch === '-') {
        const dur = ch === '.' ? unitMs : unitMs * 3;
        setSignalLit(true);
        playBeep(dur);
        await sleep(dur);
        setSignalLit(false);
        await sleep(unitMs); // intra-character gap
      } else if (ch === ' ') {
        await sleep(unitMs * 2); // letter gap
      } else if (ch === '/') {
        await sleep(unitMs * 4); // word gap
      }
    }

    setSignalLit(false);
    setIsTransmitting(false);
  };

  const triggerSOS = () => {
    setTextInput('SOS');
    const sosCode = '... --- ...';
    setMorseInput(sosCode);
    transmitMorse(sosCode);
  };

  const copyMorse = async () => {
    try {
      await navigator.clipboard.writeText(morseInput);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      {/* Live Visual Signal Lamp */}
      <div
        className={`h-28 sm:h-36 flex flex-col items-center justify-center transition-colors duration-75 border-b border-gray-200 ${
          signalLit && enableScreenFlash
            ? 'bg-amber-200 text-slate-950 shadow-[inset_0_0_80px_#FDE047]'
            : 'bg-slate-950 text-slate-300'
        }`}
      >
        <Radio className={`h-8 w-8 mb-1.5 ${signalLit ? 'text-amber-700 scale-110' : 'text-sky-400'}`} />
        <span className="text-xs font-extrabold uppercase tracking-widest">
          {isTransmitting ? (signalLit ? 'SIGNAL ON (FLASH / BEEP)' : 'Transmitting...') : 'Signal Lamp Ready'}
        </span>
      </div>

      <div className="p-5 sm:p-7 space-y-5">
        {/* Bidirectional Text & Morse Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="morse-plain" className="text-xs font-bold text-gray-800 block">
              Plain English Text
            </label>
            <textarea
              id="morse-plain"
              rows={4}
              value={textInput}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder="Type text to convert to Morse code..."
              className="w-full p-3 rounded-[6px] border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="morse-dots" className="text-xs font-bold text-gray-800">
                Morse Code (Dots . &amp; Dashes -)
              </label>
              <button
                type="button"
                onClick={copyMorse}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#414FA8] hover:underline cursor-pointer"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy Morse'}
              </button>
            </div>
            <textarea
              id="morse-dots"
              rows={4}
              value={morseInput}
              onChange={(e) => handleMorseChange(e.target.value)}
              placeholder="... --- ..."
              className="w-full p-3 rounded-[6px] border border-gray-300 text-sm font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
            />
          </div>
        </div>

        {/* Speed & Output Toggles */}
        <div className="p-4 rounded-[6px] bg-gray-50 border border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label className="space-y-1 block text-xs">
            <span className="font-bold text-gray-700 flex justify-between">
              <span>Speed (WPM)</span>
              <span className="font-mono text-[#414FA8]">{wpm} WPM</span>
            </span>
            <input
              type="range"
              min={5}
              max={25}
              value={wpm}
              onChange={(e) => setWpm(Number(e.target.value))}
              className="w-full accent-[#414FA8] cursor-pointer"
            />
          </label>

          <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
            <input
              type="checkbox"
              checked={enableSound}
              onChange={(e) => setEnableSound(e.target.checked)}
              className="accent-[#414FA8]"
            />
            <Volume2 className="h-4 w-4 text-[#414FA8]" />
            650 Hz CW Beep Sound
          </label>

          <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
            <input
              type="checkbox"
              checked={enableScreenFlash}
              onChange={(e) => setEnableScreenFlash(e.target.checked)}
              className="accent-[#414FA8]"
            />
            <Flashlight className="h-4 w-4 text-amber-500" />
            Screen Light Strobe
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => (isTransmitting ? stopTransmission() : transmitMorse(morseInput))}
            disabled={!morseInput.trim()}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-[6px] text-sm font-bold shadow cursor-pointer disabled:opacity-50 ${
              isTransmitting
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-[#414FA8] hover:bg-[#35408D] text-white'
            }`}
          >
            {isTransmitting ? (
              <>
                <Square className="h-4 w-4 fill-current" />
                Stop Transmission
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                Transmit Flash &amp; Sound
              </>
            )}
          </button>

          <button
            type="button"
            onClick={triggerSOS}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[6px] bg-rose-50 hover:bg-rose-100 border border-rose-300 text-rose-800 text-xs sm:text-sm font-extrabold cursor-pointer"
          >
            <AlertTriangle className="h-4 w-4 text-rose-600" />
            Quick SOS Signal (... --- ...)
          </button>
        </div>

        <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Learn Morse code, decode dots &amp; dashes, or flash emergency SOS signals:
          </span>
          <WhatsAppShareButton
            url="https://www.sizesnap.in/tools/morse-code-transmitter"
            title="Morse Code Translator, Sound & Flashlight Transmitter"
            message="Translate text to Morse code and transmit via sound beeps & screen flashlight:"
            showCopyLink
          />
        </div>
      </div>
    </div>
  );
}
