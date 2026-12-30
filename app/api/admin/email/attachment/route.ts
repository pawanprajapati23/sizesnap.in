import { NextRequest, NextResponse } from 'next/server';
import { getResendClient, isResendConfigured } from '@/lib/resend';
import { verifyAdminRequest } from '@/lib/admin-auth';

export async function GET(req: NextRequest) {
  const authResult = await verifyAdminRequest(req);
  if ('response' in authResult) return authResult.response;

  try {
    if (!isResendConfigured()) {
      return NextResponse.json(
        { success: false, error: 'RESEND_API_KEY is not configured in .env' },
        { status: 400 }
      );
    }

    const { searchParams } = new URL(req.url);
    const emailId = searchParams.get('emailId');
    const attachmentId = searchParams.get('attachmentId');
    const download = searchParams.get('download') === '1';

    if (!emailId || !attachmentId) {
      return NextResponse.json(
        { success: false, error: 'emailId and attachmentId query parameters are required' },
        { status: 400 }
      );
    }

    const resend = getResendClient();

    let downloadUrl: string | null = null;
    let filename = 'attachment';
    let contentType = 'application/octet-stream';

    // 1. Try receiving emails attachments first (inbound mail)
    try {
      const res = await resend.get<any>(`/emails/receiving/${emailId}/attachments/${attachmentId}`);
      if (res.data?.download_url) {
        downloadUrl = res.data.download_url;
        filename = res.data.filename || filename;
        contentType = res.data.content_type || contentType;
      }
    } catch (e) {
      // Inbound attachment not found, proceed to fallback
    }

    // 2. Fallback to outbound transactional emails attachments if needed
    if (!downloadUrl) {
      try {
        const res = await resend.get<any>(`/emails/${emailId}/attachments/${attachmentId}`);
        if (res.data?.download_url) {
          downloadUrl = res.data.download_url;
          filename = res.data.filename || filename;
          contentType = res.data.content_type || contentType;
        }
      } catch (e) {
        // Fallback
      }
    }

    if (!downloadUrl) {
      return NextResponse.json(
        { success: false, error: 'Attachment not found or download link is unavailable' },
        { status: 404 }
      );
    }

    // Validate upstream download URL scheme before fetching/redirecting
    try {
      const parsed = new URL(downloadUrl);
      if (parsed.protocol !== 'https:') {
        return NextResponse.json(
          { success: false, error: 'Invalid attachment download URL.' },
          { status: 400 }
        );
      }
    } catch {
      return NextResponse.json(
        { success: false, error: 'Invalid attachment download URL.' },
        { status: 400 }
      );
    }

    // Fetch the binary buffer from Resend CDN and stream with proper preview headers
    try {
      const upstreamRes = await fetch(downloadUrl);
      if (!upstreamRes.ok) {
        return NextResponse.json(
          { success: false, error: `Upstream attachment server returned ${upstreamRes.status}` },
          { status: 502 }
        );
      }

      const buffer = await upstreamRes.arrayBuffer();
      const headers = new Headers();
      const lowerType = contentType.toLowerCase();
      const isActiveMarkup =
        lowerType.includes('text/html') ||
        lowerType.includes('image/svg') ||
        lowerType.includes('javascript') ||
        lowerType.includes('xml');
      headers.set('Content-Type', isActiveMarkup ? 'application/octet-stream' : contentType);
      headers.set('Content-Length', buffer.byteLength.toString());
      headers.set('X-Content-Type-Options', 'nosniff');

      // Force download for HTML/SVG/scripts so attachments can never execute inside the origin
      const dispositionType = download || isActiveMarkup ? 'attachment' : 'inline';
      headers.set('Content-Disposition', `${dispositionType}; filename="${encodeURIComponent(filename)}"`);
      headers.set('Cache-Control', 'private, max-age=300');

      return new NextResponse(buffer, {
        status: 200,
        headers,
      });
    } catch (streamErr) {
      console.error('Error streaming attachment:', streamErr);
      return NextResponse.json(
        { success: false, error: 'Failed to stream attachment safely' },
        { status: 502 }
      );
    }
  } catch (error: any) {
    console.error('Attachment route error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to retrieve attachment' },
      { status: 500 }
    );
  }
}
