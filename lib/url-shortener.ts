import crypto from 'crypto';

export const FIREBASE_DB_URL = 'https://sizesnapji-default-rtdb.firebaseio.com';
export const SHORT_LINKS_BASE_PATH = 'toolUsage/_shortLinks';

const CODE_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const RESERVED_ALIASES = new Set([
  'admin',
  'api',
  'tools',
  'blog',
  'exams',
  'guides',
  'about',
  'contact',
  'privacy',
  'privacy-policy',
  'terms',
  'sitemap',
  'robots',
  'login',
  'test',
  'null',
  'undefined',
]);

export interface ShortLinkRecord {
  code: string;
  url: string;
  createdAt: number;
  clicks: number;
  lastClickedAt?: number;
  customAlias?: boolean;
}

export function generateShortCode(length = 6): string {
  const bytes = crypto.randomBytes(length);
  let out = '';
  for (let i = 0; i < length; i++) {
    out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return out;
}

function isPrivateOrLocalHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host === '[::1]' ||
    host === '::1' ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return true;
  }

  // Block private IPv4 ranges
  if (/^10\./.test(host) || /^192\.168\./.test(host) || /^169\.254\./.test(host)) {
    return true;
  }
  const match172 = host.match(/^172\.(\d+)\./);
  if (match172) {
    const second = Number(match172[1]);
    if (second >= 16 && second <= 31) return true;
  }

  return false;
}

export function validateAndNormalizeUrl(rawInput: string): { valid: true; url: string } | { valid: false; error: string } {
  const trimmed = (rawInput || '').trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter a URL to shorten.' };
  }
  if (trimmed.length > 2048) {
    return { valid: false, error: 'URL is too long (maximum 2048 characters).' };
  }

  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:') ||
    lower.startsWith('file:')
  ) {
    return { valid: false, error: 'Unsupported or unsafe URL scheme.' };
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return { valid: false, error: 'Invalid URL format. Example: https://example.com/page' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { valid: false, error: 'Only http:// and https:// URLs are supported.' };
  }

  if (!parsed.hostname || !parsed.hostname.includes('.')) {
    return { valid: false, error: 'Please enter a valid domain name (e.g. example.com).' };
  }

  if (isPrivateOrLocalHost(parsed.hostname)) {
    return { valid: false, error: 'Localhost or private network URLs cannot be shortened.' };
  }

  if (
    (parsed.hostname === 'sizesnap.in' || parsed.hostname === 'www.sizesnap.in') &&
    parsed.pathname.startsWith('/s/')
  ) {
    return { valid: false, error: 'Cannot shorten an already shortened SizeSnap link.' };
  }

  return { valid: true, url: parsed.toString() };
}

export function validateAlias(rawAlias: string): { valid: true; alias: string } | { valid: false; error: string } {
  const alias = rawAlias.trim();
  if (!/^[a-zA-Z0-9_-]{3,24}$/.test(alias)) {
    return {
      valid: false,
      error: 'Custom alias must be 3–24 characters using only letters, numbers, hyphens (-), or underscores (_).',
    };
  }
  if (RESERVED_ALIASES.has(alias.toLowerCase()) || alias.startsWith('_')) {
    return { valid: false, error: 'This alias is reserved. Please choose another name.' };
  }
  return { valid: true, alias };
}

export async function getShortLink(code: string): Promise<ShortLinkRecord | null> {
  if (!/^[a-zA-Z0-9_-]{2,32}$/.test(code) || code.startsWith('_')) {
    return null;
  }
  const res = await fetch(`${FIREBASE_DB_URL}/${SHORT_LINKS_BASE_PATH}/${encodeURIComponent(code)}.json`, {
    cache: 'no-store',
  });
  if (!res.ok) return null;
  const data = await res.json();
  if (!data || typeof data !== 'object' || typeof data.url !== 'string') {
    return null;
  }
  return data as ShortLinkRecord;
}

export async function saveShortLink(record: ShortLinkRecord): Promise<boolean> {
  const res = await fetch(`${FIREBASE_DB_URL}/${SHORT_LINKS_BASE_PATH}/${encodeURIComponent(record.code)}.json`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),
  });
  return res.ok;
}

export async function incrementShortLinkClicks(code: string, currentClicks: number): Promise<void> {
  try {
    await fetch(`${FIREBASE_DB_URL}/${SHORT_LINKS_BASE_PATH}/${encodeURIComponent(code)}.json`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clicks: (currentClicks || 0) + 1,
        lastClickedAt: Date.now(),
      }),
    });
  } catch {
    // Non-blocking click telemetry
  }
}
