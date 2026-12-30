'use client';

import React, { useState, useEffect, useCallback } from 'react';
import QRCode from 'qrcode';
import {
  Link2,
  Copy,
  Check,
  ExternalLink,
  QrCode,
  Download,
  BarChart3,
  RefreshCw,
  Trash2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Sparkles,
  Clock,
  MousePointerClick,
} from 'lucide-react';

interface SavedLinkItem {
  code: string;
  shortUrl: string;
  originalUrl: string;
  createdAt: number;
  clicks: number;
  lastClickedAt?: number | null;
}

const STORAGE_KEY = 'sizesnap_short_links_v1';

export function UrlShortenerTool() {
  const [activeTab, setActiveTab] = useState<'shorten' | 'stats'>('shorten');

  // Shorten form
  const [longUrl, setLongUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Result state
  const [result, setResult] = useState<SavedLinkItem | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // History
  const [history, setHistory] = useState<SavedLinkItem[]>([]);
  const [refreshingCode, setRefreshingCode] = useState<string | null>(null);

  // Stats lookup
  const [lookupInput, setLookupInput] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<SavedLinkItem | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setHistory(parsed.slice(0, 10));
        }
      } catch {
        // Ignore invalid storage
      }

      if (typeof window !== 'undefined' && window.location.search.includes('notfound=1')) {
        setError('The short link you opened does not exist or has expired. Create a new one below!');
      }
    });
  }, []);

  const persistHistory = useCallback((items: SavedLinkItem[]) => {
    const trimmed = items.slice(0, 10);
    setHistory(trimmed);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch {
      // Storage full / unavailable
    }
  }, []);

  const generateQr = useCallback(async (urlToEncode: string) => {
    try {
      const dataUrl = await QRCode.toDataURL(urlToEncode, {
        width: 320,
        margin: 2,
        color: {
          dark: '#1E293B',
          light: '#FFFFFF',
        },
      });
      setQrDataUrl(dataUrl);
    } catch {
      setQrDataUrl(null);
    }
  }, []);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      } catch {
        // Ignore clipboard failure
      }
    }
  };

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!longUrl.trim()) {
      setError('Please enter a valid URL.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: longUrl.trim(),
          alias: customAlias.trim() || undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Could not shorten link');
      }

      const item: SavedLinkItem = {
        code: json.code,
        shortUrl: json.shortUrl,
        originalUrl: json.originalUrl,
        createdAt: json.createdAt,
        clicks: json.clicks || 0,
      };

      setResult(item);
      await generateQr(item.shortUrl);

      const updatedHistory = [item, ...history.filter((h) => h.code !== item.code)];
      persistHistory(updatedHistory);
      setLongUrl('');
      setCustomAlias('');
    } catch (err: any) {
      setError(err.message || 'Something went wrong while shortening your link.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefreshStats = async (code: string) => {
    setRefreshingCode(code);
    try {
      const res = await fetch(`/api/shorten?code=${encodeURIComponent(code)}`);
      const json = await res.json();
      if (res.ok && json.success) {
        const updated = history.map((item) =>
          item.code === code
            ? { ...item, clicks: json.clicks || 0, lastClickedAt: json.lastClickedAt }
            : item
        );
        persistHistory(updated);
        if (result?.code === code) {
          setResult((prev) =>
            prev ? { ...prev, clicks: json.clicks || 0, lastClickedAt: json.lastClickedAt } : prev
          );
        }
      }
    } catch {
      // Ignore
    } finally {
      setRefreshingCode(null);
    }
  };

  const handleRemoveHistory = (code: string) => {
    persistHistory(history.filter((item) => item.code !== code));
  };

  const handleLookupStats = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupInput.trim()) return;
    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const res = await fetch(`/api/shorten?code=${encodeURIComponent(lookupInput.trim())}`);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Short link not found');
      }
      setLookupResult({
        code: json.code,
        shortUrl: json.shortUrl,
        originalUrl: json.originalUrl,
        createdAt: json.createdAt,
        clicks: json.clicks || 0,
        lastClickedAt: json.lastClickedAt,
      });
    } catch (err: any) {
      setLookupError(err.message || 'Failed to look up link stats');
    } finally {
      setLookupLoading(false);
    }
  };

  const formatDate = (ts?: number | null) => {
    if (!ts) return 'Never';
    return new Date(ts).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      {/* Mode Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('shorten')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-[4px] text-xs font-bold transition-colors cursor-pointer ${
            activeTab === 'shorten'
              ? 'bg-[#414FA8] text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <Link2 className="w-3.5 h-3.5" />
          <span>Shorten URL &amp; QR</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('stats')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-[4px] text-xs font-bold transition-colors cursor-pointer ${
            activeTab === 'stats'
              ? 'bg-[#414FA8] text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Check Link Clicks</span>
        </button>
      </div>

      {activeTab === 'shorten' ? (
        <>
          {/* URL Shortener Form */}
          <form onSubmit={handleShorten} className="space-y-4">
            <div>
              <label htmlFor="long-url-input" className="block text-xs font-bold text-gray-700 mb-1.5">
                Paste Your Long URL <span className="text-rose-500">*</span>
              </label>
              <input
                id="long-url-input"
                type="text"
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
                placeholder="https://example.com/very/long-url?utm_source=whatsapp..."
                required
                className="w-full px-3.5 py-3 rounded-[4px] border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#414FA8]/30 focus:border-[#414FA8]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-8">
                <label htmlFor="custom-alias-input" className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Custom Short Name (Optional)
                </label>
                <div className="flex items-center rounded-[4px] border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-[#414FA8]/30 focus-within:border-[#414FA8]">
                  <span className="px-3 py-2.5 bg-gray-100 text-xs font-mono text-gray-600 border-r border-gray-300 shrink-0">
                    sizesnap.in/s/
                  </span>
                  <input
                    id="custom-alias-input"
                    type="text"
                    value={customAlias}
                    onChange={(e) => setCustomAlias(e.target.value)}
                    placeholder="my-offer (3–24 chars)"
                    maxLength={24}
                    className="w-full px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="sm:col-span-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[4px] bg-[#414FA8] hover:bg-[#34408A] disabled:opacity-60 text-white text-sm font-bold shadow-xs transition-all cursor-pointer"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>{loading ? 'Shortening...' : 'Shorten Link'}</span>
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 p-3 rounded-[4px] bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
          </form>

          {/* Generated Result + QR Code */}
          {result && (
            <div className="p-5 rounded-lg border border-indigo-200 bg-[#F7F9FF] space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                      <Check className="w-3 h-3" /> Short Link Ready
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRefreshStats(result.code)}
                      className="inline-flex items-center gap-1 text-[11px] text-[#414FA8] hover:underline font-semibold cursor-pointer"
                    >
                      <MousePointerClick className="w-3 h-3" />
                      <span>{result.clicks} clicks</span>
                      <RefreshCw className={`w-3 h-3 ${refreshingCode === result.code ? 'animate-spin' : ''}`} />
                    </button>
                  </div>

                  <p className="text-lg sm:text-xl font-extrabold text-[#414FA8] break-all font-mono">
                    {result.shortUrl}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    Destination: {result.originalUrl}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(result.shortUrl, 'result')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[4px] bg-[#414FA8] hover:bg-[#34408A] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    {copiedId === 'result' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === 'result' ? 'Copied!' : 'Copy Link'}</span>
                  </button>

                  <a
                    href={result.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[4px] border border-gray-300 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Test</span>
                  </a>
                </div>
              </div>

              {/* Scannable QR Code Card */}
              {qrDataUrl && (
                <div className="pt-4 border-t border-indigo-100 flex flex-col sm:flex-row items-center gap-4">
                  <div className="p-2 bg-white rounded-lg border border-gray-200 shadow-2xs shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={qrDataUrl} alt={`QR Code for ${result.shortUrl}`} className="w-28 h-28" />
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-bold text-gray-800">
                      <QrCode className="w-4 h-4 text-[#414FA8]" />
                      <span>Instant QR Code for {result.shortUrl}</span>
                    </div>
                    <p className="text-xs text-gray-600 max-w-md">
                      Download this crisp QR code for posters, WhatsApp sharing, visiting cards, or shop counters. Scanning opens your destination URL and counts clicks automatically.
                    </p>
                    <a
                      href={qrDataUrl}
                      download={`sizesnap-qr-${result.code}.png`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] border border-[#414FA8] text-[#414FA8] bg-white hover:bg-[#EEF1FB] text-xs font-bold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download QR Code (PNG)</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Recent Links History */}
          {history.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#414FA8]" />
                  <span>Your Recent Short Links ({history.length})</span>
                </h3>
                <span className="text-[11px] text-gray-400">Saved locally on this browser</span>
              </div>

              <div className="divide-y divide-gray-100 border border-gray-200 rounded-[4px] bg-white">
                {history.map((item) => (
                  <div
                    key={item.code}
                    className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-slate-50/70"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <a
                          href={item.shortUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs sm:text-sm font-bold text-[#414FA8] hover:underline font-mono"
                        >
                          {item.shortUrl}
                        </a>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 text-[#414FA8] text-[11px] font-semibold">
                          <MousePointerClick className="w-3 h-3" />
                          {item.clicks} clicks
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 truncate mt-0.5">{item.originalUrl}</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleRefreshStats(item.code)}
                        className="p-1.5 rounded border border-gray-200 text-gray-500 hover:text-[#414FA8] hover:border-[#414FA8] cursor-pointer"
                        title="Refresh live click count"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${refreshingCode === item.code ? 'animate-spin' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.shortUrl, item.code)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-gray-200 text-xs font-semibold text-gray-700 hover:border-[#414FA8] hover:text-[#414FA8] cursor-pointer"
                      >
                        {copiedId === item.code ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === item.code ? 'Copied' : 'Copy'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveHistory(item.code)}
                        className="p-1.5 rounded border border-gray-200 text-gray-400 hover:text-rose-600 hover:border-rose-200 cursor-pointer"
                        title="Remove from local list"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        /* Link Click Stats Lookup Tab */
        <div className="space-y-4">
          <form onSubmit={handleLookupStats} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="Paste short link (e.g. sizesnap.in/s/myoffer) or code (myoffer)"
              required
              className="flex-1 px-3.5 py-2.5 rounded-[4px] border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#414FA8]/30 focus:border-[#414FA8]"
            />
            <button
              type="submit"
              disabled={lookupLoading}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#414FA8] hover:bg-[#34408A] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
            >
              {lookupLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BarChart3 className="w-4 h-4" />}
              <span>Track Clicks</span>
            </button>
          </form>

          {lookupError && (
            <div className="flex items-start gap-2 p-3 rounded-[4px] bg-rose-50 border border-rose-200 text-rose-800 text-xs">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{lookupError}</span>
            </div>
          )}

          {lookupResult && (
            <div className="p-5 rounded-lg border border-gray-200 bg-slate-50 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <a
                  href={lookupResult.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold text-[#414FA8] font-mono hover:underline"
                >
                  {lookupResult.shortUrl}
                </a>
                <span className="px-3 py-1 rounded-full bg-indigo-100 text-[#414FA8] text-xs font-bold">
                  {lookupResult.clicks} Total Clicks
                </span>
              </div>
              <p className="text-xs text-gray-600 break-all">
                <strong>Destination URL:</strong> {lookupResult.originalUrl}
              </p>
              <div className="flex flex-wrap gap-4 text-[11px] text-gray-500 pt-1">
                <span>Created: {formatDate(lookupResult.createdAt)}</span>
                <span>Last Clicked: {formatDate(lookupResult.lastClickedAt)}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Safety Strip */}
      <div className="px-4 py-2.5 rounded-[4px] bg-[#EEF1FB] border border-[#9AA3C8]/40 text-xs text-[#414FA8] flex items-center gap-2 font-medium">
        <ShieldCheck className="w-4 h-4 shrink-0" />
        <span>Built-in Spam &amp; Safe-URL Verification · Instant 307 Redirect · Zero Sign-up Required</span>
      </div>
    </div>
  );
}
