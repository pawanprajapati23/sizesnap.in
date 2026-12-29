'use client';

import React, { useCallback, useEffect, useState, useMemo, useRef } from 'react';
import {
  Mail,
  Send,
  Inbox,
  Trash2,
  RefreshCw,
  Search,
  Reply,
  AlertCircle,
  CheckCircle2,
  X,
  RotateCcw,
  Pencil,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Clock,
  Paperclip,
  Loader2,
  Download,
  FileText,
  Image as ImageIcon,
  Archive,
} from 'lucide-react';
import { auth } from '@/lib/firebase-auth';

async function getAdminAuthHeaders(): Promise<Record<string, string>> {
  const token = await auth.currentUser?.getIdToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

const SENDER_EMAIL = 'pawan.prajapati@sizesnap.in';
const SENDER_NAME = 'Sizesnap';

interface ThreadSummary {
  id: string;
  subject: string | null;
  from: string | null;
  to: string[];
  read: boolean;
  received_at: string;
  folder: string;
  email_count: number;
  has_attachment?: boolean;
}

interface EmailAttachment {
  id: string;
  filename: string;
  size?: number;
  content_type?: string;
  download_url?: string;
}

interface ThreadEmailMessage {
  id: string;
  direction: 'inbound' | 'outbound';
  from: string;
  to: string[];
  subject: string | null;
  text: string | null;
  html: string | null;
  received_at: string;
  message_id: string | null;
  attachments?: EmailAttachment[];
}

function formatFileSize(bytes?: number): string {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileIcon(filename: string) {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  if (ext === 'pdf') return <FileText className="w-4 h-4 text-rose-400" />;
  if (['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg'].includes(ext))
    return <ImageIcon className="w-4 h-4 text-[#818CF8]" />;
  if (['zip', 'rar', 'tar', 'gz', '7z'].includes(ext))
    return <Archive className="w-4 h-4 text-amber-400" />;
  if (['doc', 'docx'].includes(ext)) return <FileText className="w-4 h-4 text-sky-400" />;
  return <Paperclip className="w-4 h-4 text-slate-400" />;
}

function getInitials(emailOrName: string): string {
  const name = emailOrName.split('<')[0].trim();
  const parts = name.split(' ');
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function getAvatarColor(str: string): string {
  const colors = [
    'bg-violet-500/80',
    'bg-sky-500/80',
    'bg-emerald-500/80',
    'bg-amber-500/80',
    'bg-rose-500/80',
    'bg-indigo-500/80',
    'bg-teal-500/80',
    'bg-slate-600',
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

function formatTime(dateStr: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0)
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  if (days === 1) return 'Yesterday';
  if (days < 7) return date.toLocaleDateString('en-IN', { weekday: 'short' });
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

function formatFullDate(dateStr: string): string {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

type Folder = 'inbox' | 'sent' | 'trash';

const FOLDERS: { id: Folder; label: string; icon: React.ReactNode }[] = [
  { id: 'inbox', label: 'Inbox', icon: <Inbox className="w-4 h-4" /> },
  { id: 'sent', label: 'Sent', icon: <Send className="w-4 h-4" /> },
  { id: 'trash', label: 'Trash', icon: <Trash2 className="w-4 h-4" /> },
];

export default function MailPage() {
  const [activeFolder, setActiveFolder] = useState<Folder>('inbox');
  const [threads, setThreads] = useState<ThreadSummary[]>([]);
  const [selectedThread, setSelectedThread] = useState<ThreadSummary | null>(null);
  const [threadMessages, setThreadMessages] = useState<ThreadEmailMessage[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  // Compose state
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');
  const [composeAttachments, setComposeAttachments] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [inReplyTo, setInReplyTo] = useState<string | undefined>(undefined);
  const [sending, setSending] = useState(false);
  const [composeMinimized, setComposeMinimized] = useState(false);

  const unreadCount = threads.filter((t) => !t.read).length;

  const handleDownloadAttachment = useCallback(
    async (emailId: string, attachmentId: string, filename: string) => {
      try {
        const authHeaders = await getAdminAuthHeaders();
        const res = await fetch(
          `/api/admin/email/attachment?emailId=${encodeURIComponent(emailId)}&attachmentId=${encodeURIComponent(attachmentId)}&download=1`,
          { headers: authHeaders }
        );
        if (!res.ok) throw new Error('Could not download attachment');
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = filename || 'attachment';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
      } catch (err: unknown) {
        setAlert({
          type: 'error',
          text: err instanceof Error ? err.message : 'Attachment download failed',
        });
      }
    },
    []
  );

  const loadThread = useCallback(async (thread: ThreadSummary) => {
    setSelectedThread(thread);
    setLoadingMessages(true);
    try {
      const authHeaders = await getAdminAuthHeaders();
      const res = await fetch(`/api/admin/email/threads?threadId=${thread.id}`, {
        headers: authHeaders,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setThreadMessages(json.messages || []);
      if (!thread.read) {
        fetch('/api/admin/email/threads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...authHeaders },
          body: JSON.stringify({ action: 'mark_read', threadId: thread.id }),
        }).catch(() => {});
        setThreads((prev) => prev.map((t) => (t.id === thread.id ? { ...t, read: true } : t)));
      }
    } catch (err: unknown) {
      console.error(err);
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  const loadThreads = useCallback(
    async (folder: Folder) => {
      setLoadingList(true);
      try {
        const authHeaders = await getAdminAuthHeaders();
        const res = await fetch(`/api/admin/email/threads?folder=${folder}`, {
          headers: authHeaders,
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Failed to load');
        const list: ThreadSummary[] = json.threads || [];
        setThreads(list);
        if (list.length > 0) await loadThread(list[0]);
        else {
          setSelectedThread(null);
          setThreadMessages([]);
        }
      } catch (err: unknown) {
        setAlert({
          type: 'error',
          text: err instanceof Error ? err.message : 'Error loading emails',
        });
      } finally {
        setLoadingList(false);
      }
    },
    [loadThread]
  );

  useEffect(() => {
    queueMicrotask(() => {
      void loadThreads(activeFolder);
    });
  }, [activeFolder, loadThreads]);

  const filteredThreads = useMemo(() => {
    if (!searchQuery.trim()) return threads;
    const q = searchQuery.toLowerCase();
    return threads.filter(
      (t) => t.subject?.toLowerCase().includes(q) || t.from?.toLowerCase().includes(q)
    );
  }, [threads, searchQuery]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    const merged = [...composeAttachments, ...selected];
    const totalBytes = merged.reduce((sum, f) => sum + f.size, 0);
    if (totalBytes > 4 * 1024 * 1024) {
      setAlert({ type: 'error', text: 'Total attachment size must be under 4 MB.' });
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setComposeAttachments(merged);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeComposeAttachment = (index: number) => {
    setComposeAttachments((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTo.trim() || !composeSubject.trim() || !composeBody.trim()) return;
    setSending(true);
    try {
      const formData = new FormData();
      formData.append('to', composeTo.trim());
      formData.append('subject', composeSubject.trim());
      formData.append('text', composeBody.trim());
      if (inReplyTo) formData.append('inReplyTo', inReplyTo);
      composeAttachments.forEach((file) => {
        formData.append('attachments', file);
      });

      const authHeaders = await getAdminAuthHeaders();
      const res = await fetch('/api/admin/email/send', {
        method: 'POST',
        headers: authHeaders,
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setAlert({ type: 'success', text: `Email sent to ${composeTo}!` });
      setComposeOpen(false);
      setComposeTo('');
      setComposeSubject('');
      setComposeBody('');
      setComposeAttachments([]);
      setInReplyTo(undefined);
      if (activeFolder === 'sent') {
        loadThreads('sent');
        setTimeout(() => loadThreads('sent'), 1000);
      }
    } catch (err: unknown) {
      setAlert({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to send',
      });
    } finally {
      setSending(false);
    }
  };

  const openReply = (thread: ThreadSummary, lastMsg?: ThreadEmailMessage) => {
    const sub = (thread.subject || '').startsWith('Re:')
      ? thread.subject || ''
      : `Re: ${thread.subject || ''}`;
    const replyTarget =
      activeFolder === 'sent'
        ? thread.to?.[0] || lastMsg?.to?.[0] || ''
        : lastMsg?.from || thread.from || '';
    setComposeTo(replyTarget);
    setComposeSubject(sub);
    setInReplyTo(lastMsg?.message_id || thread.id);
    setComposeBody(
      `\n\n--- Original Message ---\nFrom: ${lastMsg?.from || thread.from}\nTo: ${(
        lastMsg?.to || thread.to
      )?.join(', ')}\nDate: ${formatFullDate(lastMsg?.received_at || thread.received_at)}\n\n${
        lastMsg?.text || ''
      }`
    );
    setComposeOpen(true);
    setComposeMinimized(false);
  };

  const handleMoveToTrash = async (threadId: string) => {
    setActionLoadingId(threadId);
    try {
      const authHeaders = await getAdminAuthHeaders();
      const res = await fetch('/api/admin/email/threads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify({ action: 'move_folder', threadId, folder: 'trash' }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setThreads((prev) => prev.filter((t) => t.id !== threadId));
      if (selectedThread?.id === threadId) {
        setSelectedThread(null);
        setThreadMessages([]);
      }
      setAlert({ type: 'success', text: 'Moved to trash.' });
    } catch (err: unknown) {
      setAlert({ type: 'error', text: err instanceof Error ? err.message : 'Failed to move' });
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleRestore = async (threadId: string) => {
    setActionLoadingId(threadId);
    try {
      const authHeaders = await getAdminAuthHeaders();
      const res = await fetch('/api/admin/email/threads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify({ action: 'move_folder', threadId, folder: 'inbox' }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setThreads((prev) => prev.filter((t) => t.id !== threadId));
      if (selectedThread?.id === threadId) {
        setSelectedThread(null);
        setThreadMessages([]);
      }
      setAlert({ type: 'success', text: 'Restored to inbox.' });
    } catch (err: unknown) {
      setAlert({ type: 'error', text: err instanceof Error ? err.message : 'Failed to restore' });
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDeleteForever = async (threadId: string) => {
    setActionLoadingId(threadId);
    try {
      const authHeaders = await getAdminAuthHeaders();
      const res = await fetch('/api/admin/email/threads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify({ action: 'delete', threadId }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setThreads((prev) => prev.filter((t) => t.id !== threadId));
      if (selectedThread?.id === threadId) {
        setSelectedThread(null);
        setThreadMessages([]);
      }
      setAlert({ type: 'success', text: 'Deleted permanently.' });
    } catch (err: unknown) {
      setAlert({ type: 'error', text: err instanceof Error ? err.message : 'Failed to delete' });
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Alert Toast */}
      {alert && (
        <div
          className={`fixed top-18 right-5 z-[60] flex items-center gap-3 px-4 py-3 rounded-xl border text-xs font-medium bg-[#111622] ${
            alert.type === 'success'
              ? 'border-emerald-500/30 text-emerald-300'
              : 'border-rose-500/30 text-rose-300'
          }`}
        >
          {alert.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          )}
          <span>{alert.text}</span>
          <button
            type="button"
            onClick={() => setAlert(null)}
            className="ml-2 text-slate-500 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-white/[0.08]">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Email Webmail</h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            {SENDER_NAME} &lt;{SENDER_EMAIL}&gt;
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => loadThreads(activeFolder)}
            disabled={loadingList}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/[0.12] bg-[#111622] hover:bg-white/[0.06] text-xs font-semibold text-slate-200 transition-colors cursor-pointer disabled:opacity-50"
            title="Refresh"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loadingList ? 'animate-spin text-white' : 'text-slate-400'}`}
            />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setComposeTo('');
              setComposeSubject('');
              setComposeBody('');
              setInReplyTo(undefined);
              setComposeOpen(true);
              setComposeMinimized(false);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-slate-200 text-[#0B0F19] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Compose</span>
          </button>
        </div>
      </div>

      {/* Main 3-column layout */}
      <div
        className="flex flex-col md:flex-row flex-1 bg-[#111622] rounded-xl border border-white/[0.08] overflow-hidden"
        style={{ minHeight: '600px', height: 'calc(100vh - 200px)' }}
      >
        {/* Column 1: Folder Sidebar */}
        <div className="w-full md:w-44 shrink-0 border-b md:border-b-0 md:border-r border-white/[0.08] flex md:flex-col justify-between py-3 px-2.5 bg-[#070A11]">
          <div className="flex md:flex-col gap-1 flex-1">
            {FOLDERS.map((folder) => {
              const isActive = activeFolder === folder.id;
              return (
                <button
                  key={folder.id}
                  type="button"
                  onClick={() => setActiveFolder(folder.id)}
                  className={`flex-1 md:flex-none md:w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white/[0.1] text-white border border-white/[0.1]'
                      : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-100 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={isActive ? 'text-white' : 'text-slate-500'}>
                      {folder.icon}
                    </span>
                    <span>{folder.label}</span>
                  </div>
                  {folder.id === 'inbox' && unreadCount > 0 && (
                    <span className="text-[10px] font-mono font-bold bg-white text-[#0B0F19] rounded-md px-1.5 py-0.5 tabular-nums shrink-0">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="hidden md:block px-2.5 pt-4 mt-4 border-t border-white/[0.08]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-white/[0.08] border border-white/[0.1] flex items-center justify-center shrink-0">
                <span className="text-slate-200 text-[10px] font-bold">PP</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">Pawan P.</p>
                <p className="text-[10px] text-slate-500 truncate">Admin</p>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Thread List */}
        <div className="w-full md:w-72 shrink-0 border-b md:border-b-0 md:border-r border-white/[0.08] flex flex-col bg-[#0B0F19]/60 max-h-72 md:max-h-none">
          {/* Search */}
          <div className="p-3 border-b border-white/[0.08]">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search emails..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-8 py-2 text-xs rounded-lg bg-[#070A11] border border-white/[0.1] text-white placeholder:text-slate-500 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Thread Count */}
          <div className="px-4 py-2 flex items-center justify-between border-b border-white/[0.06] bg-[#070A11]/40">
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-[0.08em]">
              {activeFolder}
            </span>
            <span className="text-[11px] font-mono text-slate-400 tabular-nums">
              {filteredThreads.length}
            </span>
          </div>

          {/* Thread List */}
          <div className="flex-1 overflow-y-auto">
            {loadingList ? (
              <div className="flex flex-col items-center justify-center h-48 gap-2">
                <Loader2 className="w-5 h-5 animate-spin text-[#818CF8]" />
                <span className="text-xs text-slate-500">Loading...</span>
              </div>
            ) : filteredThreads.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 gap-2 px-4 text-center">
                <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                  <Inbox className="w-5 h-5 text-slate-600" />
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {activeFolder === 'inbox' ? 'Your inbox is empty' : `No emails in ${activeFolder}`}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/[0.05]">
                {filteredThreads.map((thread) => {
                  const isSelected = selectedThread?.id === thread.id;
                  const isUnread = !thread.read && thread.folder !== 'sent';
                  const senderDisplay =
                    activeFolder === 'sent'
                      ? thread.to?.[0] || 'Recipient'
                      : thread.from?.split('<')[0].trim() || thread.from || 'Unknown';
                  const avatarKey =
                    activeFolder === 'sent' ? thread.to?.[0] || 'R' : thread.from || 'U';

                  return (
                    <button
                      key={thread.id}
                      type="button"
                      onClick={() => loadThread(thread)}
                      className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-white/[0.08] shadow-[inset_2px_0_0_0_#818CF8]'
                          : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-md shrink-0 flex items-center justify-center text-white text-[11px] font-bold ${getAvatarColor(
                            avatarKey
                          )}`}
                        >
                          {getInitials(senderDisplay)}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1 mb-0.5">
                            <span
                              className={`text-xs truncate ${
                                isUnread ? 'font-bold text-white' : 'font-medium text-slate-300'
                              }`}
                            >
                              {senderDisplay}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500 shrink-0 tabular-nums">
                              {formatTime(thread.received_at)}
                            </span>
                          </div>

                          <p
                            className={`text-xs truncate mb-1 ${
                              isUnread ? 'font-semibold text-slate-100' : 'text-slate-400'
                            }`}
                          >
                            {thread.subject || '(No Subject)'}
                          </p>

                          <div className="flex items-center gap-1.5">
                            {isUnread && (
                              <span className="text-[10px] font-semibold text-[#818CF8]">
                                Unread
                              </span>
                            )}
                            {thread.has_attachment && (
                              <Paperclip className="w-3 h-3 text-slate-500 shrink-0" />
                            )}
                            {thread.email_count > 1 && (
                              <span className="text-[10px] text-slate-500 font-mono tabular-nums">
                                {thread.email_count} msgs
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Column 3: Email Viewer */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#111622]">
          {selectedThread ? (
            <>
              {/* Email Header */}
              <div className="px-6 py-4 border-b border-white/[0.08] bg-[#070A11]/30 shrink-0">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2.5 flex-1 min-w-0 flex-wrap">
                    <h2 className="text-base font-bold text-white leading-snug">
                      {selectedThread.subject || '(No Subject)'}
                    </h2>
                    {selectedThread.has_attachment && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 shrink-0">
                        <Paperclip className="w-3 h-3" />
                        <span>Attachment</span>
                      </span>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        openReply(selectedThread, threadMessages[threadMessages.length - 1])
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] text-xs font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
                    >
                      <Reply className="w-3.5 h-3.5" />
                      <span>Reply</span>
                    </button>

                    {activeFolder === 'trash' ? (
                      <>
                        <button
                          type="button"
                          disabled={actionLoadingId === selectedThread.id}
                          onClick={() => handleRestore(selectedThread.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.12] hover:bg-emerald-500/10 text-xs font-medium text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Restore</span>
                        </button>
                        <button
                          type="button"
                          disabled={actionLoadingId === selectedThread.id}
                          onClick={() => handleDeleteForever(selectedThread.id)}
                          className="p-1.5 rounded-lg hover:bg-rose-500/15 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer disabled:opacity-50"
                          title="Delete forever"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        disabled={actionLoadingId === selectedThread.id}
                        onClick={() => handleMoveToTrash(selectedThread.id)}
                        className="p-1.5 rounded-lg hover:bg-rose-500/15 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer disabled:opacity-50"
                        title="Move to trash"
                      >
                        {actionLoadingId === selectedThread.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {/* Sender / Recipient meta */}
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-9 h-9 rounded-md flex items-center justify-center text-white text-xs font-bold shrink-0 ${getAvatarColor(
                      activeFolder === 'sent'
                        ? selectedThread.to?.[0] || 'R'
                        : selectedThread.from || 'U'
                    )}`}
                  >
                    {getInitials(
                      activeFolder === 'sent'
                        ? selectedThread.to?.[0] || 'Recipient'
                        : selectedThread.from || 'Unknown'
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-white">
                        {activeFolder === 'sent'
                          ? `To: ${selectedThread.to?.join(', ')}`
                          : selectedThread.from?.split('<')[0].trim() || selectedThread.from}
                      </span>
                      {activeFolder !== 'sent' && (
                        <span className="text-xs text-slate-400 font-mono">
                          {selectedThread.from?.match(/<(.+)>/)?.[1] || ''}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                      <span>
                        {activeFolder === 'sent'
                          ? `From: ${selectedThread.from || `${SENDER_NAME} <${SENDER_EMAIL}>`}`
                          : `To: ${selectedThread.to?.join(', ')}`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <Clock className="w-3 h-3" />
                      <span className="font-mono tabular-nums">
                        {formatFullDate(selectedThread.received_at)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                {loadingMessages ? (
                  <div className="flex items-center justify-center h-32 gap-2">
                    <Loader2 className="w-5 h-5 animate-spin text-[#818CF8]" />
                    <span className="text-sm text-slate-400">Loading...</span>
                  </div>
                ) : threadMessages.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-8">
                    No message content found.
                  </p>
                ) : (
                  threadMessages.map((msg, idx) => (
                    <div
                      key={msg.id || idx}
                      className={`rounded-xl border p-5 ${
                        msg.direction === 'outbound'
                          ? 'bg-indigo-500/[0.06] border-indigo-500/20'
                          : 'bg-[#0B0F19] border-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-white/[0.06]">
                        <div
                          className={`w-7 h-7 rounded-md flex items-center justify-center text-white text-[10px] font-bold shrink-0 ${
                            msg.direction === 'outbound'
                              ? 'bg-indigo-500/90'
                              : getAvatarColor(msg.from)
                          }`}
                        >
                          {msg.direction === 'outbound'
                            ? getInitials(SENDER_NAME)
                            : getInitials(msg.from)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-semibold text-white">
                            {msg.direction === 'outbound'
                              ? SENDER_NAME
                              : msg.from.split('<')[0].trim()}
                          </span>
                          <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono tabular-nums">
                            <Clock className="w-3 h-3" />
                            <span>{formatFullDate(msg.received_at)}</span>
                          </div>
                        </div>
                        {msg.direction === 'outbound' && (
                          <span className="text-[11px] text-[#818CF8] font-semibold">Sent</span>
                        )}
                      </div>

                      {msg.html ? (
                        <iframe
                          srcDoc={`<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="color-scheme" content="light only"><style>*{color-scheme:light only!important;}body{margin:0;padding:14px;font-family:system-ui,-apple-system,sans-serif;background:#fff!important;color:#1e293b!important;line-height:1.5;}img{max-width:100%;height:auto;}a{color:#4f46e5;}@media(prefers-color-scheme:dark){body{background:#fff!important;color:#1e293b!important;}}</style></head><body>${msg.html}</body></html>`}
                          className="w-full border border-white/[0.1] rounded-lg overflow-hidden bg-white"
                          style={{ minHeight: '200px', height: 'auto', colorScheme: 'light' }}
                          onLoad={(e) => {
                            const iframe = e.currentTarget;
                            if (iframe.contentDocument?.body) {
                              iframe.style.height =
                                iframe.contentDocument.body.scrollHeight + 32 + 'px';
                            }
                          }}
                          sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                          title="Email content"
                        />
                      ) : (
                        <p className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
                          {msg.text || '(No content)'}
                        </p>
                      )}

                      {/* Attachments Section */}
                      {msg.attachments && msg.attachments.length > 0 && (
                        <div className="mt-4 pt-3.5 border-t border-white/[0.06]">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-2.5">
                            <Paperclip className="w-3.5 h-3.5 text-slate-500" />
                            <span>
                              {msg.attachments.length}{' '}
                              {msg.attachments.length === 1 ? 'Attachment' : 'Attachments'}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {msg.attachments.map((att) => (
                              <div
                                key={att.id}
                                className="group flex items-center justify-between p-2.5 rounded-lg border border-white/[0.1] bg-[#111622] hover:border-white/25 transition-colors"
                              >
                                <button
                                  type="button"
                                  onClick={() => handleDownloadAttachment(msg.id, att.id, att.filename)}
                                  className="flex items-center gap-2.5 min-w-0 flex-1 mr-2 text-left cursor-pointer"
                                  title={`Download ${att.filename}`}
                                >
                                  <div className="w-8 h-8 rounded-md bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0">
                                    {getFileIcon(att.filename)}
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-white truncate group-hover:text-[#818CF8] transition-colors">
                                      {att.filename}
                                    </p>
                                    {att.size ? (
                                      <p className="text-[11px] font-mono text-slate-500 mt-0.5 tabular-nums">
                                        {formatFileSize(att.size)}
                                      </p>
                                    ) : null}
                                  </div>
                                </button>

                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => handleDownloadAttachment(msg.id, att.id, att.filename)}
                                    className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                                    title="Download file"
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Quick Reply Bar */}
              <div className="shrink-0 px-6 py-4 border-t border-white/[0.08] bg-[#070A11]/40">
                <button
                  type="button"
                  onClick={() =>
                    openReply(selectedThread, threadMessages[threadMessages.length - 1])
                  }
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-white/[0.1] bg-[#0B0F19] hover:border-white/25 transition-colors cursor-pointer text-left group"
                >
                  <div className="w-7 h-7 rounded-md bg-white/[0.1] flex items-center justify-center shrink-0">
                    <span className="text-white text-[10px] font-bold">
                      {getInitials(SENDER_NAME)}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-slate-200 flex-1 truncate transition-colors">
                    {activeFolder === 'sent'
                      ? `Click to send another email to ${selectedThread.to?.[0] || 'recipient'}...`
                      : `Click to reply to ${selectedThread.from?.split('<')[0].trim() || 'this email'}...`}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-12">
              <div className="w-14 h-14 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                <Mail className="w-7 h-7 text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">No email selected</p>
                <p className="text-xs text-slate-500 mt-1">
                  Select an email from the list to read it
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setComposeTo('');
                  setComposeSubject('');
                  setComposeBody('');
                  setInReplyTo(undefined);
                  setComposeOpen(true);
                  setComposeMinimized(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-slate-200 text-[#0B0F19] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Compose new email</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Compose Floating Window */}
      {composeOpen && (
        <div
          className="fixed bottom-6 right-6 z-50 w-[540px] max-w-[calc(100vw-24px)] rounded-xl border border-white/[0.15] overflow-hidden flex flex-col bg-[#111622] shadow-2xl"
          style={{ maxHeight: composeMinimized ? '48px' : '560px' }}
        >
          {/* Compose Header */}
          <div
            className="flex items-center justify-between px-4 py-3 bg-[#070A11] border-b border-white/[0.08] cursor-pointer"
            onClick={() => setComposeMinimized(!composeMinimized)}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Pencil className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-xs font-semibold text-white">
                {inReplyTo ? 'Reply' : 'New Message'}
              </span>
              {composeMinimized && composeSubject && (
                <span className="text-xs text-slate-400 truncate max-w-48 ml-1">
                  — {composeSubject}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setComposeMinimized(!composeMinimized);
                }}
                className="p-1 rounded hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label={composeMinimized ? 'Expand compose window' : 'Minimize compose window'}
              >
                {composeMinimized ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setComposeOpen(false);
                }}
                className="p-1 rounded hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close compose window"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!composeMinimized && (
            <form onSubmit={handleSend} className="flex-1 flex flex-col overflow-hidden">
              {/* From (readonly) */}
              <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center gap-3">
                <span className="text-xs text-slate-500 w-10 shrink-0">From</span>
                <span className="text-xs font-mono text-slate-300 font-medium truncate">
                  {SENDER_NAME} &lt;{SENDER_EMAIL}&gt;
                </span>
              </div>

              {/* To */}
              <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center gap-3">
                <label className="text-xs text-slate-500 w-10 shrink-0">To</label>
                <input
                  type="email"
                  required
                  placeholder="recipient@example.com"
                  value={composeTo}
                  onChange={(e) => setComposeTo(e.target.value)}
                  className="flex-1 text-xs text-white bg-transparent border-0 outline-none placeholder:text-slate-600 font-medium"
                />
              </div>

              {/* Subject */}
              <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center gap-3">
                <label className="text-xs text-slate-500 w-10 shrink-0">Sub</label>
                <input
                  type="text"
                  required
                  placeholder="Subject..."
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                  className="flex-1 text-xs text-white bg-transparent border-0 outline-none placeholder:text-slate-600 font-medium"
                />
              </div>

              {/* Body */}
              <textarea
                required
                value={composeBody}
                onChange={(e) => setComposeBody(e.target.value)}
                placeholder="Write your message here..."
                className="flex-1 px-4 py-3 text-sm text-slate-100 bg-[#0B0F19] border-0 outline-none resize-none placeholder:text-slate-600 leading-relaxed"
                style={{ minHeight: '160px' }}
              />

              {/* Attached files preview chips */}
              {composeAttachments.length > 0 && (
                <div className="px-4 py-2.5 border-t border-white/[0.08] bg-[#070A11]/60 flex flex-wrap gap-2 max-h-28 overflow-y-auto">
                  {composeAttachments.map((file, idx) => (
                    <div
                      key={`${file.name}-${idx}`}
                      className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-white/[0.12] bg-[#111622] text-xs text-slate-200 max-w-[230px]"
                    >
                      {getFileIcon(file.name)}
                      <span className="truncate font-medium">{file.name}</span>
                      <span className="text-[10px] font-mono text-slate-500 shrink-0 tabular-nums">
                        ({formatFileSize(file.size)})
                      </span>
                      <button
                        type="button"
                        onClick={() => removeComposeAttachment(idx)}
                        className="text-slate-500 hover:text-rose-400 cursor-pointer shrink-0"
                        title="Remove attachment"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.txt,.csv,.zip"
                onChange={handleFileSelect}
                className="hidden"
              />

              {/* Footer */}
              <div className="px-4 py-3 border-t border-white/[0.08] bg-[#070A11] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.12] hover:bg-white/[0.06] text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                    title="Attach PDF, image, or document (max 4 MB)"
                  >
                    <Paperclip className="w-3.5 h-3.5" />
                    <span>Attach File</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setComposeOpen(false);
                      setComposeAttachments([]);
                    }}
                    className="text-xs text-slate-500 hover:text-slate-200 cursor-pointer px-2 transition-colors"
                  >
                    Discard
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-white hover:bg-slate-200 disabled:opacity-50 text-[#0B0F19] text-xs font-semibold transition-colors cursor-pointer"
                >
                  {sending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
