import { NextRequest, NextResponse } from 'next/server';
import {
  generateShortCode,
  getShortLink,
  saveShortLink,
  validateAlias,
  validateAndNormalizeUrl,
} from '@/lib/url-shortener';
import { SITE_URL } from '@/lib/site';

// Lightweight per-IP sliding window rate limiter (prevents link spam floods)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (hits.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  ipHits.set(ip, hits);
  if (ipHits.size > 2000) {
    ipHits.clear();
  }
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please wait a minute before creating more short links.' },
        { status: 429, headers: { 'Retry-After': '60' } }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid JSON request body.' }, { status: 400 });
    }
    const rawUrl = typeof body?.url === 'string' ? body.url : '';
    const rawAlias = typeof body?.alias === 'string' ? body.alias.trim() : '';

    const urlCheck = validateAndNormalizeUrl(rawUrl);
    if (!urlCheck.valid) {
      return NextResponse.json({ success: false, error: urlCheck.error }, { status: 400 });
    }

    let code = '';
    let isCustom = false;

    if (rawAlias) {
      const aliasCheck = validateAlias(rawAlias);
      if (!aliasCheck.valid) {
        return NextResponse.json({ success: false, error: aliasCheck.error }, { status: 400 });
      }
      const existing = await getShortLink(aliasCheck.alias);
      if (existing) {
        return NextResponse.json(
          { success: false, error: `Alias "${aliasCheck.alias}" is already taken. Try another one.` },
          { status: 409 }
        );
      }
      code = aliasCheck.alias;
      isCustom = true;
    } else {
      // Generate unique 6-char code with collision retry
      for (let attempt = 0; attempt < 5; attempt++) {
        const candidate = generateShortCode(6);
        const existing = await getShortLink(candidate);
        if (!existing) {
          code = candidate;
          break;
        }
      }
      if (!code) {
        code = generateShortCode(8);
      }
    }

    const record = {
      code,
      url: urlCheck.url,
      createdAt: Date.now(),
      clicks: 0,
      lastClickedAt: 0,
      customAlias: isCustom,
    };

    const saved = await saveShortLink(record);
    if (!saved) {
      return NextResponse.json(
        { success: false, error: 'Could not save short link right now. Please try again.' },
        { status: 500 }
      );
    }

    const origin = SITE_URL;
    return NextResponse.json({
      success: true,
      code,
      shortUrl: `${origin}/s/${code}`,
      originalUrl: urlCheck.url,
      createdAt: record.createdAt,
      clicks: 0,
    });
  } catch (error: any) {
    console.error('URL shortener POST error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to shorten URL' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    let code = (searchParams.get('code') || '').trim();

    if (!code) {
      return NextResponse.json({ success: false, error: 'Short code is required.' }, { status: 400 });
    }

    // Extract short code even if user pasted full https://www.sizesnap.in/s/abc12 URL
    if (code.includes('/s/')) {
      code = code.split('/s/').pop()?.split(/[?#]/)[0] || '';
    }

    const record = await getShortLink(code);
    if (!record) {
      return NextResponse.json({ success: false, error: 'Short link not found.' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      code: record.code,
      shortUrl: `${SITE_URL}/s/${record.code}`,
      originalUrl: record.url,
      clicks: record.clicks || 0,
      createdAt: record.createdAt,
      lastClickedAt: record.lastClickedAt || null,
    });
  } catch (error: any) {
    console.error('URL shortener GET error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch link stats' },
      { status: 500 }
    );
  }
}
