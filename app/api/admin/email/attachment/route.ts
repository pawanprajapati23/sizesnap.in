import { NextRequest, NextResponse } from 'next/server';
import { getResendClient, isResendConfigured } from '@/lib/resend';

export async function GET(req: NextRequest) {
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

    // Fetch the binary buffer from Resend CDN and stream with proper preview headers
    try {
      const upstreamRes = await fetch(downloadUrl);
      if (!upstreamRes.ok) {
        // If streaming fails, redirect to the CDN signed URL directly
        return NextResponse.redirect(downloadUrl);
      }

      const buffer = await upstreamRes.arrayBuffer();
      const headers = new Headers();
      headers.set('Content-Type', contentType);
      headers.set('Content-Length', buffer.byteLength.toString());

      // If download=1, force file save; otherwise inline preview (e.g. PDF viewer)
      const dispositionType = download ? 'attachment' : 'inline';
      headers.set('Content-Disposition', `${dispositionType}; filename="${encodeURIComponent(filename)}"`);
      headers.set('Cache-Control', 'public, max-age=3600');

      return new NextResponse(buffer, {
        status: 200,
        headers,
      });
    } catch (streamErr) {
      console.warn('Error streaming attachment, redirecting to CDN URL:', streamErr);
      return NextResponse.redirect(downloadUrl);
    }
  } catch (error: any) {
    console.error('Attachment route error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to retrieve attachment' },
      { status: 500 }
    );
  }
}
