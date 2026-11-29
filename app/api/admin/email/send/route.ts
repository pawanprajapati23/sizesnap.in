import { NextRequest, NextResponse } from 'next/server';
import { getResendClient, isResendConfigured, DEFAULT_FROM_ADDRESS, RESEND_FROM_EMAIL } from '@/lib/resend';
import { saveEmailMessage } from '@/lib/firebase';

export async function POST(req: NextRequest) {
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

    const body = await req.json();
    const { to, subject, html, text, inReplyTo } = body;

    if (!to || !to.trim()) {
      return NextResponse.json({ success: false, error: 'Recipient email (to) is required.' }, { status: 400 });
    }

    if (!subject || !subject.trim()) {
      return NextResponse.json({ success: false, error: 'Subject is required.' }, { status: 400 });
    }

    if (!html && !text) {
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
      html: html || `<p style="white-space: pre-wrap; font-family: sans-serif;">${text}</p>`,
      text: text || '',
    };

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
