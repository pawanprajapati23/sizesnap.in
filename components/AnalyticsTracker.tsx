'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { trackToolUsage, trackDownload } from '@/lib/firebase';
import { recordPageVisit } from '@/lib/traffic-analytics';
import { ALL_TOOLS } from '@/data/tools';

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);

  // Record visitor traffic telemetry across all pages
  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    pathnameRef.current = pathname;
    recordPageVisit(pathname).catch(() => undefined);
  }, [pathname]);

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;
    // Track tool usage based on page view
    if (pathname) {
      // Find if the current path matches any tool slug
      const segments = pathname.split('/');
      const lastSegment = segments[segments.length - 1];
      
      if (lastSegment) {
        // Check if it's a known tool
        const isTool = ALL_TOOLS.some(tool => tool.slug === lastSegment);
        if (isTool) {
          trackToolUsage(lastSegment);
        }
      }
    }
  }, [pathname]);

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;
    // Global click listener for downloads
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
              trackDownload(pathSlug);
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

  return null; // This component doesn't render anything
}
