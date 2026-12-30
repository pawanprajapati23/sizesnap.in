'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { MessageSquare, X, Check, Loader2 } from 'lucide-react';

export default function FeedbackWidget() {
  // Bottom-right site feedback modal
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // Minimal post-download popup
  const [dlOpen, setDlOpen] = useState(false);
  const [dlMessage, setDlMessage] = useState('');
  const [dlStatus, setDlStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [dlSourceUrl, setDlSourceUrl] = useState('');

  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const pathname = usePathname();

  // Close popups on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isOpen) setIsOpen(false);
        if (dlOpen) setDlOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, dlOpen]);

  // Listen for file downloads across the site
  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;

    const onDownloadComplete = () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);

      openTimerRef.current = window.setTimeout(() => {
        if (document.hidden) return;
        setDlSourceUrl(window.location.href);
        setDlMessage('');
        setDlStatus('idle');
        setIsOpen(false);
        setDlOpen(true);
      }, 500);
    };

    window.addEventListener('sizesnap:download-complete', onDownloadComplete);
    return () => {
      window.removeEventListener('sizesnap:download-complete', onDownloadComplete);
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [pathname]);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const handleDownloadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = dlMessage.trim();
    if (!trimmed) return;

    setDlStatus('submitting');
    try {
      const { submitFeedback } = await import('@/lib/firebase');
      await submitFeedback({
        type: 'download_feedback',
        message: trimmed.slice(0, 1000),
        url: dlSourceUrl || window.location.href,
      });
      setDlStatus('success');
      closeTimerRef.current = window.setTimeout(() => {
        setDlOpen(false);
        setDlMessage('');
        setDlStatus('idle');
      }, 900);
    } catch (err) {
      console.error(err);
      setDlStatus('error');
    }
  };

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;

    setStatus('submitting');
    try {
      const { submitFeedback } = await import('@/lib/firebase');
      await submitFeedback({
        type: 'feedback',
        message: trimmed.slice(0, 1500),
        url: window.location.href,
      });
      setStatus('success');
      window.setTimeout(() => {
        setIsOpen(false);
        setMessage('');
        setStatus('idle');
      }, 1500);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <div data-feedback-widget="true" className="fixed bottom-0 right-0 z-50 flex flex-col items-end select-none">
      {/* Minimal post-download popup */}
      {dlOpen && !isOpen && (
        <div
          role="dialog"
          aria-label="Please tell us what else we can improve."
          className="bg-white border border-gray-200 shadow-lg rounded-lg p-3.5 w-[280px] sm:w-[300px] mb-2 mr-2 sm:mr-3 text-left"
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <p className="text-xs font-semibold text-gray-900 leading-snug">
              Please tell us what else we can improve.
            </p>
            <button
              type="button"
              onClick={() => setDlOpen(false)}
              className="text-gray-400 hover:text-gray-600 p-0.5 rounded hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {dlStatus === 'success' ? (
            <div className="flex items-center justify-center py-3 text-emerald-600">
              <Check className="w-4 h-4" />
            </div>
          ) : (
            <form onSubmit={handleDownloadSubmit} className="space-y-2">
              <textarea
                aria-label="What else can we improve?"
                value={dlMessage}
                onChange={(e) => setDlMessage(e.target.value)}
                rows={2}
                maxLength={1000}
                required
                className="w-full text-xs border border-gray-300 rounded-md p-2 focus:ring-1 focus:ring-[#414FA8] focus:border-[#414FA8] outline-none resize-none text-gray-900"
              />
              {dlStatus === 'error' && (
                <p className="text-[11px] text-rose-600">Could not send. Try again.</p>
              )}
              <button
                type="submit"
                disabled={dlStatus === 'submitting' || !dlMessage.trim()}
                className="w-full bg-[#414FA8] hover:bg-[#343f88] text-white font-semibold text-xs py-1.5 rounded-md transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {dlStatus === 'submitting' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  'Send'
                )}
              </button>
            </form>
          )}
        </div>
      )}

      {/* Site feedback modal */}
      {isOpen && (
        <div className="bg-white border border-gray-200 shadow-xl rounded-lg p-4 w-72 sm:w-80 mb-2 mr-2">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#414FA8]" />
              <span>Feedback</span>
            </h2>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {status === 'success' ? (
            <div className="text-center py-5">
              <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 border border-emerald-200">
                <Check className="w-4 h-4" />
              </div>
              <p className="text-xs font-semibold text-gray-900">Sent</p>
            </div>
          ) : (
            <form onSubmit={handleManualSubmit} className="space-y-3 w-full text-left">
              <textarea
                aria-label="Feedback message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                maxLength={1500}
                required
                className="w-full text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring-1 focus:ring-[#414FA8] focus:border-[#414FA8] outline-none resize-none text-gray-900"
              />

              {status === 'error' && (
                <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-md px-2.5 py-1.5">
                  Could not send. Try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting' || !message.trim()}
                className="w-full bg-[#414FA8] hover:bg-[#343f88] text-white font-medium text-sm py-2 rounded-md transition-colors disabled:opacity-60 flex justify-center items-center gap-2 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Send Feedback'
                )}
              </button>
            </form>
          )}
        </div>
      )}

      {/* Pinned bottom-right Feedback tab */}
      <button
        type="button"
        onClick={() => {
          setDlOpen(false);
          setIsOpen((prev) => !prev);
        }}
        className="flex items-center justify-center gap-1.5 bg-gray-900 hover:bg-black text-white font-medium px-3.5 py-1.5 rounded-tl-md shadow-[0_-2px_10px_rgba(0,0,0,0.15)] text-xs transition-colors border border-gray-700 border-b-0 border-r-0 cursor-pointer"
        aria-label="Feedback"
      >
        <MessageSquare className="w-3.5 h-3.5 text-gray-300" />
        <span className="tracking-wide">Feedback</span>
      </button>
    </div>
  );
}
