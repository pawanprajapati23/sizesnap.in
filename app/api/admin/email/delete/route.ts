import { NextRequest, NextResponse } from 'next/server';
import {
  moveEmailToTrash,
  deleteEmailPermanently,
  restoreEmailFromTrash,
} from '@/lib/firebase';
import { verifyAdminRequest } from '@/lib/admin-auth';

export async function POST(req: NextRequest) {
  const authResult = await verifyAdminRequest(req);
  if ('response' in authResult) return authResult.response;

  try {
    const body = await req.json();
    const { id, folder = 'inbox', permanent = false, restore = false } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'Email ID is required.' }, { status: 400 });
    }

    if (restore) {
      await restoreEmailFromTrash(id);
      return NextResponse.json({ success: true, message: 'Email restored to its original folder.' });
    }

    if (permanent || folder === 'trash') {
      await deleteEmailPermanently(id, folder);
      return NextResponse.json({ success: true, message: 'Email permanently deleted.' });
    }

    // Default: move to trash
    await moveEmailToTrash(id, folder as 'inbox' | 'sent');
    return NextResponse.json({ success: true, message: 'Email moved to trash.' });
  } catch (error: any) {
    console.error('Delete email error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to update email' },
      { status: 500 }
    );
  }
}
