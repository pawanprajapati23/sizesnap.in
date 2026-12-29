import { NextRequest, NextResponse } from 'next/server';
import { getResendClient, isResendConfigured, RESEND_FROM_EMAIL } from '@/lib/resend';
import { saveEmailMessage } from '@/lib/firebase';
import { verifyAdminRequest } from '@/lib/admin-auth';

export async function POST(req: NextRequest) {
  const authResult = await verifyAdminRequest(req);
  if ('response' in authResult) return authResult.response;

  if (!isResendConfigured()) {
    return NextResponse.json(
      {
        success: false,
        error: 'RESEND_API_KEY is not configured in .env',
      },
      { status: 400 }
    );
  }

  try {
    const resend = getResendClient();
    let syncedCount = 0;

    // Strategy 1: Check Resend Inboxes & Threads
    try {
      const inboxesRes = await resend.inboxes.list();
      const inboxes = inboxesRes.data?.data || [];

      for (const inbox of inboxes) {
        try {
          const threadsRes = await resend.inboxes.threads.list({ inboxId: inbox.id });
          const threads = threadsRes.data?.data || [];

          for (const thread of threads) {
            try {
              const emailsRes = await resend.inboxes.threads.emails.list({
                inboxId: inbox.id,
                threadId: thread.id,
              });
              const messages = emailsRes.data?.data || [];

              for (const msg of messages) {
                const folder = msg.direction === 'outbound' ? 'sent' : 'inbox';
                await saveEmailMessage(
                  {
                    direction: msg.direction,
                    from: msg.from,
                    to: msg.to,
                    subject: msg.subject || thread.subject || '(No Subject)',
                    text: msg.text || '',
                    html: msg.html || '',
                    timestamp: msg.received_at ? new Date(msg.received_at).getTime() : Date.now(),
                    threadId: thread.id,
                    messageId: msg.id,
                    folder,
                    read: thread.read ?? true,
                  },
                  msg.id
                );
                syncedCount++;
              }
            } catch (threadEmailErr) {
              console.warn(`Could not sync messages for thread ${thread.id}:`, threadEmailErr);
            }
          }
        } catch (threadErr) {
          console.warn(`Could not list threads for inbox ${inbox.id}:`, threadErr);
        }
      }
    } catch (inboxErr) {
      console.warn('Inboxes API sync attempt:', inboxErr);
    }

    // Strategy 2: Check Resend Receiving API (Inbound emails list)
    try {
      const receivingRes = await resend.emails.receiving.list();
      const receivedItems = (receivingRes.data as any)?.data || [];

      for (const item of receivedItems) {
        try {
          const detailRes = await resend.emails.receiving.get(item.id);
          const full = detailRes.data;
          if (full) {
            await saveEmailMessage(
              {
                direction: 'inbound',
                from: full.from || item.from || 'Unknown',
                to: Array.isArray(full.to) ? full.to : [full.to || RESEND_FROM_EMAIL],
                subject: full.subject || item.subject || '(No Subject)',
                text: full.text || '',
                html: full.html || '',
                timestamp: full.created_at ? new Date(full.created_at).getTime() : Date.now(),
                messageId: full.message_id || item.id,
                folder: 'inbox',
                read: false,
              },
              item.id
            );
            syncedCount++;
          }
        } catch (detailErr) {
          console.warn(`Could not fetch details for received email ${item.id}:`, detailErr);
        }
      }
    } catch (recErr) {
      console.warn('Receiving API sync attempt:', recErr);
    }

    return NextResponse.json({
      success: true,
      syncedCount,
      message: `Sync completed. ${syncedCount} email(s) processed.`,
    });
  } catch (error: any) {
    console.error('Email sync route failed:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Sync failed' },
      { status: 500 }
    );
  }
}
