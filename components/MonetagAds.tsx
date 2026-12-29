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

    const target = [document.documentElement, document.body].filter(Boolean).pop();
    if (!target) return;

    MONETAG_ZONES.forEach(({ zone, src }) => {
      if (document.querySelector(`script[data-zone="${zone}"]`)) return;
      const s = document.createElement('script');
      s.dataset.zone = zone;
      s.dataset.cfasync = 'false';
      s.src = src;
      s.async = true;
      target.appendChild(s);
    });
  }, [isAdmin]);

  return null;
}

export default MonetagAds;
