'use client';

import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { Wifi, Download, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

type WifiEncryption = 'WPA' | 'WEP' | 'nopass';

function escapeWifiField(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1');
}

export function WifiQrGeneratorTool() {
  const [ssid, setSsid] = useState('Home_WiFi_5G');
  const [password, setPassword] = useState('Welcome@2026');
  const [encryption, setEncryption] = useState<WifiEncryption>('WPA');
  const [hidden, setHidden] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPassOnCard, setShowPassOnCard] = useState(true);
  const [cardTitle, setCardTitle] = useState('Scan to Join Wi-Fi');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const cleanSsid = ssid.trim();
  const wifiPayload = `WIFI:T:${encryption};S:${escapeWifiField(cleanSsid)};P:${
    encryption === 'nopass' ? '' : escapeWifiField(password)
  };H:${hidden ? 'true' : 'false'};;`;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !cleanSsid) return;

    let cancelled = false;
    const renderWifiCard = async () => {
      try {
        const qrUrl = await QRCode.toDataURL(wifiPayload, {
          width: 420,
          margin: 2,
          errorCorrectionLevel: 'M',
          color: { dark: '#0F172A', light: '#FFFFFF' },
        });
        if (cancelled) return;

        const img = new Image();
        img.onload = () => {
          if (cancelled) return;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          const W = 580;
          const H = 700;
          canvas.width = W;
          canvas.height = H;

          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, W, H);

          // Top Accent Header
          ctx.fillStyle = '#414FA8';
          ctx.fillRect(0, 0, W, 112);

          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.font = 'bold 28px sans-serif';
          ctx.fillText(cardTitle.trim() || 'Scan to Join Wi-Fi', W / 2, 56);

          ctx.font = '500 15px sans-serif';
          ctx.fillStyle = 'rgba(255,255,255,0.88)';
          ctx.fillText('Point iPhone or Android Camera at the QR Code', W / 2, 88);

          // QR Image
          ctx.strokeStyle = '#E2E8F0';
          ctx.lineWidth = 3;
          ctx.strokeRect(90, 140, 400, 400);
          ctx.drawImage(img, 100, 150, 380, 380);

          // Network Details
          ctx.fillStyle = '#0F172A';
          ctx.font = 'bold 20px sans-serif';
          ctx.fillText(`Network: ${cleanSsid}`, W / 2, 588);

          if (encryption !== 'nopass' && showPassOnCard && password) {
            ctx.fillStyle = '#334155';
            ctx.font = '600 17px monospace';
            ctx.fillText(`Password: ${password}`, W / 2, 624);
          } else if (encryption === 'nopass') {
            ctx.fillStyle = '#059669';
            ctx.font = '600 16px sans-serif';
            ctx.fillText('Open Network (No Password)', W / 2, 624);
          }

          ctx.fillStyle = '#94A3B8';
          ctx.font = '600 13px sans-serif';
          ctx.fillText(`Security: ${encryption === 'nopass' ? 'Open' : encryption} • Instant Connect`, W / 2, 668);
        };
        img.src = qrUrl;
      } catch {
        // Ignore intermediate errors
      }
    };

    renderWifiCard();
    return () => {
      cancelled = true;
    };
  }, [wifiPayload, cleanSsid, password, encryption, showPassOnCard, cardTitle]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `wifi-qr-${cleanSsid.replace(/[^a-zA-Z0-9]/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs overflow-hidden">
      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form */}
        <div className="lg:col-span-6 space-y-4">
          <div>
            <label htmlFor="wifi-ssid" className="text-xs font-bold text-gray-800 block mb-1">
              Wi-Fi Network Name (SSID) <span className="text-rose-600">*</span>
            </label>
            <input
              id="wifi-ssid"
              type="text"
              value={ssid}
              onChange={(e) => setSsid(e.target.value)}
              placeholder="Exact Wi-Fi Name (case-sensitive)"
              className="w-full px-3.5 py-2.5 rounded-[6px] border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="wifi-enc" className="text-xs font-bold text-gray-800 block mb-1">
                Security Type
              </label>
              <select
                id="wifi-enc"
                value={encryption}
                onChange={(e) => setEncryption(e.target.value as WifiEncryption)}
                className="w-full px-3 py-2.5 rounded-[6px] border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
              >
                <option value="WPA">WPA / WPA2 / WPA3 (Recommended)</option>
                <option value="WEP">WEP (Legacy)</option>
                <option value="nopass">None (Open Wi-Fi)</option>
              </select>
            </div>

            <div>
              <label htmlFor="wifi-title" className="text-xs font-bold text-gray-800 block mb-1">
                Printable Card Heading
              </label>
              <input
                id="wifi-title"
                type="text"
                value={cardTitle}
                onChange={(e) => setCardTitle(e.target.value)}
                placeholder="Scan to Join Wi-Fi"
                className="w-full px-3.5 py-2.5 rounded-[6px] border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
              />
            </div>
          </div>

          {encryption !== 'nopass' && (
            <div>
              <label htmlFor="wifi-pass" className="text-xs font-bold text-gray-800 block mb-1">
                Wi-Fi Password
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="wifi-pass"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Wi-Fi password"
                  className="w-full pl-9 pr-10 py-2.5 rounded-[6px] border border-gray-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-gray-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showPassOnCard}
                onChange={(e) => setShowPassOnCard(e.target.checked)}
                className="accent-[#414FA8]"
              />
              Print password text on card
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hidden}
                onChange={(e) => setHidden(e.target.checked)}
                className="accent-[#414FA8]"
              />
              Hidden SSID network
            </label>
          </div>

          <div className="p-3 rounded bg-emerald-50 border border-emerald-200 flex items-start gap-2 text-[11px] text-emerald-900">
            <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              Your Wi-Fi password is encoded 100% locally inside your browser—nothing is ever uploaded or stored on any server.
            </span>
          </div>
        </div>

        {/* Live Card Preview */}
        <div className="lg:col-span-6 flex flex-col items-center space-y-4">
          <div className="w-full max-w-[300px] rounded-[8px] border border-gray-200 shadow-md overflow-hidden bg-white">
            {cleanSsid ? (
              <canvas ref={canvasRef} className="w-full h-auto block" />
            ) : (
              <div className="h-72 flex flex-col items-center justify-center text-gray-400 p-6 text-center">
                <Wifi className="h-10 w-10 mb-2" />
                <p className="text-xs font-semibold">Enter your Wi-Fi name to generate QR code</p>
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={!cleanSsid}
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[#414FA8] hover:bg-[#35408D] disabled:opacity-50 text-white text-xs font-bold shadow-xs cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download Printable Wi-Fi Card (PNG)
          </button>
        </div>
      </div>

      <div className="px-5 sm:px-7 py-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-gray-500">Perfect for guests at home, cafes, offices, PGs &amp; Airbnbs:</span>
        <WhatsAppShareButton
          url="https://www.sizesnap.in/tools/wifi-qr-generator"
          title="Free Wi-Fi QR Code Generator (Printable Guest Card)"
          message="Let guests join your Wi-Fi with one camera scan—generate a printable Wi-Fi QR card free:"
          showCopyLink
        />
      </div>
    </div>
  );
}
