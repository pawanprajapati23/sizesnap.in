'use client';

import React, { useEffect, useState, useMemo } from 'react';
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
  Calendar,
  User,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

const SENDER_EMAIL = 'pawan.prajapati@sizesnap.in';
const SENDER_NAME = 'Pawan Prajapati';

interface ThreadSummary {
  id: string;
  subject: string | null;
  from: string | null;
  to: string[];
  read: boolean;
  received_at: string;
  folder: string;
  email_count: number;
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
}

export default function MailPage() {
  const [activeFolder, setActiveFolder] = useState<'inbox' | 'sent' | 'trash'>('inbox');
  const [threads, setThreads] = useState<ThreadSummary[]>([]);
  const [selectedThread, setSelectedThread] = useState<ThreadSummary | null>(null);
  const [threadMessages, setThreadMessages] = useState<ThreadEmailMessage[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [alert, setAlert] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  // Compose Modal State
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');
  const [inReplyTo, setInReplyTo] = useState<string | undefined>(undefined);
  const [sending, setSending] = useState(false);

  // Action states
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  const loadThreads = async (folder: 'inbox' | 'sent' | 'trash') => {
    try {
      setLoadingList(true);
      const res = await fetch(`/api/admin/email/threads?folder=${folder}`);
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || 'Failed to load email threads');
      }

      const list: ThreadSummary[] = json.threads || [];
      setThreads(list);

      // Select first thread if available and nothing selected
      if (list.length > 0) {
        handleSelectThread(list[0]);
      } else {
        setSelectedThread(null);
        setThreadMessages([]);
      }
    } catch (err: any) {
      setAlert({ type: 'error', text: err.message || 'Error loading emails' });
    } finally {
      setLoadingList(false);
    }
  };

  const handleSelectThread = async (thread: ThreadSummary) => {
    setSelectedThread(thread);
    setLoadingMessages(true);

    try {
      const res = await fetch(`/api/admin/email/threads?threadId=${thread.id}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to fetch thread content');

      setThreadMessages(json.messages || []);

      // If thread is unread, mark it as read
      if (!thread.read && activeFolder === 'inbox') {
        fetch('/api/admin/email/threads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'mark_read', threadId: thread.id }),
        }).catch(console.error);

        setThreads((prev) =>
          prev.map((t) => (t.id === thread.id ? { ...t, read: true } : t))
        );
      }
    } catch (err: any) {
      console.error('Error fetching thread messages:', err);
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    loadThreads(activeFolder);
  }, [activeFolder]);

  // Filter threads by search query
  const filteredThreads = useMemo(() => {
    if (!searchQuery.trim()) return threads;
    const q = searchQuery.toLowerCase();
    return threads.filter(
      (t) =>
        t.subject?.toLowerCase().includes(q) ||
        t.from?.toLowerCase().includes(q) ||
        t.to?.some((addr) => addr.toLowerCase().includes(q))
    );
  }, [threads, searchQuery]);

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTo.trim()) {
      setAlert({ type: 'error', text: 'Please enter a recipient email address.' });
      return;
    }
    if (!composeSubject.trim()) {
      setAlert({ type: 'error', text: 'Please enter a subject.' });
      return;
    }
    if (!composeBody.trim()) {
      setAlert({ type: 'error', text: 'Please enter a message body.' });
      return;
    }

    setSending(true);
    setAlert(null);

    try {
      const res = await fetch('/api/admin/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: composeTo.trim(),
          subject: composeSubject.trim(),
          text: composeBody.trim(),
          inReplyTo: inReplyTo,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Failed to send email');
      }

      setAlert({ type: 'success', text: `Email successfully sent to ${composeTo}!` });
      setComposeOpen(false);
      setComposeTo('');
      setComposeSubject('');
      setComposeBody('');
      setInReplyTo(undefined);

      // Refresh sent list
      if (activeFolder === 'sent') {
        loadThreads('sent');
      }
    } catch (err: any) {
      setAlert({ type: 'error', text: err.message || 'Error sending email' });
    } finally {
      setSending(false);
    }
  };

  const handleOpenReply = (thread: ThreadSummary, lastMessage?: ThreadEmailMessage) => {
    const replySubject = (thread.subject || '').startsWith('Re:')
      ? thread.subject || ''
      : `Re: ${thread.subject || ''}`;

    const replyRecipient = lastMessage?.from || thread.from || '';
    setComposeTo(replyRecipient);
    setComposeSubject(replySubject);
    setInReplyTo(lastMessage?.message_id || thread.id);
    setComposeBody(
      `\n\n--- On ${new Date(lastMessage?.received_at || thread.received_at).toLocaleString()}, ${replyRecipient} wrote: ---\n> ${
        lastMessage?.text || ''
      }`
    );
    setComposeOpen(true);
  };

  const handleMoveFolder = async (threadId: string, targetFolder: 'trash' | 'inbox') => {
    setActionLoadingId(threadId);
    try {
      const res = await fetch('/api/admin/email/threads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'move_folder',
          threadId,
          folder: targetFolder,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Action failed');

      setThreads((prev) => prev.filter((t) => t.id !== threadId));
      if (selectedThread?.id === threadId) {
        setSelectedThread(null);
        setThreadMessages([]);
      }
      setAlert({
        type: 'success',
        text: targetFolder === 'trash' ? 'Conversation moved to trash.' : 'Conversation restored to inbox.',
      });
    } catch (err: any) {
      setAlert({ type: 'error', text: err.message || 'Action failed' });
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDeletePermanent = async (threadId: string) => {
    setActionLoadingId(threadId);
    try {
      const res = await fetch('/api/admin/email/threads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'delete',
          threadId,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Delete failed');

      setThreads((prev) => prev.filter((t) => t.id !== threadId));
      if (selectedThread?.id === threadId) {
        setSelectedThread(null);
        setThreadMessages([]);
      }
      setAlert({ type: 'success', text: 'Email conversation permanently deleted.' });
    } catch (err: any) {
      setAlert({ type: 'error', text: err.message || 'Delete failed' });
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Webmail & Email Management
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              Live Resend Connected
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5 flex-wrap">
            <span>Primary sender & inbox:</span>
            <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-slate-800 font-semibold">
              {SENDER_EMAIL}
            </code>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => loadThreads(activeFolder)}
            disabled={loadingList}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            title="Refresh emails from Resend"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingList ? 'animate-spin text-indigo-600' : ''}`} />
            <span>{loadingList ? 'Refreshing...' : 'Refresh'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setComposeTo('');
              setComposeSubject('');
              setComposeBody('');
              setInReplyTo(undefined);
              setComposeOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs hover:shadow-sm transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Compose Email</span>
          </button>
        </div>
      </div>

      {/* Alert Notification */}
      {alert && (
        <div
          className={`flex items-center justify-between p-3.5 rounded-xl border text-xs ${
            alert.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : alert.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-blue-50 border-blue-200 text-blue-800'
          }`}
        >
          <div className="flex items-center gap-2">
            {alert.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
            {alert.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />}
            {alert.type === 'info' && <AlertCircle className="w-4 h-4 text-blue-600 shrink-0" />}
            <span className="font-medium leading-relaxed">{alert.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setAlert(null)}
            className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Mail Container */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden flex flex-col min-h-[620px]">
        {/* Mail Toolbar (Folder Tabs + Search) */}
        <div className="p-3 border-b border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Folders */}
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 gap-1 self-start">
            <button
              type="button"
              onClick={() => setActiveFolder('inbox')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                activeFolder === 'inbox'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Inbox className="w-3.5 h-3.5" />
              <span>Inbox</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFolder('sent')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                activeFolder === 'sent'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Sent</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFolder('trash')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                activeFolder === 'trash'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Trash</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search in ${activeFolder}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Master-Detail Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {/* Left: Email Threads List (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col h-full overflow-y-auto max-h-[680px]">
            {loadingList ? (
              <div className="p-12 text-center text-xs text-slate-400 flex flex-col items-center justify-center gap-2">
                <RefreshCw className="w-5 h-5 animate-spin text-slate-400" />
                <span>Loading {activeFolder} emails...</span>
              </div>
            ) : filteredThreads.length === 0 ? (
              <div className="p-16 text-center text-xs text-slate-400 flex flex-col items-center justify-center gap-2">
                <Inbox className="w-8 h-8 text-slate-300 stroke-[1.5]" />
                <span>No conversations in {activeFolder}.</span>
                {activeFolder === 'inbox' && (
                  <p className="text-[11px] text-slate-400 max-w-xs text-center mt-1">
                    Emails sent to <strong className="text-slate-600">{SENDER_EMAIL}</strong> will appear here automatically.
                  </p>
                )}
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredThreads.map((thread) => {
                  const isSelected = selectedThread?.id === thread.id;
                  const isUnread = !thread.read;
                  return (
                    <div
                      key={thread.id}
                      onClick={() => handleSelectThread(thread)}
                      className={`p-4 cursor-pointer transition-colors text-left relative ${
                        isSelected
                          ? 'bg-indigo-50/70 border-l-3 border-indigo-600'
                          : 'hover:bg-slate-50/80'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2 min-w-0">
                          {isUnread && (
                            <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0" title="Unread" />
                          )}
                          <span
                            className={`text-xs truncate ${
                              isUnread ? 'font-bold text-slate-900' : 'font-medium text-slate-700'
                            }`}
                          >
                            {activeFolder === 'sent'
                              ? `To: ${thread.to?.join(', ') || 'Recipient'}`
                              : thread.from || 'Unknown'}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400 shrink-0 tabular-nums font-mono">
                          {thread.received_at
                            ? new Date(thread.received_at).toLocaleDateString('en-IN', {
                                month: 'short',
                                day: 'numeric',
                              })
                            : ''}
                        </span>
                      </div>

                      <div
                        className={`text-xs truncate mb-1 ${
                          isUnread ? 'font-bold text-slate-900' : 'text-slate-800'
                        }`}
                      >
                        {thread.subject || '(No Subject)'}
                      </div>

                      <div className="flex items-center gap-2 text-[11px] text-slate-400">
                        <span>{thread.email_count || 1} {thread.email_count === 1 ? 'message' : 'messages'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Email Detail Viewer (7 cols on lg) */}
          <div className="lg:col-span-7 flex flex-col h-full bg-white overflow-y-auto max-h-[680px]">
            {selectedThread ? (
              <div className="flex-1 flex flex-col">
                {/* Header Actions Toolbar */}
                <div className="p-4 border-b border-slate-200 bg-slate-50/40 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    {/* Reply button */}
                    <button
                      type="button"
                      onClick={() => handleOpenReply(selectedThread, threadMessages[threadMessages.length - 1])}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                    >
                      <Reply className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Reply</span>
                    </button>

                    {/* Trash / Delete actions */}
                    {activeFolder === 'trash' ? (
                      <>
                        <button
                          type="button"
                          disabled={actionLoadingId === selectedThread.id}
                          onClick={() => handleMoveFolder(selectedThread.id, 'inbox')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Restore</span>
                        </button>
                        <button
                          type="button"
                          disabled={actionLoadingId === selectedThread.id}
                          onClick={() => handleDeletePermanent(selectedThread.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete Forever</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        disabled={actionLoadingId === selectedThread.id}
                        onClick={() => handleMoveFolder(selectedThread.id, 'trash')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-xs font-semibold text-slate-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Move to Trash</span>
                      </button>
                    )}
                  </div>

                  <span className="text-[11px] text-slate-400 font-mono">
                    Thread: {selectedThread.id.slice(0, 8)}...
                  </span>
                </div>

                {/* Subject & Meta Card */}
                <div className="p-6 border-b border-slate-100 space-y-4">
                  <h2 className="text-lg font-bold text-slate-900 tracking-tight leading-snug">
                    {selectedThread.subject || '(No Subject)'}
                  </h2>

                  <div className="space-y-2 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 text-xs">
                    <div className="flex items-center gap-2 text-slate-600">
                      <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <strong className="text-slate-900">From:</strong>
                      <span className="font-mono text-slate-800 break-all">{selectedThread.from}</span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600">
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <strong className="text-slate-900">To:</strong>
                      <span className="font-mono text-slate-800 break-all">
                        {selectedThread.to?.join(', ')}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <strong className="text-slate-900">Date:</strong>
                      <span className="tabular-nums font-mono text-slate-800">
                        {selectedThread.received_at
                          ? new Date(selectedThread.received_at).toLocaleString('en-IN', {
                              dateStyle: 'full',
                              timeStyle: 'medium',
                            })
                          : ''}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Thread Messages Rendering */}
                <div className="p-6 flex-1 space-y-6">
                  {loadingMessages ? (
                    <div className="p-12 text-center text-xs text-slate-400 flex flex-col items-center justify-center gap-2">
                      <RefreshCw className="w-5 h-5 animate-spin text-slate-400" />
                      <span>Loading conversation messages...</span>
                    </div>
                  ) : threadMessages.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-8">
                      No message body content found for this conversation.
                    </p>
                  ) : (
                    threadMessages.map((msg, idx) => (
                      <div
                        key={msg.id || idx}
                        className={`rounded-xl border p-4 ${
                          msg.direction === 'outbound'
                            ? 'bg-indigo-50/30 border-indigo-100 ml-4'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-3 border-b border-slate-100 pb-2">
                          <span className="font-semibold text-slate-800">
                            {msg.direction === 'outbound' ? 'Sent by Pawan Prajapati' : msg.from}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400">
                            {msg.received_at ? new Date(msg.received_at).toLocaleString('en-IN') : ''}
                          </span>
                        </div>

                        {msg.html ? (
                          <div
                            className="prose prose-sm max-w-none text-slate-800 leading-relaxed overflow-x-auto"
                            dangerouslySetInnerHTML={{ __html: msg.html }}
                          />
                        ) : (
                          <p className="text-sm text-slate-900 whitespace-pre-wrap leading-relaxed font-sans">
                            {msg.text || '(No content in this email)'}
                          </p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400 text-xs text-center">
                <Mail className="w-10 h-10 text-slate-200 mb-3 stroke-[1.2]" />
                <span className="font-medium text-slate-500">Select an email to view its content</span>
                <span className="text-[11px] text-slate-400 mt-1">
                  Or click Compose Email to send a new message
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compose Email Modal */}
      {composeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
                  <Send className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {inReplyTo ? 'Reply to Email' : 'New Message'}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Sending as <strong className="text-slate-700">{SENDER_NAME} &lt;{SENDER_EMAIL}&gt;</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSendEmail} className="flex-1 flex flex-col overflow-y-auto p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">To (Recipient Email):</label>
                <input
                  type="email"
                  required
                  placeholder="recipient@example.com"
                  value={composeTo}
                  onChange={(e) => setComposeTo(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Subject:</label>
                <input
                  type="text"
                  required
                  placeholder="Subject of your email..."
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
                />
              </div>

              <div className="flex-1 flex flex-col">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Message:</label>
                <textarea
                  required
                  rows={9}
                  placeholder="Type your email message here..."
                  value={composeBody}
                  onChange={(e) => setComposeBody(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-sans leading-relaxed resize-y"
                />
              </div>

              {/* Modal Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setComposeOpen(false)}
                  disabled={sending}
                  className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                >
                  {sending ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Email</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
