'use client';

import '@/app/globals.css';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Plus_Jakarta_Sans } from 'next/font/google';
import AdminGuard from '@/components/AdminGuard';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase-auth';
import {
  LayoutDashboard,
  Activity,
  Wrench,
  HeartPulse,
  Inbox,
  Mail,
  BookOpen,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const NAV_GROUPS = [
  {
    groupLabel: 'Analytics',
    items: [
      { href: '/admin', label: 'Overview & Traffic', icon: LayoutDashboard },
      { href: '/admin/live-activity', label: 'Live Conversions', icon: Activity },
      { href: '/admin/tools', label: 'Tools & Diagnostics', icon: Wrench },
    ],
  },
  {
    groupLabel: 'Content & Operations',
    items: [
      { href: '/admin/mail', label: 'Email Webmail', icon: Mail },
      { href: '/admin/blog', label: 'Blog CMS', icon: BookOpen },
      { href: '/admin/inbox', label: 'User Feedback', icon: Inbox },
      { href: '/admin/health', label: 'Route Health', icon: HeartPulse },
    ],
  },
];

const PAGE_TITLES: Record<string, string> = {
  '/admin': 'Overview & Visitor Traffic',
  '/admin/mail': 'Webmail & Email Management',
  '/admin/live-activity': 'Live Conversion Stream',
  '/admin/tools': 'Tools Catalog & Diagnostics',
  '/admin/performance': 'Tools Catalog & Diagnostics',
  '/admin/errors': 'Tools Catalog & Diagnostics',
  '/admin/blog': 'Blog Content Manager',
  '/admin/inbox': 'User Feedback Inbox',
  '/admin/health': 'Route Latency & Health Probe',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLoginPage = pathname === '/admin/login';

  // Prevent and clean up any ad network overlays, iframes, or scripts inside admin
  useEffect(() => {
    const cleanupAds = () => {
      const adSelectors = [
        'script[src*="quge5.com"]',
        'script[src*="nap5k.com"]',
        'script[src*="n6wxm.com"]',
        'script[src*="bauval.org"]',
        '[id^="container-3c50f070687ff"]',
        'script[src*="monetag"]',
        '[id^="zone-"]',
        '.ad-container',
        'ins.adsbygoogle',
        'div[style*="2147483647"]',
      ];
      adSelectors.forEach((sel) => {
        document.querySelectorAll(sel).forEach((el) => el.remove());
      });
    };

    cleanupAds();
    const timer = setTimeout(cleanupAds, 500);
    return () => clearTimeout(timer);
  }, [pathname]);

  const currentTitle =
    (pathname && PAGE_TITLES[pathname]) ||
    (pathname?.startsWith('/admin/blog/edit') ? 'Article Editor' : 'Admin Console');

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/admin/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (isLoginPage) {
    return <AdminGuard>{children}</AdminGuard>;
  }

  return (
    <AdminGuard>
      <div
        id="admin-root"
        className={`${jakarta.className} min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col antialiased selection:bg-white/20 selection:text-white`}
        style={{ colorScheme: 'dark' }}
      >
        {/* Top Bar */}
        <header className="sticky top-0 z-40 h-14 w-full bg-[#070A11]/95 backdrop-blur-md border-b border-white/[0.08]">
          <div className="flex h-full items-center justify-between gap-6 px-4 sm:px-6">
            {/* Left: Mobile Drawer Button + Brand & Breadcrumb */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <Link
                prefetch={false}
                href="/admin"
                className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-white whitespace-nowrap shrink-0"
              >
                <span className="w-7 h-7 rounded-md bg-white p-1 flex items-center justify-center shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo.png"
                    alt="SizeSnap"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </span>
                <span>SizeSnap Console</span>
              </Link>

              <span className="hidden sm:inline text-white/20" aria-hidden="true">
                /
              </span>
              <span className="hidden sm:inline text-sm font-medium text-slate-400 truncate">
                {currentTitle}
              </span>
            </div>

            {/* Right: Public Site Link + Account + Sign Out */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <Link
                prefetch={false}
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span className="hidden sm:inline">Open Public Site</span>
                <span className="sm:hidden">Site</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </Link>

              <span className="hidden sm:inline h-4 w-px bg-white/[0.1]" aria-hidden="true" />

              <div className="hidden sm:flex items-center gap-2.5 text-xs whitespace-nowrap">
                <span className="w-6 h-6 rounded-md bg-white/[0.08] border border-white/[0.1] flex items-center justify-center text-[10px] font-bold text-slate-200">
                  PP
                </span>
                <span className="font-semibold text-slate-200">Pawan Prajapati</span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/[0.2] text-xs font-medium text-slate-300 hover:text-rose-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="Sign out of Admin Console"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </header>

        {/* Workspace Shell: 240px Sidebar + Main Content Viewport */}
        <div className="flex flex-1 relative min-h-[calc(100vh-3.5rem)]">
          {mobileMenuOpen && (
            <div
              className="fixed inset-0 bg-black/70 backdrop-blur-xs z-30 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
          )}

          <aside
            className={`fixed md:sticky top-14 left-0 z-30 h-[calc(100vh-3.5rem)] w-60 bg-[#070A11] border-r border-white/[0.08] flex flex-col justify-between transition-transform duration-150 ease-out shrink-0 ${
              mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
            }`}
          >
            <nav className="p-4 space-y-6 overflow-y-auto">
              {NAV_GROUPS.map((group) => (
                <div key={group.groupLabel} className="space-y-1">
                  <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                    {group.groupLabel}
                  </div>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      pathname === item.href ||
                      (item.href === '/admin/tools' &&
                        (pathname === '/admin/performance' || pathname === '/admin/errors')) ||
                      (item.href === '/admin/blog' && pathname?.startsWith('/admin/blog'));

                    return (
                      <Link
                        prefetch={false}
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-white/[0.1] text-white border border-white/[0.1]'
                            : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-100 border border-transparent'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-white' : 'text-slate-500'
                          }`}
                        />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              ))}
            </nav>

            <div className="p-4 border-t border-white/[0.08] space-y-0.5">
              <div className="text-xs font-semibold text-slate-200 truncate">sizesnap.in</div>
              <div className="text-[11px] text-slate-500 truncate">Client-Side File Engine</div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 bg-[#0B0F19]" id="admin-main">
            <div className="max-w-6xl mx-auto">{children}</div>
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}
