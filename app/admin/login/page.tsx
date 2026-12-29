'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus_Jakarta_Sans } from 'next/font/google';
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { auth } from '@/lib/firebase-auth';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from 'lucide-react';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const REMEMBER_EMAIL_KEY = 'sizesnap_admin_remember_email';

function getFriendlyAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: string }).code)
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Incorrect email or password. Please check your credentials and try again.';
    case 'auth/invalid-email':
      return 'Please enter a valid administrator email address.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please wait a few minutes before trying again.';
    case 'auth/user-disabled':
      return 'This administrator account has been disabled.';
    case 'auth/network-request-failed':
      return 'Network connection error. Please check your internet and try again.';
    case 'auth/missing-email':
      return 'Please enter your administrator email address first.';
    default:
      return 'Unable to sign in right now. Please verify your credentials and try again.';
  }
}

export default function AdminLogin() {
  const [mode, setMode] = useState<'login' | 'reset'>('login');
  const [email, setEmail] = useState(() => {
    if (typeof window === 'undefined') return '';
    try {
      return window.localStorage.getItem(REMEMBER_EMAIL_KEY) || '';
    } catch {
      return '';
    }
  });
  const [password, setPassword] = useState('');
  const [rememberEmail, setRememberEmail] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const switchMode = (nextMode: 'login' | 'reset') => {
    setMode(nextMode);
    setError('');
    setSuccessMessage('');
  };

  const handlePasswordKeyEvent = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (typeof e.getModifierState === 'function') {
      setCapsLockOn(e.getModifierState('CapsLock'));
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setLoading(true);

    const trimmedEmail = email.trim();

    try {
      await signInWithEmailAndPassword(auth, trimmedEmail, password);
      try {
        if (rememberEmail) {
          window.localStorage.setItem(REMEMBER_EMAIL_KEY, trimmedEmail);
        } else {
          window.localStorage.removeItem(REMEMBER_EMAIL_KEY);
        }
      } catch {
        // Ignore storage errors
      }
      router.push('/admin');
    } catch (err) {
      setError(getFriendlyAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Please enter your administrator email address.');
      return;
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, trimmedEmail);
      setSuccessMessage(
        `If an administrator account exists for ${trimmedEmail}, a password reset link has been sent to that inbox.`
      );
    } catch (err) {
      setError(getFriendlyAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`${jakarta.className} min-h-screen w-full bg-[#0B0F19] text-white flex flex-col lg:flex-row antialiased selection:bg-[#6366F1]/40 selection:text-white`}
      style={{ colorScheme: 'dark' }}
    >
      {/* Left Edge-to-Edge Architectural Visual Showcase */}
      <aside className="hidden lg:flex lg:w-[54%] xl:w-[57%] relative overflow-hidden bg-[#070A11] flex-col justify-between p-12 xl:p-16 shrink-0">
        {/* Bespoke architectural smoked-glass artwork */}
        <Image
          src="/assets/admin-console-visual.jpg"
          alt="SizeSnap architectural dark glass visual"
          fill
          priority
          sizes="(min-width: 1024px) 57vw, 0vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center scale-[1.02] select-none pointer-events-none"
        />

        {/* Measured readability scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A11] via-[#070A11]/25 to-[#070A11]/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070A11]/55 via-transparent to-[#0B0F19]/85"
        />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            prefetch={false}
            href="/"
            className="inline-flex items-center gap-3 text-white hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <span className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="SizeSnap"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="text-[15px] font-semibold tracking-tight">
              SizeSnap
            </span>
          </Link>
        </div>

        {/* Editorial Headline & Unboxed Capability Index */}
        <div className="relative z-10 max-w-xl">
          <h1
            className="text-[36px] xl:text-[44px] font-semibold leading-[1.12] tracking-[-0.03em] text-white"
            style={{ textWrap: 'balance' }}
          >
            Quiet precision for every release.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-300 max-w-md">
            Monitor visitor traffic, publish guides, triage user feedback, and inspect route health across sizesnap.in.
          </p>

          <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-3 gap-6">
            <div>
              <div className="text-[11px] font-mono tabular-nums text-slate-400">
                01
              </div>
              <div className="mt-1 text-sm font-medium text-white">
                Analytics
              </div>
              <div className="mt-0.5 text-xs text-slate-400">
                Traffic &amp; live usage
              </div>
            </div>
            <div>
              <div className="text-[11px] font-mono tabular-nums text-slate-400">
                02
              </div>
              <div className="mt-1 text-sm font-medium text-white">
                Publishing
              </div>
              <div className="mt-0.5 text-xs text-slate-400">
                Blog CMS &amp; webmail
              </div>
            </div>
            <div>
              <div className="text-[11px] font-mono tabular-nums text-slate-400">
                03
              </div>
              <div className="mt-1 text-sm font-medium text-white">
                Operations
              </div>
              <div className="mt-0.5 text-xs text-slate-400">
                Feedback &amp; health
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Executive Authentication Panel */}
      <main className="flex-1 relative flex flex-col min-h-screen bg-[#0B0F19] lg:border-l lg:border-white/[0.08]">
        {/* Mobile ambient visual header accent */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-x-0 top-0 h-56 overflow-hidden pointer-events-none"
        >
          <Image
            src="/assets/admin-console-visual.jpg"
            alt=""
            fill
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-top opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/40 via-[#0B0F19]/75 to-[#0B0F19]" />
        </div>

        {/* Clean Single-Row Top Bar */}
        <header className="relative z-10 flex items-center justify-between gap-4 px-6 sm:px-10 h-16 shrink-0">
          <Link
            prefetch={false}
            href="/"
            className="inline-flex lg:hidden items-center gap-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0"
          >
            <span className="w-7 h-7 rounded-md bg-white p-1 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="SizeSnap"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </span>
            <span>SizeSnap</span>
          </Link>
          <span className="hidden lg:inline-block" />

          <Link
            prefetch={false}
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to site</span>
          </Link>
        </header>

        {/* Centered Open-Canvas Sign-In Column */}
        <div className="relative z-10 flex-1 flex items-center justify-center px-6 sm:px-10 py-10">
          <div className="w-full max-w-[380px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-8">
                  <p className="text-xs font-medium tracking-wide text-slate-400 mb-2">
                    Administrator console
                  </p>
                  <h2 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] text-white leading-tight">
                    {mode === 'login' ? 'Welcome back' : 'Reset password'}
                  </h2>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    {mode === 'login'
                      ? 'Sign in with your administrator email and password to continue.'
                      : 'Enter your administrator email to receive a password reset link.'}
                  </p>
                </div>

                {/* Error Notice */}
                {error && (
                  <div
                    role="alert"
                    className="mb-6 flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-3 text-xs leading-relaxed text-red-200"
                  >
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Success Notice */}
                {successMessage && (
                  <div
                    role="status"
                    className="mb-6 flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 text-xs leading-relaxed text-emerald-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{successMessage}</span>
                  </div>
                )}

                {mode === 'login' ? (
                  <form onSubmit={handleLogin} className="space-y-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="admin-email"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Email address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-500 pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="admin-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@sizesnap.in"
                          className="w-full h-12 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 bg-white/[0.04] rounded-lg border border-white/[0.12] hover:border-white/[0.22] focus-visible:outline-none focus-visible:border-[#818CF8] focus-visible:ring-2 focus-visible:ring-[#818CF8]/30 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="admin-password"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Password
                        </label>
                        <button
                          type="button"
                          onClick={() => switchMode('reset')}
                          className="text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-500 pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="admin-password"
                          type={showPassword ? 'text' : 'password'}
                          required
                          autoComplete="current-password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          onKeyDown={handlePasswordKeyEvent}
                          onKeyUp={handlePasswordKeyEvent}
                          onBlur={() => setCapsLockOn(false)}
                          placeholder="Enter your password"
                          className="w-full h-12 pl-10 pr-12 text-sm text-white placeholder:text-slate-500 bg-white/[0.04] rounded-lg border border-white/[0.12] hover:border-white/[0.22] focus-visible:outline-none focus-visible:border-[#818CF8] focus-visible:ring-2 focus-visible:ring-[#818CF8]/30 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-md text-slate-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8]/50 transition-colors cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      {capsLockOn && (
                        <p className="text-[11px] font-medium text-amber-300">
                          Caps Lock is turned on.
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-0.5">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={rememberEmail}
                        onClick={() => setRememberEmail((prev) => !prev)}
                        className="inline-flex items-center gap-2.5 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer select-none"
                      >
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                            rememberEmail
                              ? 'bg-white border-white text-[#0B0F19]'
                              : 'bg-white/[0.04] border-white/[0.2] text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>Remember my email</span>
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full h-12 mt-2 bg-white hover:bg-slate-100 active:scale-[0.99] text-[#0B0F19] text-sm font-semibold px-4 rounded-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19] cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Signing in...</span>
                        </>
                      ) : (
                        <>
                          <span>Sign in to console</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handlePasswordReset} className="space-y-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="reset-email"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Administrator email
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-500 pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="reset-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@sizesnap.in"
                          className="w-full h-12 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 bg-white/[0.04] rounded-lg border border-white/[0.12] hover:border-white/[0.22] focus-visible:outline-none focus-visible:border-[#818CF8] focus-visible:ring-2 focus-visible:ring-[#818CF8]/30 transition-colors"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full h-12 bg-white hover:bg-slate-100 active:scale-[0.99] text-[#0B0F19] text-sm font-semibold px-4 rounded-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19] cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending link...</span>
                        </>
                      ) : (
                        <span>Send reset link</span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="w-full h-10 text-xs font-medium text-slate-400 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to sign in</span>
                    </button>
                  </form>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Quiet Legal Footer */}
        <footer className="relative z-10 px-6 sm:px-10 py-6 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>© 2026 SizeSnap</span>
          <div className="flex items-center gap-2">
            <span>Protected by Firebase Authentication</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
