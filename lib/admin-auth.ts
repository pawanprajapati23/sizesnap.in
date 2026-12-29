import { NextResponse } from 'next/server';

const FIREBASE_AUTH_LOOKUP_URL = 'https://identitytoolkit.googleapis.com/v1/accounts:lookup';

export interface VerifiedAdminUser {
  uid: string;
  email: string;
}

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function verifyAdminRequest(
  req: Request
): Promise<{ user: VerifiedAdminUser } | { response: NextResponse }> {
  const authHeader = req.headers.get('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    return {
      response: NextResponse.json(
        { success: false, error: 'Unauthorized: Missing authentication token.' },
        { status: 401 }
      ),
    };
  }

  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken || idToken.length < 20) {
    return {
      response: NextResponse.json(
        { success: false, error: 'Unauthorized: Invalid authentication token.' },
        { status: 401 }
      ),
    };
  }

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || process.env.FIREBASE_WEB_API_KEY;
  if (!apiKey) {
    // Fall back to project lookup via firebase web config imported dynamically
    try {
      const { FIREBASE_WEB_API_KEY } = await import('@/lib/firebase');
      return await lookupFirebaseToken(idToken, FIREBASE_WEB_API_KEY);
    } catch {
      return {
        response: NextResponse.json(
          { success: false, error: 'Auth verification is not configured.' },
          { status: 500 }
        ),
      };
    }
  }

  return lookupFirebaseToken(idToken, apiKey);
}

async function lookupFirebaseToken(
  idToken: string,
  apiKey: string
): Promise<{ user: VerifiedAdminUser } | { response: NextResponse }> {
  try {
    const res = await fetch(`${FIREBASE_AUTH_LOOKUP_URL}?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
      cache: 'no-store',
    });

    if (!res.ok) {
      return {
        response: NextResponse.json(
          { success: false, error: 'Unauthorized: Session expired or invalid.' },
          { status: 401 }
        ),
      };
    }

    const data = (await res.json()) as {
      users?: Array<{ localId?: string; email?: string; disabled?: boolean }>;
    };
    const account = data.users?.[0];
    if (!account?.localId || !account.email || account.disabled) {
      return {
        response: NextResponse.json(
          { success: false, error: 'Unauthorized: Account unavailable.' },
          { status: 401 }
        ),
      };
    }

    const allowedRaw = process.env.ADMIN_EMAIL?.trim();
    if (allowedRaw) {
      const allowedEmails = allowedRaw
        .split(',')
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean);
      if (allowedEmails.length > 0 && !allowedEmails.includes(account.email.toLowerCase())) {
        return {
          response: NextResponse.json(
            { success: false, error: 'Forbidden: Admin access required.' },
            { status: 403 }
          ),
        };
      }
    }

    return {
      user: {
        uid: account.localId,
        email: account.email,
      },
    };
  } catch (err) {
    console.error('Admin token verification error:', err);
    return {
      response: NextResponse.json(
        { success: false, error: 'Unauthorized: Could not verify session.' },
        { status: 401 }
      ),
    };
  }
}
