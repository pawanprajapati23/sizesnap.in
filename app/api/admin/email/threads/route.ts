import { NextRequest, NextResponse } from 'next/server';
import { getResendClient, isResendConfigured, RESEND_FROM_EMAIL } from '@/lib/resend';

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
      const threadRes = await resend.inboxes.threads.get({ inboxId, threadId });
      const emailsRes = await resend.inboxes.threads.emails.list({ inboxId, threadId });

      return NextResponse.json({
        success: true,
        thread: threadRes.data,
        messages: emailsRes.data?.data || [],
      });
    }

    // List threads in folder
    const validFolder = folder === 'trash' ? 'trash' : folder === 'sent' ? 'sent' : 'inbox';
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
      await resend.inboxes.threads.update({
        inboxId,
        threadId,
        read: true,
      });
      return NextResponse.json({ success: true, message: 'Marked as read' });
    }

    if (action === 'move_folder') {
      const targetFolder = folder === 'trash' ? 'trash' : 'inbox';
      await resend.inboxes.threads.update({
        inboxId,
        threadId,
        folder: targetFolder,
      });
      return NextResponse.json({ success: true, message: `Moved to ${targetFolder}` });
    }

    if (action === 'delete') {
      await resend.inboxes.threads.remove({
        inboxId,
        threadId,
      });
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
