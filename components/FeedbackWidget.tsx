'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { MessageSquare, X, Check, Loader2, ThumbsUp, ThumbsDown } from 'lucide-react';

const PROMPT_SESSION_KEY = 'sizesnap_dl_prompt_session';
const PROMPT_DISMISS_PREFIX = 'sizesnap_dl_prompt_';
const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours per page

const ISSUE_CHIPS = [
  'File size galat',
  'Blur / Quality kam',
  'Download issue',
  'Samajh nahi aaya',
];

export default function FeedbackWidget() {
  // Manual feedback state (bottom-right pinned tab)
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState('suggestion');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // Non-intrusive post-download prompt state
  const [dlPromptOpen, setDlPromptOpen] = useState(false);
  const [dlStep, setDlStep] = useState<'ask' | 'issue' | 'thanks'>('ask');
  const [dlIssueNote, setDlIssueNote] = useState('');
  const [dlQuickNote, setDlQuickNote] = useState('');
  const [dlSelectedChip, setDlSelectedChip] = useState<string | null>(null);
  const [dlSending, setDlSending] = useState(false);
  const [dlSourceUrl, setDlSourceUrl] = useState('');
  const [dlSourcePath, setDlSourcePath] = useState('');
  const [dlHovering, setDlHovering] = useState(false);
  const [dlPositiveSaved, setDlPositiveSaved] = useState(false);
  const [dlError, setDlError] = useState<string | null>(null);

  const openTimerRef = useRef<number | null>(null);
  const autoHideRef = useRef<number | null>(null);
  const pathname = usePathname();

  const clearTimers = () => {
    if (openTimerRef.current) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (autoHideRef.current) {
      window.clearTimeout(autoHideRef.current);
      autoHideRef.current = null;
    }
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isOpen) setIsOpen(false);
        if (dlPromptOpen) setDlPromptOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, dlPromptOpen]);

  // Listen for post-download event from AnalyticsTracker
  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;

    const onDownloadComplete = (event: Event) => {
      const custom = event as CustomEvent<{ path?: string; slug?: string }>;
      const pathKey = custom.detail?.path || window.location.pathname;

      try {
        // Max 1 unsolicited popup per session so frequent users are never annoyed
        if (sessionStorage.getItem(PROMPT_SESSION_KEY) === 'shown') return;
        const lastRaw = localStorage.getItem(`${PROMPT_DISMISS_PREFIX}${pathKey}`);
        if (lastRaw && Date.now() - Number(lastRaw) < COOLDOWN_MS) return;
      } catch {
        // Ignore storage restrictions
      }

      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      openTimerRef.current = window.setTimeout(() => {
        if (document.hidden) return;
        try {
          sessionStorage.setItem(PROMPT_SESSION_KEY, 'shown');
        } catch {
          // Ignore storage restrictions
        }
        setDlSourceUrl(window.location.href);
        setDlSourcePath(pathKey);
        setDlStep('ask');
        setDlIssueNote('');
        setDlQuickNote('');
        setDlSelectedChip(null);
        setDlPositiveSaved(false);
        setDlError(null);
        setDlPromptOpen(true);
      }, 1200);
    };

    window.addEventListener('sizesnap:download-complete', onDownloadComplete);
    return () => {
      window.removeEventListener('sizesnap:download-complete', onDownloadComplete);
      clearTimers();
    };
  }, [pathname]);

  // Auto-dismiss unsolicited prompt if ignored (pauses while hovering, typing, or on issue form)
  useEffect(() => {
    if (!dlPromptOpen || dlHovering || dlStep === 'issue' || dlQuickNote.trim().length > 0) return;
    const delay = dlStep === 'thanks' ? (dlPositiveSaved ? 9000 : 2600) : 18000;
    autoHideRef.current = window.setTimeout(() => {
      setDlPromptOpen(false);
    }, delay);
    return () => {
      if (autoHideRef.current) window.clearTimeout(autoHideRef.current);
    };
  }, [dlPromptOpen, dlHovering, dlStep, dlQuickNote, dlPositiveSaved]);

  const markPromptCooldown = (overridePath?: string) => {
    try {
      const pathKey = overridePath || dlSourcePath || pathname || window.location.pathname;
      localStorage.setItem(`${PROMPT_DISMISS_PREFIX}${pathKey}`, String(Date.now()));
    } catch {
      // Ignore storage restrictions
    }
  };

  const dismissDlPrompt = () => {
    markPromptCooldown();
    setDlError(null);
    setDlPromptOpen(false);
  };

  const sendDownloadFeedback = async (msg: string, showFollowupInput = false) => {
    setDlSending(true);
    setDlError(null);
    try {
      const { submitFeedback } = await import('@/lib/firebase');
      await submitFeedback({
        type: 'download_feedback',
        message: msg.slice(0, 1000),
        url: dlSourceUrl || window.location.href,
      });
      markPromptCooldown(dlSourcePath);
      setDlPositiveSaved(showFollowupInput);
      setDlQuickNote('');
      setDlStep('thanks');
    } catch (err) {
      console.error(err);
      setDlError('Send nahi ho paya — internet check karke dubara try karein.');
    } finally {
      setDlSending(false);
    }
  };

  const handleQuickPositive = () => {
    sendDownloadFeedback('👍 Great — File downloaded smoothly & worked well.', true);
  };

  const handleDirectNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = dlQuickNote.trim();
    if (!text) return;
    const prefix = dlPositiveSaved ? '👍 + Note' : '💬 User Note';
    sendDownloadFeedback(`${prefix} — ${text}`, false);
  };

  const handleIssueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parts: string[] = ['👎 Issue after download'];
    if (dlSelectedChip) parts.push(`[${dlSelectedChip}]`);
    if (dlIssueNote.trim()) parts.push(dlIssueNote.trim());
    sendDownloadFeedback(parts.join(' — '), false);
  };

  // Hide widget entirely if user is in admin panel
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  // Handle manual feedback form submit
  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;

    setStatus('submitting');
    try {
      const { submitFeedback } = await import('@/lib/firebase');
      await submitFeedback({
        type,
        message: trimmed.slice(0, 1500),
        url: window.location.href,
      });
      setStatus('success');
      window.setTimeout(() => {
        setIsOpen(false);
        setMessage('');
        setStatus('idle');
      }, 2000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <div data-feedback-widget="true" className="fixed bottom-0 right-0 z-50 flex flex-col items-end select-none">
      {/* Non-intrusive post-download micro-feedback card */}
      {dlPromptOpen && !isOpen && (
        <div
          onMouseEnter={() => setDlHovering(true)}
          onMouseLeave={() => setDlHovering(false)}
          onFocusCapture={() => setDlHovering(true)}
          onBlurCapture={() => setDlHovering(false)}
          role="status"
          aria-live="polite"
          className="bg-white border border-gray-200 shadow-lg rounded-xl p-3.5 w-[295px] sm:w-[315px] mb-2 mr-2 sm:mr-3 text-left"
        >
          {dlError && (
            <p className="mb-2 text-[11px] font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-md px-2 py-1.5">
              {dlError}
            </p>
          )}
          {dlStep === 'ask' && (
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-gray-900">
                    File download ho gayi! 🎉
                  </p>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Kya result sahi tha? Ya kuch likhein:
                  </p>
                </div>
                <button
                  type="button"
                  onClick={dismissDlPrompt}
                  className="text-gray-400 hover:text-gray-600 p-0.5 rounded hover:bg-gray-100 transition-colors cursor-pointer"
                  aria-label="Dismiss feedback prompt"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={dlSending}
                  onClick={handleQuickPositive}
                  className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Haan, Sahi!</span>
                </button>
                <button
                  type="button"
                  disabled={dlSending}
                  onClick={() => setDlStep('issue')}
                  className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                  <span>Problem Hui</span>
                </button>
              </div>

              <form onSubmit={handleDirectNoteSubmit} className="pt-2 border-t border-gray-100 space-y-1.5">
                <textarea
                  value={dlQuickNote}
                  onChange={(e) => setDlQuickNote(e.target.value)}
                  placeholder="Apni zarurat, suggestion ya koi kami likhein..."
                  rows={2}
                  maxLength={900}
                  className="w-full text-xs border border-gray-300 rounded-md p-2 focus:ring-1 focus:ring-[#414FA8] focus:border-[#414FA8] outline-none resize-none placeholder:text-gray-400"
                />
                {dlQuickNote.trim().length > 0 && (
                  <button
                    type="submit"
                    disabled={dlSending}
                    className="w-full bg-[#414FA8] hover:bg-[#343f88] text-white font-semibold text-xs py-1.5 rounded-md transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {dlSending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                )}
              </form>
            </div>
          )}

          {dlStep === 'issue' && (
            <form onSubmit={handleIssueSubmit} className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-gray-900">Kya dikkat aayi?</p>
                <button
                  type="button"
                  onClick={dismissDlPrompt}
                  className="text-gray-400 hover:text-gray-600 p-0.5 rounded hover:bg-gray-100 cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {ISSUE_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setDlSelectedChip((prev) => (prev === chip ? null : chip))}
                    className={`px-2 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                      dlSelectedChip === chip
                        ? 'bg-[#414FA8] text-white border-[#414FA8]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <textarea
                value={dlIssueNote}
                onChange={(e) => setDlIssueNote(e.target.value)}
                placeholder="Yahan likhein actually kya chahiye tha..."
                rows={2}
                maxLength={900}
                className="w-full text-xs border border-gray-300 rounded-md p-2 focus:ring-1 focus:ring-[#414FA8] focus:border-[#414FA8] outline-none resize-none placeholder:text-gray-400"
              />

              <button
                type="submit"
                disabled={dlSending || (!dlSelectedChip && !dlIssueNote.trim())}
                className="w-full bg-[#414FA8] hover:bg-[#343f88] text-white font-semibold text-xs py-1.5 rounded-md transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {dlSending ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  'Send Feedback'
                )}
              </button>
            </form>
          )}

          {dlStep === 'thanks' && (
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-200 shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Shukriya! 🙏</p>
                    <p className="text-[11px] text-gray-500">
                      {dlPositiveSaved
                        ? 'Koi aur tool ya improvement chahiye?'
                        : 'Aapka feedback mil gaya.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={dismissDlPrompt}
                  className="text-gray-400 hover:text-gray-600 p-0.5 rounded hover:bg-gray-100 cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {dlPositiveSaved && (
                <form onSubmit={handleDirectNoteSubmit} className="space-y-1.5">
                  <textarea
                    value={dlQuickNote}
                    onChange={(e) => setDlQuickNote(e.target.value)}
                    placeholder="Yahan likhein (optional)..."
                    rows={2}
                    maxLength={900}
                    className="w-full text-xs border border-gray-300 rounded-md p-2 focus:ring-1 focus:ring-[#414FA8] focus:border-[#414FA8] outline-none resize-none placeholder:text-gray-400"
                  />
                  {dlQuickNote.trim().length > 0 && (
                    <button
                      type="submit"
                      disabled={dlSending}
                      className="w-full bg-[#414FA8] hover:bg-[#343f88] text-white font-semibold text-xs py-1.5 rounded-md transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {dlSending ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        'Send Note'
                      )}
                    </button>
                  )}
                </form>
              )}
            </div>
          )}
        </div>
      )}

      {/* Manual full feedback form */}
      {isOpen && (
        <div className="bg-white border border-gray-200 shadow-xl rounded-lg p-5 w-80 mb-2 mr-2 animate-in slide-in-from-bottom-2">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#414FA8]" />
              <span>Feedback &amp; Suggestions</span>
            </h3>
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
            <div className="text-center py-6">
              <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-2 border border-green-200">
                <Check className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-gray-900">Thank You! 🙏</h4>
              <p className="text-xs text-gray-500 mt-1">Aapka feedback successfully submit ho gaya hai.</p>
            </div>
          ) : (
            <form onSubmit={handleManualSubmit} className="space-y-3 w-full text-left">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Feedback Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full text-sm border border-gray-300 rounded-md py-1.5 px-3 focus:ring-1 focus:ring-[#414FA8] focus:border-[#414FA8] outline-none"
                >
                  <option value="suggestion">Suggest a Tool</option>
                  <option value="bug">Report a Bug / Error</option>
                  <option value="other">General Feedback</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Apna suggestion ya problem yahan likhein..."
                  rows={3}
                  maxLength={1500}
                  required
                  className="w-full text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring-1 focus:ring-[#414FA8] focus:border-[#414FA8] outline-none resize-none placeholder:text-gray-400"
                />
              </div>

              {status === 'error' && (
                <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-md px-2.5 py-1.5">
                  Feedback send nahi ho paya. Please internet check karke dubara try karein.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-[#414FA8] hover:bg-[#343f88] active:bg-[#2b3572] text-white font-medium text-sm py-2 rounded-md transition-colors disabled:opacity-70 flex justify-center items-center gap-2 shadow-xs cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  'Send Feedback'
                )}
              </button>
            </form>
          )}
        </div>
      )}

      {/* The pinned right button */}
      <button
        type="button"
        onClick={() => {
          setDlPromptOpen(false);
          setIsOpen(!isOpen);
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
