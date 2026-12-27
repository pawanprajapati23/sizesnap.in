'use client';

import React, { useEffect, useState } from 'react';
import { fetchAllFeedback, deleteFeedback, FeedbackData } from '@/lib/firebase';
import { RefreshCw, Trash2, ArrowUpRight, AlertCircle } from 'lucide-react';

type FeedbackWithId = FeedbackData & { id: string };

const FILTER_TABS = [
  { id: 'all', label: 'All Messages' },
  { id: 'bug', label: 'Bug Reports' },
  { id: 'suggestion', label: 'Suggestions' },
  { id: 'download_feedback', label: 'Download Feedback' },
];

export default function InboxPage() {
  const [messages, setMessages] = useState<FeedbackWithId[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadMessages = async () => {
    try {
      const data = await fetchAllFeedback();
      setMessages(data);
      setErrorMsg(null);
    } catch {
      setErrorMsg('Failed to load feedback messages.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadMessages();
  }, []);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    setErrorMsg(null);
    try {
      await deleteFeedback(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      setConfirmId(null);
    } catch {
      setErrorMsg('Failed to delete feedback item. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredMessages = messages.filter((m) => filter === 'all' || m.type === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 border-b border-white/[0.08]">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            User Feedback Inbox
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Review bug reports, feature requests, and tool feedback submitted by visitors
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setErrorMsg(null);
            loadMessages();
          }}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/[0.12] bg-[#111622] hover:bg-white/[0.06] text-xs font-semibold text-slate-200 transition-colors cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-white' : 'text-slate-400'}`} />
          <span>Refresh</span>
        </button>
      </div>

      {errorMsg && (
        <div className="flex items-center justify-between p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs">
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </span>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="font-semibold underline cursor-pointer text-rose-200 hover:text-white"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="bg-[#111622] rounded-xl border border-white/[0.08] overflow-hidden">
        <div className="p-4 border-b border-white/[0.08] bg-[#070A11]/50 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex flex-wrap p-1 rounded-lg bg-[#0B0F19] border border-white/[0.08]">
            {FILTER_TABS.map((tab) => {
              const count =
                tab.id === 'all'
                  ? messages.length
                  : messages.filter((m) => m.type === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab.id
                      ? 'bg-white text-[#0B0F19]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label} <span className="opacity-60 font-mono ml-0.5 tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono text-slate-400 tabular-nums">
            {filteredMessages.length} {filteredMessages.length === 1 ? 'message' : 'messages'}
          </span>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">Loading messages...</div>
        ) : filteredMessages.length === 0 ? (
          <div className="p-16 text-center text-xs text-slate-500">
            No feedback messages in this category.
          </div>
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {filteredMessages.map((msg) => (
              <div key={msg.id} className="p-5 hover:bg-white/[0.03] transition-colors space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
                    <span
                      className={`font-semibold capitalize ${
                        msg.type === 'bug'
                          ? 'text-rose-400'
                          : msg.type === 'suggestion'
                          ? 'text-[#818CF8]'
                          : msg.type === 'download_feedback' && msg.message.startsWith('👍')
                          ? 'text-emerald-400'
                          : msg.type === 'download_feedback' && msg.message.startsWith('👎')
                          ? 'text-rose-400'
                          : msg.type === 'download_feedback' && msg.message.startsWith('💬')
                          ? 'text-[#818CF8]'
                          : 'text-slate-200'
                      }`}
                    >
                      {msg.type.replace('_', ' ')}
                    </span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="font-mono text-slate-500">
                      {new Date(msg.timestamp).toLocaleString('en-IN')}
                    </span>
                    {msg.url && (
                      <>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <a
                          href={msg.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#818CF8] hover:text-indigo-300 hover:underline inline-flex items-center gap-0.5 font-medium transition-colors"
                        >
                          <span>Source Page</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </>
                    )}
                  </div>

                  <div>
                    {confirmId === msg.id ? (
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          disabled={deletingId === msg.id}
                          onClick={() => handleDelete(msg.id)}
                          className="px-2.5 py-1 rounded-md bg-rose-500 text-white text-[11px] font-semibold hover:bg-rose-600 cursor-pointer disabled:opacity-50"
                        >
                          {deletingId === msg.id ? 'Deleting...' : 'Confirm Delete'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmId(null)}
                          className="px-2.5 py-1 rounded-md border border-white/[0.12] text-slate-300 text-[11px] hover:bg-white/[0.06] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmId(msg.id)}
                        className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-400 font-medium cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-100 whitespace-pre-wrap leading-relaxed">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
