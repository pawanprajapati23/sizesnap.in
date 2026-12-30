'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const NATIVE_CONTAINER_ID = 'container-3c50f070687ff0a0e6143f7bb79d91c9';
const NATIVE_SCRIPT_SRC = 'https://bauval.org/21/3c50f070687ff0a0e6143f7bb79d91c9';
const BANNER_KEY = '08144582290ea67fb8c9eff4bb34d5f9';
const BANNER_SCRIPT_SRC = `https://bauval.org/22/${BANNER_KEY}`;

const BANNER_SRCDOC = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;display:flex;align-items:center;justify-content:center;width:300px;height:250px;}</style>
</head>
<body>
<script>
  atOptions = {
    'key' : '${BANNER_KEY}',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="${BANNER_SCRIPT_SRC}"></script>
</body>
</html>`;

export function AdsterraBanner300x250({ className = '' }: { className?: string }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (isAdmin) return;
    const el = wrapperRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      const id = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isAdmin, pathname]);

  if (isAdmin) return null;

  return (
    <div
      ref={wrapperRef}
      className={`w-full flex flex-col items-center justify-center ${className}`}
      aria-label="Advertisement"
    >
      <div className="bg-white border border-gray-200/90 rounded-[6px] px-1.5 sm:px-3 pt-2 pb-3 shadow-2xs flex flex-col items-center max-w-full overflow-hidden">
        <span className="text-[10px] font-medium uppercase tracking-widest text-gray-400 mb-1.5 leading-none select-none">
          Advertisement
        </span>
        <div className="w-[300px] max-w-full h-[250px] bg-gray-50/70 rounded-[4px] overflow-hidden flex items-center justify-center">
          {shouldLoad && (
            <iframe
              key={pathname}
              title="Advertisement"
              width={300}
              height={250}
              srcDoc={BANNER_SRCDOC}
              scrolling="no"
              frameBorder={0}
              loading="lazy"
              className="w-[300px] max-w-full h-[250px] border-0 block"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function AdsterraNativeBanner({ className = '' }: { className?: string }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (isAdmin) return;
    const el = wrapperRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      const id = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isAdmin, pathname]);

  useEffect(() => {
    if (isAdmin || !shouldLoad) return;
    const host = slotRef.current;
    if (!host) return;

    // Clear previous route's rendered native content before re-initializing
    host.innerHTML = '';

    const container = document.createElement('div');
    container.id = NATIVE_CONTAINER_ID;
    host.appendChild(container);

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.dataset.cfasync = 'false';
    script.src = NATIVE_SCRIPT_SRC;
    host.appendChild(script);

    return () => {
      host.innerHTML = '';
    };
  }, [isAdmin, shouldLoad, pathname]);

  if (isAdmin) return null;

  return (
    <div
      ref={wrapperRef}
      className={`w-full bg-white border border-gray-200/90 rounded-[6px] p-3 sm:p-4 shadow-2xs overflow-hidden ${className}`}
      aria-label="Sponsored content"
    >
      <span className="block text-[10px] font-medium uppercase tracking-widest text-gray-400 mb-2 leading-none select-none">
        Sponsored
      </span>
      <div
        ref={slotRef}
        className="w-full min-h-[140px] sm:min-h-[120px] flex flex-col justify-center"
      />
    </div>
  );
}
