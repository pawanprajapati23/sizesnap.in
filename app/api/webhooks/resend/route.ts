import { NextRequest, NextResponse } from 'next/server';
import { getResendClient, isResendConfigured, RESEND_FROM_EMAIL } from '@/lib/resend';
import { saveEmailMessage } from '@/lib/firebase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const eventType = body?.type;
    const eventData = body?.data || {};

    // Check if this is an inbound email received event
    if (eventType === 'email.received' || eventType === 'inbox.email.received' || eventData.email_id) {
      const emailId = eventData.email_id || eventData.id;

      let fullEmailContent = {
        html: '',
        text: '',
        subject: eventData.subject || '(No Subject)',
        from: eventData.from || 'Unknown Sender',
        to: Array.isArray(eventData.to) ? eventData.to : [eventData.to || RESEND_FROM_EMAIL],
        message_id: eventData.message_id || null,
      };

      // If Resend API is configured, retrieve the full email body
      if (isResendConfigured() && emailId) {
        try {
          const resend = getResendClient();
          const { data, error } = await resend.emails.receiving.get(emailId);
          if (data && !error) {
            fullEmailContent = {
              html: data.html || '',
              text: data.text || '',
              subject: data.subject || fullEmailContent.subject,
              from: data.from || fullEmailContent.from,
              to: Array.isArray(data.to) ? data.to : fullEmailContent.to,
              message_id: data.message_id || fullEmailContent.message_id,
            };
          }
        } catch (fetchErr) {
          console.warn('Could not fetch full email body from Resend API:', fetchErr);
        }
      }

      // Persist in Firebase Realtime Database
      await saveEmailMessage(
        {
          direction: 'inbound',
          from: fullEmailContent.from,
          to: fullEmailContent.to,
          subject: fullEmailContent.subject,
          text: fullEmailContent.text,
          html: fullEmailContent.html,
          timestamp: Date.now(),
          messageId: fullEmailContent.message_id || emailId,
          folder: 'inbox',
          read: false,
        },
        emailId
      );

      return NextResponse.json({ success: true, message: 'Inbound email processed and saved' });
    }

    return NextResponse.json({ success: true, message: 'Event acknowledged' });
  } catch (error: any) {
    console.error('Webhook error:', error);
    // Return 200 so webhook provider doesn't choke, but include error info
    return NextResponse.json(
      { success: false, error: error?.message || 'Webhook processing failed' },
      { status: 200 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'active',
    endpoint: '/api/webhooks/resend',
    description: 'Resend Inbound Email Webhook Receiver',
  });
}
