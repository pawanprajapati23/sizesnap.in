'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    pathnameRef.current = pathname;

    let cancelled = false;
    let sent = false;

    const flushTelemetry = () => {
      if (cancelled || sent) return;
      sent = true;

      import('@/lib/visit-tracker')
        .then(({ recordPageVisit }) => recordPageVisit(pathname))
        .catch(() => undefined);

      const segments = pathname.split('/').filter(Boolean);
      if (segments.length === 2 && segments[0] === 'tools' && segments[1]) {
        const slug = segments[1];
        import('@/lib/firebase')
          .then(({ trackToolUsage }) => trackToolUsage(slug))
          .catch(() => undefined);
      }
    };

    const timer = window.setTimeout(flushTelemetry, 2800);
    const onInteract = () => flushTelemetry();
    window.addEventListener('pointerdown', onInteract, { once: true, passive: true });
    window.addEventListener('keydown', onInteract, { once: true, passive: true });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', onInteract);
      window.removeEventListener('keydown', onInteract);
    };
  }, [pathname]);

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;

    const handleClick = (e: MouseEvent) => {
      // Ignore synthetic programmatic clicks (e.g. hidden <a download>.click()) to prevent double counting
      if (!e.isTrusted) return;

      let target = e.target as Element | null;
      if (target && target.closest('[data-feedback-widget="true"]')) return;

      while (target && target !== document.body) {
        if (target instanceof HTMLElement) {
          const isDisabled =
            target instanceof HTMLButtonElement && target.disabled;
          if (!isDisabled) {
            const hasDownloadAttr = target.hasAttribute('download');
            const text = (target.innerText || target.textContent || '').toLowerCase();
            const isDownloadButton =
              target.tagName === 'BUTTON' &&
              (text.includes('download') || text.includes('save'));
            const isDownloadLink =
              target.tagName === 'A' &&
              (hasDownloadAttr || text.includes('download'));

            if (hasDownloadAttr || isDownloadButton || isDownloadLink) {
              const pathSlug = pathnameRef.current
                ? pathnameRef.current.replace(/^\/tools\//, '').replace(/^\//, '').split('/')[0]
                : undefined;

              import('@/lib/firebase')
                .then(({ trackDownload }) => trackDownload(pathSlug))
                .catch(() => undefined);

              window.dispatchEvent(
                new CustomEvent('sizesnap:download-complete', {
                  detail: {
                    path: pathnameRef.current || window.location.pathname,
                    slug: pathSlug,
                  },
                })
              );
              break;
            }
          }
        }
        target = target.parentElement;
      }
    };

    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, [pathname]);

  return null;
}
