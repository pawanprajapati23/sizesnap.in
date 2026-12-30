import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import sanitizeHtml from 'sanitize-html';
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
  let keyBytes: Uint8Array;
  try {
    keyBytes = Uint8Array.from(atob(keyBase64), (c) => c.charCodeAt(0));
  } catch {
    return false;
  }

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const signedPayload = `${svixId}.${svixTimestamp}.${rawBody}`;
  const sigBuf = await crypto.subtle.sign('HMAC', cryptoKey, new TextEncoder().encode(signedPayload));
  const expectedBuf = Buffer.from(btoa(String.fromCharCode(...new Uint8Array(sigBuf))), 'utf8');

  return svixSignature
    .split(' ')
    .map((part) => part.split(',')[1])
    .filter((v): v is string => Boolean(v))
    .some((candidate) => {
      const candBuf = Buffer.from(candidate, 'utf8');
      return candBuf.length === expectedBuf.length && crypto.timingSafeEqual(candBuf, expectedBuf);
    });
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const webhookSecret = process.env.RESEND_WEBHOOK_SECRET?.trim();
    if (!webhookSecret) {
      return NextResponse.json(
        { success: false, error: 'Webhook verification secret is not configured.' },
        { status: 503 }
      );
    }

    const valid = await verifySvixSignature(req, rawBody, webhookSecret);
    if (!valid) {
      return NextResponse.json({ success: false, error: 'Invalid webhook signature' }, { status: 401 });
    }

    let body: Record<string, any>;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid JSON payload' }, { status: 400 });
    }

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

      const sanitizedInboundHtml = fullEmailContent.html
        ? sanitizeHtml(fullEmailContent.html, {
            allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
            allowedAttributes: {
              ...sanitizeHtml.defaults.allowedAttributes,
              img: ['src', 'alt', 'width', 'height'],
              a: ['href', 'name', 'target', 'rel'],
            },
            allowedSchemes: ['http', 'https', 'mailto'],
            allowProtocolRelative: false,
          })
        : '';

      // Persist in Firebase Realtime Database
      await saveEmailMessage(
        {
          direction: 'inbound',
          from: String(fullEmailContent.from).slice(0, 320),
          to: fullEmailContent.to,
          subject: String(fullEmailContent.subject).slice(0, 500),
          text: String(fullEmailContent.text || ''),
          html: sanitizedInboundHtml,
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
