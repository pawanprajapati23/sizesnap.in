'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';

export default function AdScripts() {
  const pathname = usePathname();

  // Strictly block ads on all admin routes and API routes
  if (!pathname || pathname.startsWith('/admin') || pathname.startsWith('/api')) {
    return null;
  }

  return (
    <Script
      id="monetag-ad-tag"
      src="https://quge5.com/88/tag.min.js"
      data-zone="306772"
      strategy="lazyOnload"
      data-cfasync="false"
    />
  );
}
