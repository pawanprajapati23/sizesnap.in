'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MessageCircle, Copy, Check, Download, ExternalLink, Info } from 'lucide-react';
import QRCode from 'qrcode';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

const COUNTRY_CODES = [
  { code: '91', label: '🇮🇳 India (+91)' },
  { code: '1', label: '🇺🇸 USA / Canada (+1)' },
  { code: '44', label: '🇬🇧 UK (+44)' },
  { code: '971', label: '🇦🇪 UAE (+971)' },
  { code: '61', label: '🇦🇺 Australia (+61)' },
  { code: '65', label: '🇸🇬 Singapore (+65)' },
  { code: '966', label: '🇸🇦 Saudi Arabia (+966)' },
];

export function WhatsappDirectChatTool() {
  const [countryCode, setCountryCode] = useState('91');
  const [phoneInput, setPhoneInput] = useState('');
  const [message, setMessage] = useState('Hi! I saw your contact details and wanted to connect.');
  const [copied, setCopied] = useState(false);
  const qrCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const cleanDigits = useMemo(() => phoneInput.replace(/\D/g, ''), [phoneInput]);
  const fullNumber = cleanDigits ? `${countryCode}${cleanDigits}` : '';

  const waLink = useMemo(() => {
    if (!fullNumber) return '';
    const base = `https://wa.me/${fullNumber}`;
    return message.trim() ? `${base}?text=${encodeURIComponent(message.trim())}` : base;
  }, [fullNumber, message]);

  useEffect(() => {
    if (!qrCanvasRef.current || !waLink) return;
    QRCode.toCanvas(qrCanvasRef.current, waLink, { width: 176, margin: 1 }).catch(() => {
      // Ignore QR render errors
    });
  }, [waLink]);

  const handleCopy = async () => {
    if (!waLink) return;
    try {
      await navigator.clipboard.writeText(waLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownloadQr = () => {
    if (!qrCanvasRef.current || !waLink) return;
    const link = document.createElement('a');
    link.download = `whatsapp-chat-${fullNumber}.png`;
    link.href = qrCanvasRef.current.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-800 block mb-1">Country Code</label>
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="w-full border border-gray-300 rounded px-2.5 py-2 text-xs font-bold bg-white"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="wa-phone" className="text-xs font-bold text-gray-800 block mb-1">
                WhatsApp Phone Number (Without Saving Contact)
              </label>
              <input
                id="wa-phone"
                type="tel"
                placeholder="e.g. 9876543210"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="w-full border border-gray-300 focus:border-[#25D366] rounded px-3 py-2 text-sm font-bold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="wa-msg" className="text-xs font-bold text-gray-800 block mb-1">
              Pre-Filled Message (Optional)
            </label>
            <textarea
              id="wa-msg"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type an optional greeting message..."
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs"
            />
          </div>

          {/* Primary Direct Chat CTA (uses anchor, not window.open) */}
          <div className="flex flex-wrap items-center gap-2.5">
            {waLink ? (
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Open WhatsApp Chat Now
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-gray-200 text-gray-500 text-xs sm:text-sm font-bold">
                <MessageCircle className="h-4 w-4" />
                Enter a Phone Number to Start Chat
              </span>
            )}

            {waLink && (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[4px] border border-gray-300 bg-white hover:bg-gray-50 text-xs font-bold text-gray-800 cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4 text-[#414FA8]" />}
                {copied ? 'wa.me Link Copied!' : 'Copy Shareable Link'}
              </button>
            )}
          </div>

          {waLink && (
            <div className="p-2.5 rounded bg-gray-50 border border-gray-200 text-[11px] font-mono text-gray-700 break-all">
              {waLink}
            </div>
          )}
        </div>

        {/* Business QR Code Card */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-[6px] p-5 flex flex-col items-center text-center space-y-3">
          <div className="text-xs font-bold uppercase tracking-wide text-gray-700">
            Instant WhatsApp Chat QR Code
          </div>
          {waLink ? (
            <>
              <div className="p-3 bg-white rounded border border-gray-200 shadow-xs">
                <canvas ref={qrCanvasRef} className="block" />
              </div>
              <p className="text-[11px] text-gray-500">
                Print on shop counters, Instagram bio, or visiting cards so customers message you in 1 scan!
              </p>
              <button
                type="button"
                onClick={handleDownloadQr}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#414FA8] hover:bg-[#333F8C] text-white text-xs font-bold cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Download QR PNG
              </button>
            </>
          ) : (
            <div className="h-44 w-44 rounded border-2 border-dashed border-gray-300 flex items-center justify-center p-4 text-xs text-gray-400">
              Enter a mobile number on the left to generate your scannable WhatsApp QR Code
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
        <WhatsAppShareButton
          title="WhatsApp Direct Chat (Without Saving Number) - SizeSnap"
          message="Send WhatsApp messages without saving contacts + create free wa.me QR links:"
          showCopyLink
        />
        <span className="text-[11px] text-gray-500 flex items-center gap-1">
          <Info className="h-3.5 w-3.5 text-gray-400" />
          100% private—phone numbers are never logged or sent to our servers.
        </span>
      </div>
    </div>
  );
}
