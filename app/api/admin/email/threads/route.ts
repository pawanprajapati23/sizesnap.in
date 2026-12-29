import { NextRequest, NextResponse } from 'next/server';
import { getResendClient, isResendConfigured, RESEND_FROM_EMAIL } from '@/lib/resend';
import { verifyAdminRequest, escapeHtml } from '@/lib/admin-auth';

let cachedInboxId: string | null = null;

async function getTargetInboxId(): Promise<string> {
  if (cachedInboxId) return cachedInboxId;

  const resend = getResendClient();
  const inboxesRes = await resend.inboxes.list();
  const list = inboxesRes.data?.data || [];

  const matched = list.find(
    (i) => i.email_address?.toLowerCase() === RESEND_FROM_EMAIL.toLowerCase()
  );

  const inbox = matched || list[0];
  if (!inbox) {
    throw new Error('No Resend inbox found for this account.');
  }

  cachedInboxId = inbox.id;
  return cachedInboxId;
}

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
    const folder = (searchParams.get('folder') || 'inbox') as 'inbox' | 'sent' | 'trash';
    const threadId = searchParams.get('threadId');

    const resend = getResendClient();
    const inboxId = await getTargetInboxId();

    // If specific thread ID requested, return thread emails/messages
    if (threadId) {
      try {
        const threadRes = await resend.inboxes.threads.get({ inboxId, threadId });
        if (threadRes.data) {
          const emailsRes = await resend.inboxes.threads.emails.list({ inboxId, threadId });
          return NextResponse.json({
            success: true,
            thread: threadRes.data,
            messages: emailsRes.data?.data || [],
          });
        }
      } catch (err) {
        // Fallback to checking sent transactional email
      }

      // Check resend.emails for sent emails
      try {
        const emailRes = await resend.emails.get(threadId);
        if (emailRes.data) {
          const email = emailRes.data;
          const toList = Array.isArray(email.to) ? email.to : [email.to];
          let sentAttachments: any[] = [];
          try {
            const attRes = await resend.get<any>(`/emails/${email.id}/attachments`);
            if (Array.isArray(attRes.data?.data)) {
              sentAttachments = attRes.data.data;
            }
          } catch {
            // Optional sent attachment listing
          }
          return NextResponse.json({
            success: true,
            thread: {
              id: email.id,
              subject: email.subject || '(No Subject)',
              from: email.from,
              to: toList,
              read: true,
              received_at: email.created_at,
              folder: 'sent',
              email_count: 1,
              has_attachment: sentAttachments.length > 0,
            },
            messages: [
              {
                id: email.id,
                direction: 'outbound',
                from: email.from,
                to: toList,
                subject: email.subject || '(No Subject)',
                text: email.text || '',
                html: email.html || (email.text ? `<p style="white-space: pre-wrap;">${escapeHtml(email.text)}</p>` : ''),
                received_at: email.created_at,
                message_id: email.message_id,
                attachments: sentAttachments,
              },
            ],
          });
        }
      } catch (err: any) {
        console.error('Email get error:', err);
      }

      return NextResponse.json(
        { success: false, error: 'Email or thread not found' },
        { status: 404 }
      );
    }

    // Special handling for "sent" folder to combine inbox sent threads & transactional sent emails
    if (folder === 'sent') {
      let inboxSentThreads: any[] = [];
      try {
        const threadsRes = await resend.inboxes.threads.list({
          inboxId,
          folders: ['sent' as any],
        });
        inboxSentThreads = threadsRes.data?.data || [];
      } catch (err) {
        console.warn('Could not list inbox sent threads:', err);
      }

      let sentEmails: any[] = [];
      try {
        const emailsRes = await resend.emails.list();
        const rawEmails = emailsRes.data?.data || [];
        sentEmails = rawEmails.map((email: any) => ({
          id: email.id,
          subject: email.subject || '(No Subject)',
          from: email.from,
          to: Array.isArray(email.to) ? email.to : [email.to],
          read: true,
          received_at: email.created_at,
          folder: 'sent',
          email_count: 1,
        }));
      } catch (err) {
        console.warn('Could not list sent emails:', err);
      }

      const existingIds = new Set(inboxSentThreads.map((t: any) => t.id));
      const combined = [
        ...inboxSentThreads,
        ...sentEmails.filter((e: any) => !existingIds.has(e.id)),
      ];

      combined.sort(
        (a, b) => new Date(b.received_at).getTime() - new Date(a.received_at).getTime()
      );

      return NextResponse.json({
        success: true,
        inboxEmail: RESEND_FROM_EMAIL,
        inboxId,
        threads: combined,
      });
    }

    // List threads in inbox or trash folder
    const validFolder = folder === 'trash' ? 'trash' : 'inbox';
    const threadsRes = await resend.inboxes.threads.list({
      inboxId,
      folders: [validFolder as any],
    });

    const threads = threadsRes.data?.data || [];

    return NextResponse.json({
      success: true,
      inboxEmail: RESEND_FROM_EMAIL,
      inboxId,
      threads,
    });
  } catch (error: any) {
    console.error('Fetch threads error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch email threads' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const authResult = await verifyAdminRequest(req);
  if ('response' in authResult) return authResult.response;

  try {
    if (!isResendConfigured()) {
      return NextResponse.json(
        { success: false, error: 'RESEND_API_KEY is not configured in .env' },
        { status: 400 }
      );
    }

    const body = await req.json();
    const { action, threadId, folder } = body;

    if (!threadId) {
      return NextResponse.json({ success: false, error: 'threadId is required' }, { status: 400 });
    }

    const resend = getResendClient();
    const inboxId = await getTargetInboxId();

    if (action === 'mark_read') {
      try {
        await resend.inboxes.threads.update({
          inboxId,
          threadId,
          read: true,
        });
      } catch (err) {
        // Ignored for non-thread emails
      }
      return NextResponse.json({ success: true, message: 'Marked as read' });
    }

    if (action === 'move_folder') {
      const targetFolder = folder === 'trash' ? 'trash' : 'inbox';
      try {
        await resend.inboxes.threads.update({
          inboxId,
          threadId,
          folder: targetFolder,
        });
      } catch (err) {
        // Ignored for non-thread emails
      }
      return NextResponse.json({ success: true, message: `Moved to ${targetFolder}` });
    }

    if (action === 'delete') {
      try {
        await resend.inboxes.threads.remove({
          inboxId,
          threadId,
        });
      } catch (err) {
        // Ignored for non-thread emails
      }
      return NextResponse.json({ success: true, message: 'Thread deleted permanently' });
    }

    return NextResponse.json({ success: false, error: 'Unknown action' }, { status: 400 });
  } catch (error: any) {
    console.error('Thread action error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Thread action failed' },
      { status: 500 }
    );
  }
}
