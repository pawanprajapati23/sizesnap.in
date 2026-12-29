let lastLoggedPath = '';
let lastLoggedTime = 0;

function detectDevice(): 'desktop' | 'mobile' | 'tablet' {
  if (typeof window === 'undefined') return 'desktop';
  const ua = navigator.userAgent.toLowerCase();
  const width = window.innerWidth;

  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua) || (width >= 768 && width <= 1024)) {
    return 'tablet';
  }
  if (
    /Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/i.test(
      ua
    ) ||
    width < 768
  ) {
    return 'mobile';
  }
  return 'desktop';
}

function getOrSetVisitorId(): string {
  if (typeof window === 'undefined') return 'session';
  try {
    const existing = localStorage.getItem('sizesnap_vid');
    if (existing && existing.length >= 10) {
      return existing;
    }
    const created = `vid_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    localStorage.setItem('sizesnap_vid', created);
    return created;
  } catch {
    return `vid_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }
}

export async function recordPageVisit(path: string): Promise<void> {
  if (typeof window === 'undefined') return;

  if (
    path.startsWith('/admin') ||
    path.startsWith('/api') ||
    path.startsWith('/_next') ||
    path.includes('.')
  ) {
    return;
  }

  const now = Date.now();
  if (path === lastLoggedPath && now - lastLoggedTime < 5000) {
    return;
  }
  lastLoggedPath = path;
  lastLoggedTime = now;

  try {
    const [{ ref, set, push }, { db }] = await Promise.all([
      import('firebase/database'),
      import('@/lib/firebase'),
    ]);

    const visitorId = getOrSetVisitorId();
    const device = detectDevice();

    const visitsRef = ref(db, 'toolUsage/_trafficVisits');
    const newVisitRef = push(visitsRef);

    await set(newVisitRef, {
      id: newVisitRef.key,
      path: path.slice(0, 160),
      visitorId,
      device,
      timestamp: now,
    });
  } catch {
    // Non-blocking telemetry
  }
}
