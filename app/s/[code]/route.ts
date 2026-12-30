import { NextRequest, NextResponse } from 'next/server';
import { getShortLink, incrementShortLinkClicks, isSafeRedirectTarget } from '@/lib/url-shortener';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const record = await getShortLink(code);

  if (!record || !record.url || !isSafeRedirectTarget(record.url)) {
    return NextResponse.redirect(new URL('/tools/url-shortener?notfound=1', req.url), {
      status: 302,
      headers: {
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  // Increment click count safely (awaited cleanly before redirect returns so serverless doesn't drop it)
  await incrementShortLinkClicks(record.code, record.clicks || 0);

  return NextResponse.redirect(record.url, {
    status: 307,
    headers: {
      'Cache-Control': 'no-store, max-age=0',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
