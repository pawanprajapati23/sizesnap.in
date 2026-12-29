import { NextRequest, NextResponse } from 'next/server';
import { getResendClient, isResendConfigured, RESEND_FROM_EMAIL } from '@/lib/resend';
import { saveEmailMessage } from '@/lib/firebase';

async function verifySvixSignature(req: NextRequest, rawBody: string, secret: string): Promise<boolean> {
  const svixId = req.headers.get('svix-id');
  const svixTimestamp = req.headers.get('svix-timestamp');
  const svixSignature = req.headers.get('svix-signature');
  if (!svixId || !svixTimestamp || !svixSignature) return false;

  const tsNum = Number(svixTimestamp);
  if (!Number.isFinite(tsNum) || Math.abs(Date.now() / 1000 - tsNum) > 300) return false;

  const keyBase64 = secret.startsWith('whsec_') ? secret.slice(6) : secret;
  const keyBytes = Uint8Array.from(atob(keyBase64), (c) => c.charCodeAt(0));
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const signedPayload = `${svixId}.${svixTimestamp}.${rawBody}`;
  const sigBuf = await crypto.subtle.sign('HMAC', cryptoKey, new TextEncoder().encode(signedPayload));
  const expected = btoa(String.fromCharCode(...new Uint8Array(sigBuf)));

  return svixSignature
    .split(' ')
    .map((part) => part.split(',')[1])
    .filter(Boolean)
    .some((candidate) => candidate === expected);
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const webhookSecret = process.env.RESEND_WEBHOOK_SECRET?.trim();
    if (webhookSecret) {
      const valid = await verifySvixSignature(req, rawBody, webhookSecret);
      if (!valid) {
        return NextResponse.json({ success: false, error: 'Invalid webhook signature' }, { status: 401 });
      }
    }

    const body = JSON.parse(rawBody);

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
