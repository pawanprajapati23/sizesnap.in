'use client';

import React, { useState, useRef } from 'react';
import { Fingerprint, RotateCcw, Grid, Maximize2, Minimize2 } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

interface TouchPoint {
  id: number;
  x: number;
  y: number;
  color: string;
}

const TOUCH_COLORS = [
  '#EF4444',
  '#3B82F6',
  '#10B981',
  '#F59E0B',
  '#8B5CF6',
  '#EC4899',
  '#06B6D4',
  '#F97316',
  '#14B8A6',
  '#6366F1',
];

const GRID_COLS = 8;
const GRID_ROWS = 5;

export function MultiTouchTestTool() {
  const [mode, setMode] = useState<'multitouch' | 'deadzone'>('multitouch');
  const [points, setPoints] = useState<TouchPoint[]>([]);
  const [maxTouches, setMaxTouches] = useState<number>(0);
  const [totalTaps, setTotalTaps] = useState<number>(0);
  const [touchedCells, setTouchedCells] = useState<Set<number>>(() => new Set());
  const [fullscreen, setFullscreen] = useState(false);

  const areaRef = useRef<HTMLDivElement | null>(null);
  const activeMapRef = useRef<Map<number, TouchPoint>>(new Map());

  const syncPoints = () => {
    const arr = Array.from(activeMapRef.current.values());
    setPoints(arr);
    setMaxTouches((prev) => Math.max(prev, arr.length));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    const color = TOUCH_COLORS[activeMapRef.current.size % TOUCH_COLORS.length];
    activeMapRef.current.set(e.pointerId, { id: e.pointerId, x, y, color });
    setTotalTaps((n) => n + 1);
    syncPoints();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!activeMapRef.current.has(e.pointerId)) return;
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const existing = activeMapRef.current.get(e.pointerId);
    if (!existing) return;
    activeMapRef.current.set(e.pointerId, {
      ...existing,
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
    syncPoints();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    activeMapRef.current.delete(e.pointerId);
    syncPoints();
  };

  const markGridCell = (index: number) => {
    setTouchedCells((prev) => {
      if (prev.has(index)) return prev;
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  };

  const handleGridPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons === 0 && e.pointerType === 'mouse') return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const idxAttr = el?.getAttribute('data-cell-idx');
    if (idxAttr !== null && idxAttr !== undefined) {
      markGridCell(Number(idxAttr));
    }
  };

  const resetAll = () => {
    activeMapRef.current.clear();
    setPoints([]);
    setMaxTouches(0);
    setTotalTaps(0);
    setTouchedCells(new Set());
  };

  const totalCells = GRID_COLS * GRID_ROWS;
  const gridPct = Math.round((touchedCells.size / totalCells) * 100);

  return (
    <div
      className={
        fullscreen
          ? 'fixed inset-0 z-[100] bg-slate-950 flex flex-col'
          : 'bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden'
      }
    >
      {/* Top Toolbar */}
      <div
        className={`p-3.5 sm:p-4 border-b flex flex-wrap items-center justify-between gap-2.5 ${
          fullscreen ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-gray-200'
        }`}
      >
        <div className="inline-flex rounded-[6px] bg-gray-200/80 p-1">
          <button
            type="button"
            onClick={() => setMode('multitouch')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold cursor-pointer ${
              mode === 'multitouch'
                ? 'bg-white text-[#414FA8] shadow-xs'
                : 'text-gray-700 hover:text-gray-900'
            }`}
          >
            <Fingerprint className="h-3.5 w-3.5" />
            Multi-Touch Points
          </button>
          <button
            type="button"
            onClick={() => setMode('deadzone')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold cursor-pointer ${
              mode === 'deadzone'
                ? 'bg-white text-[#414FA8] shadow-xs'
                : 'text-gray-700 hover:text-gray-900'
            }`}
          >
            <Grid className="h-3.5 w-3.5" />
            Dead-Zone Grid ({gridPct}%)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-gray-300 text-gray-800 text-xs font-semibold hover:bg-gray-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#414FA8] hover:bg-[#35408D] text-white text-xs font-bold cursor-pointer"
          >
            {fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {fullscreen ? 'Exit Fullscreen' : 'Fullscreen Test'}
          </button>
        </div>
      </div>

      {/* Stats Strip */}
      <div
        className={`px-4 py-3 grid grid-cols-3 gap-3 border-b text-center ${
          fullscreen ? 'bg-slate-900/70 border-slate-800 text-white' : 'bg-white border-gray-100'
        }`}
      >
        <div>
          <span className="text-[10px] uppercase font-bold text-gray-400 block">Active Fingers</span>
          <span className="text-xl font-extrabold font-mono text-emerald-500">{points.length}</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-gray-400 block">Max Multi-Touch</span>
          <span className="text-xl font-extrabold font-mono text-indigo-500">{maxTouches}</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-gray-400 block">
            {mode === 'multitouch' ? 'Total Touches' : 'Grid Coverage'}
          </span>
          <span className="text-xl font-extrabold font-mono text-sky-500">
            {mode === 'multitouch' ? totalTaps : `${gridPct}%`}
          </span>
        </div>
      </div>

      {/* Interactive Surface */}
      <div className={fullscreen ? 'flex-1 p-3' : 'p-4 sm:p-5 space-y-4'}>
        {mode === 'multitouch' ? (
          <div
            ref={areaRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative w-full ${
              fullscreen ? 'h-full' : 'h-80 sm:h-96'
            } bg-slate-950 rounded-[8px] border border-slate-800 overflow-hidden select-none touch-none cursor-crosshair`}
          >
            {points.length === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                <Fingerprint className="h-12 w-12 text-slate-600 mb-3" />
                <p className="text-sm font-bold text-slate-200">
                  Place 2, 5, or 10 Fingers on the Pad Simultaneously
                </p>
                <p className="text-xs text-slate-400 mt-1 max-w-sm">
                  Tests multi-touch hardware support, ghost touches, and live X/Y touch coordinates on phones, tablets, and touchscreens.
                </p>
              </div>
            )}

            {points.map((pt, index) => (
              <React.Fragment key={pt.id}>
                {/* Crosshair lines */}
                <div
                  className="absolute inset-x-0 h-px pointer-events-none opacity-40"
                  style={{ top: pt.y, backgroundColor: pt.color }}
                />
                <div
                  className="absolute inset-y-0 w-px pointer-events-none opacity-40"
                  style={{ left: pt.x, backgroundColor: pt.color }}
                />
                {/* Touch Ring */}
                <div
                  className="absolute -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full border-4 flex flex-col items-center justify-center pointer-events-none shadow-lg"
                  style={{
                    left: pt.x,
                    top: pt.y,
                    borderColor: pt.color,
                    backgroundColor: `${pt.color}33`,
                  }}
                >
                  <span className="text-sm font-extrabold text-white">#{index + 1}</span>
                  <span className="text-[9px] font-mono text-white/90">
                    {pt.x},{pt.y}
                  </span>
                </div>
              </React.Fragment>
            ))}
          </div>
        ) : (
          <div
            onPointerMove={handleGridPointerMove}
            className={`grid gap-1.5 select-none touch-none ${fullscreen ? 'h-full' : 'h-80 sm:h-96'}`}
            style={{
              gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: totalCells }).map((_, idx) => {
              const hit = touchedCells.has(idx);
              return (
                <div
                  key={idx}
                  data-cell-idx={idx}
                  onPointerDown={() => markGridCell(idx)}
                  className={`rounded border transition-colors cursor-pointer ${
                    hit
                      ? 'bg-emerald-500 border-emerald-400'
                      : 'bg-slate-900 border-slate-700 hover:bg-slate-800'
                  }`}
                />
              );
            })}
          </div>
        )}

        {!fullscreen && (
          <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-gray-500">
              Checking a second-hand phone or gaming touch response? Share this test:
            </span>
            <WhatsAppShareButton
              url="https://www.sizesnap.in/tools/multi-touch-test"
              title="Multi-Touch Screen & Dead-Zone Tester Online"
              message="Test 10-finger multi-touch & screen dead zones on your phone right in the browser:"
              showCopyLink
            />
          </div>
        )}
      </div>
    </div>
  );
}
