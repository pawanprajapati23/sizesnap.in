'use client';

import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { IndianRupee, Download, Copy, Check, QrCode, ShieldCheck } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

export function UpiQrGeneratorTool() {
  const [upiId, setUpiId] = useState('shopname@upi');
  const [payeeName, setPayeeName] = useState('My Store');
  const [amount, setAmount] = useState('500');
  const [note, setNote] = useState('Order Payment');
  const [accentColor, setAccentColor] = useState('#1E3A8A');
  const [copied, setCopied] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const cleanUpiId = upiId.trim();
  const isValidUpi = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9]{2,}$/.test(cleanUpiId);

  const buildUpiUri = () => {
    const params = new URLSearchParams();
    params.set('pa', cleanUpiId);
    if (payeeName.trim()) params.set('pn', payeeName.trim());
    const numAmt = parseFloat(amount);
    if (!Number.isNaN(numAmt) && numAmt > 0) {
      params.set('am', numAmt.toFixed(2));
    }
    params.set('cu', 'INR');
    if (note.trim()) params.set('tn', note.trim());
    return `upi://pay?${params.toString()}`;
  };

  const upiUri = buildUpiUri();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isValidUpi) return;

    let cancelled = false;
    const renderCard = async () => {
      try {
        const qrDataUrl = await QRCode.toDataURL(upiUri, {
          width: 440,
          margin: 2,
          errorCorrectionLevel: 'M',
          color: { dark: '#0F172A', light: '#FFFFFF' },
        });
        if (cancelled) return;

        const qrImg = new Image();
        qrImg.onload = () => {
          if (cancelled) return;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          const W = 600;
          const H = 760;
          canvas.width = W;
          canvas.height = H;

          // White card base
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, W, H);

          // Top branded banner
          ctx.fillStyle = accentColor;
          ctx.fillRect(0, 0, W, 118);

          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.font = 'bold 28px sans-serif';
          ctx.fillText(payeeName.trim() || 'Scan & Pay via UPI', W / 2, 56);

          ctx.font = '600 16px sans-serif';
          ctx.fillStyle = 'rgba(255,255,255,0.88)';
          ctx.fillText('ACCEPTED ON ALL UPI APPS', W / 2, 92);

          // QR Code frame
          ctx.strokeStyle = '#E2E8F0';
          ctx.lineWidth = 3;
          ctx.strokeRect(86, 146, 428, 428);
          ctx.drawImage(qrImg, 96, 156, 408, 408);

          // Amount Pill
          const numAmt = parseFloat(amount);
          if (!Number.isNaN(numAmt) && numAmt > 0) {
            ctx.fillStyle = '#EEF2FF';
            ctx.beginPath();
            ctx.roundRect(160, 594, 280, 44, 22);
            ctx.fill();
            ctx.fillStyle = '#312E81';
            ctx.font = 'bold 22px sans-serif';
            ctx.fillText(`Amount: ₹${numAmt.toFixed(2)}`, W / 2, 623);
          }

          // UPI ID + Note
          ctx.fillStyle = '#0F172A';
          ctx.font = 'bold 20px monospace';
          ctx.fillText(cleanUpiId, W / 2, 672);

          if (note.trim()) {
            ctx.fillStyle = '#475569';
            ctx.font = '500 15px sans-serif';
            ctx.fillText(note.trim().slice(0, 48), W / 2, 700);
          }

          // Supported Apps footer
          ctx.fillStyle = '#64748B';
          ctx.font = 'bold 14px sans-serif';
          ctx.fillText('PhonePe  •  Google Pay  •  Paytm  •  BHIM  •  Amazon Pay', W / 2, 736);
        };
        qrImg.src = qrDataUrl;
      } catch {
        // Ignore invalid intermediate state
      }
    };

    renderCard();
    return () => {
      cancelled = true;
    };
  }, [upiUri, payeeName, amount, note, cleanUpiId, accentColor, isValidUpi]);

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `upi-qr-${cleanUpiId.replace(/[^a-zA-Z0-9]/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleCopyUri = async () => {
    try {
      await navigator.clipboard.writeText(upiUri);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form */}
        <div className="lg:col-span-6 space-y-4">
          <div>
            <label htmlFor="upi-id" className="text-xs font-bold text-gray-800 block mb-1">
              UPI ID / VPA <span className="text-rose-600">*</span>
            </label>
            <input
              id="upi-id"
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="e.g. yourname@okicici, 9876543210@ybl"
              className="w-full px-3.5 py-2.5 rounded-[6px] border border-gray-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
            />
            {!isValidUpi && (
              <p className="text-[11px] text-rose-600 mt-1">
                Enter a valid UPI ID containing @ (e.g. name@ybl, shop@okhdfcbank, number@paytm).
              </p>
            )}
          </div>

          <div>
            <label htmlFor="upi-name" className="text-xs font-bold text-gray-800 block mb-1">
              Payee / Business Name
            </label>
            <input
              id="upi-name"
              type="text"
              value={payeeName}
              onChange={(e) => setPayeeName(e.target.value)}
              placeholder="e.g. Sharma Kirana Store"
              className="w-full px-3.5 py-2.5 rounded-[6px] border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="upi-amount" className="text-xs font-bold text-gray-800 block mb-1">
                Fixed Amount (₹ INR) — Optional
              </label>
              <div className="relative">
                <IndianRupee className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="upi-amount"
                  type="number"
                  min="0"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Leave blank for open amount"
                  className="w-full pl-9 pr-3 py-2.5 rounded-[6px] border border-gray-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="upi-note" className="text-xs font-bold text-gray-800 block mb-1">
                Payment Note / Invoice #
              </label>
              <input
                id="upi-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Invoice #104"
                className="w-full px-3.5 py-2.5 rounded-[6px] border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
              />
            </div>
          </div>

          {/* Quick Amount Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-gray-500 mr-1">Quick Amount:</span>
            {['', '100', '250', '500', '1000', '2000'].map((val) => (
              <button
                key={val || 'open'}
                type="button"
                onClick={() => setAmount(val)}
                className={`px-2.5 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                  amount === val
                    ? 'bg-[#414FA8] text-white border-[#414FA8]'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {val ? `₹${val}` : 'Open Amount'}
              </button>
            ))}
          </div>

          {/* Card Banner Theme */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-xs font-bold text-gray-700">Poster Theme:</span>
            {['#1E3A8A', '#0F766E', '#4F46E5', '#111827', '#B91C1C'].map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => setAccentColor(hex)}
                className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
                  accentColor === hex ? 'border-amber-400 scale-110' : 'border-gray-200'
                }`}
                style={{ backgroundColor: hex }}
                aria-label={`Select poster color ${hex}`}
              />
            ))}
          </div>

          <div className="p-3 rounded bg-emerald-50 border border-emerald-200 flex items-start gap-2 text-[11px] text-emerald-900">
            <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              100% client-side NPCI standard UPI URI. Your UPI ID and amount are never sent to any server—zero commission or gateway fees.
            </span>
          </div>
        </div>

        {/* Right Live Printable QR Card Preview */}
        <div className="lg:col-span-6 flex flex-col items-center space-y-4">
          <div className="w-full max-w-[300px] rounded-[8px] border border-gray-200 shadow-md overflow-hidden bg-white">
            {isValidUpi ? (
              <canvas ref={canvasRef} className="w-full h-auto block" />
            ) : (
              <div className="h-80 flex flex-col items-center justify-center p-6 text-center text-gray-400">
                <QrCode className="h-12 w-12 mb-2" />
                <p className="text-xs font-semibold">Enter a valid UPI ID to preview QR poster</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 w-full">
            <button
              type="button"
              disabled={!isValidUpi}
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[6px] bg-[#414FA8] hover:bg-[#35408D] disabled:opacity-50 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download Printable PNG
            </button>
            <button
              type="button"
              disabled={!isValidUpi}
              onClick={handleCopyUri}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[6px] bg-white border border-gray-300 hover:bg-gray-50 disabled:opacity-50 text-gray-800 text-xs font-bold cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              {copied ? 'UPI Link Copied' : 'Copy UPI Link'}
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-7 py-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-gray-500">Create custom fixed-amount UPI QR posters for shops &amp; freelancers:</span>
        <WhatsAppShareButton
          url="https://www.sizesnap.in/tools/upi-qr-generator"
          title="Free UPI QR Code Generator with Custom Amount"
          message="Create a printable PhonePe/GPay/Paytm UPI QR code with fixed amount & zero fees:"
          showCopyLink
        />
      </div>
    </div>
  );
}
