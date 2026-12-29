import { NextRequest, NextResponse } from 'next/server';
import { getResendClient, isResendConfigured, DEFAULT_FROM_ADDRESS, RESEND_FROM_EMAIL } from '@/lib/resend';
import { saveEmailMessage } from '@/lib/firebase';
import { verifyAdminRequest, escapeHtml } from '@/lib/admin-auth';

const MAX_TOTAL_ATTACHMENT_BYTES = 4 * 1024 * 1024; // 4 MB safe limit for serverless body

export async function POST(req: NextRequest) {
  const authResult = await verifyAdminRequest(req);
  if ('response' in authResult) return authResult.response;

  try {
    if (!isResendConfigured()) {
      return NextResponse.json(
        {
          success: false,
          error: 'RESEND_API_KEY is not configured in .env. Please set RESEND_API_KEY to send emails.',
        },
        { status: 400 }
      );
    }

    const contentType = req.headers.get('content-type') || '';
    let to = '';
    let subject = '';
    let html = '';
    let text = '';
    let inReplyTo = '';
    const resendAttachments: { filename: string; content: Buffer; contentType?: string }[] = [];

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      to = String(formData.get('to') || '');
      subject = String(formData.get('subject') || '');
      html = String(formData.get('html') || '');
      text = String(formData.get('text') || '');
      inReplyTo = String(formData.get('inReplyTo') || '');

      const files = formData.getAll('attachments');
      let totalSize = 0;

      for (const entry of files) {
        if (entry instanceof File && entry.size > 0) {
          totalSize += entry.size;
          if (totalSize > MAX_TOTAL_ATTACHMENT_BYTES) {
            return NextResponse.json(
              { success: false, error: 'Total attachment size must be under 4 MB.' },
              { status: 400 }
            );
          }
          const buf = Buffer.from(await entry.arrayBuffer());
          resendAttachments.push({
            filename: entry.name || 'attachment',
            content: buf,
            contentType: entry.type || undefined,
          });
        }
      }
    } else {
      const body = await req.json();
      to = body.to || '';
      subject = body.subject || '';
      html = body.html || '';
      text = body.text || '';
      inReplyTo = body.inReplyTo || '';

      if (Array.isArray(body.attachments)) {
        let totalSize = 0;
        for (const att of body.attachments) {
          if (att?.filename && att?.content) {
            const buf = Buffer.from(att.content, 'base64');
            totalSize += buf.byteLength;
            if (totalSize > MAX_TOTAL_ATTACHMENT_BYTES) {
              return NextResponse.json(
                { success: false, error: 'Total attachment size must be under 4 MB.' },
                { status: 400 }
              );
            }
            resendAttachments.push({
              filename: att.filename,
              content: buf,
              contentType: att.contentType || undefined,
            });
          }
        }
      }
    }

    if (!to || !to.trim()) {
      return NextResponse.json({ success: false, error: 'Recipient email (to) is required.' }, { status: 400 });
    }

    if (!subject || !subject.trim()) {
      return NextResponse.json({ success: false, error: 'Subject is required.' }, { status: 400 });
    }

    if (!html && !text && resendAttachments.length === 0) {
      return NextResponse.json({ success: false, error: 'Email content (message) cannot be empty.' }, { status: 400 });
    }

    const resend = getResendClient();

    // Prepare headers if this is a reply to an existing message thread
    const headers: Record<string, string> = {};
    if (inReplyTo) {
      headers['In-Reply-To'] = inReplyTo;
      headers['References'] = inReplyTo;
    }

    const emailPayload: any = {
      from: DEFAULT_FROM_ADDRESS,
      to: typeof to === 'string' ? to.split(',').map((e) => e.trim()) : to,
      replyTo: RESEND_FROM_EMAIL,
      subject: subject.trim(),
      html: html || `<p style="white-space: pre-wrap; font-family: sans-serif;">${escapeHtml(text)}</p>`,
      text: text || '',
    };

    if (resendAttachments.length > 0) {
      emailPayload.attachments = resendAttachments;
    }

    if (Object.keys(headers).length > 0) {
      emailPayload.headers = headers;
    }

    const { data, error } = await resend.emails.send(emailPayload);

    if (error) {
      console.error('Resend send error:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const emailId = data?.id || `sent_${Date.now()}`;

    // Record outbound email in Firebase Realtime Database
    try {
      await saveEmailMessage(
        {
          direction: 'outbound',
          from: DEFAULT_FROM_ADDRESS,
          to: Array.isArray(emailPayload.to) ? emailPayload.to : [emailPayload.to],
          subject: subject.trim(),
          html: emailPayload.html,
          text: emailPayload.text,
          timestamp: Date.now(),
          messageId: emailId,
          folder: 'sent',
          read: true,
          inReplyTo: inReplyTo || undefined,
        },
        emailId
      );
    } catch (dbErr) {
      console.warn('Could not save sent email to Firebase:', dbErr);
    }

    return NextResponse.json({
      success: true,
      emailId,
      message: 'Email successfully sent via Resend.',
    });
  } catch (error: any) {
    console.error('Send route error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Internal server error while sending email' },
      { status: 500 }
    );
  }
}
