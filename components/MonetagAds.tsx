'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const MONETAG_ZONES = [
  { zone: '12042471', src: 'https://nap5k.com/tag.min.js' },
  { zone: '11970631', src: 'https://n6wxm.com/vignette.min.js' },
] as const;

export function MonetagAds() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  useEffect(() => {
    if (isAdmin) return;

    let injected = false;
    const inject = () => {
      if (injected) return;
      injected = true;
      const target = [document.documentElement, document.body].filter(Boolean).pop();
      if (!target) return;

      MONETAG_ZONES.forEach(({ zone, src }) => {
        if (document.querySelector(`script[data-zone="${zone}"]`)) return;
        const s = document.createElement('script');
        s.dataset.zone = zone;
        s.src = src;
        s.async = true;
        target.appendChild(s);
      });
    };

    const timer = window.setTimeout(inject, 2500);
    window.addEventListener('pointerdown', inject, { once: true, passive: true });
    window.addEventListener('scroll', inject, { once: true, passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', inject);
      window.removeEventListener('scroll', inject);
    };
  }, [isAdmin]);

  return null;
}

export default MonetagAds;
