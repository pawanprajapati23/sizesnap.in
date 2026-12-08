import { NextRequest, NextResponse } from 'next/server';

const MAX_DOWNLOAD_BYTES = 4 * 1024 * 1024; // 4 MB cap per chunk
const MIN_DOWNLOAD_BYTES = 32 * 1024; // 32 KB
const MAX_UPLOAD_BYTES = 3 * 1024 * 1024; // 3 MB cap per upload chunk

// Deterministic pseudo-random buffer so proxies/gzip cannot shrink it trivially
function createPayloadBuffer(byteLength: number): Uint8Array {
  const buf = new Uint8Array(byteLength);
  let seed = 0x9e3779b9;
  for (let i = 0; i < byteLength; i++) {
    seed = (seed ^ (seed << 13)) >>> 0;
    seed = (seed ^ (seed >>> 17)) >>> 0;
    seed = (seed ^ (seed << 5)) >>> 0;
    buf[i] = seed & 0xff;
  }
  return buf;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('mode') || 'ping';

  if (mode === 'ping') {
    return NextResponse.json(
      { ok: true, ts: Date.now() },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      }
    );
  }

  const requested = parseInt(searchParams.get('bytes') || '1048576', 10);
  const safeBytes = Number.isNaN(requested)
    ? 1048576
    : Math.max(MIN_DOWNLOAD_BYTES, Math.min(MAX_DOWNLOAD_BYTES, requested));

  const payload = createPayloadBuffer(safeBytes);
  return new NextResponse(Buffer.from(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Length': String(safeBytes),
      'Cache-Control': 'no-store, no-cache, must-revalidate',
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const contentLengthHeader = request.headers.get('content-length');
    if (contentLengthHeader) {
      const declared = parseInt(contentLengthHeader, 10);
      if (!Number.isNaN(declared) && declared > MAX_UPLOAD_BYTES) {
        return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
      }
    }

    const buf = await request.arrayBuffer();
    if (buf.byteLength > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
    }

    return NextResponse.json(
      { ok: true, receivedBytes: buf.byteLength, ts: Date.now() },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      }
    );
  } catch {
    return NextResponse.json({ error: 'Upload probe failed' }, { status: 400 });
  }
}
