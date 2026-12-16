'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, Copy, Check } from 'lucide-react';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Exam Specification Correction');
  const [toolUrl, setToolUrl] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const formattedSubject = `[SizeSnap Support] ${topic}${name ? ` - ${name}` : ''}`;
  const formattedBody = [
    `Name: ${name || 'Not provided'}`,
    `Reply Email: ${email || 'Not provided'}`,
    `Topic: ${topic}`,
    toolUrl ? `Tool / Page URL: ${toolUrl}` : null,
    '',
    'Message:',
    message,
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:diplomawithbtech@gmail.com?subject=${encodeURIComponent(
    formattedSubject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !email.trim()) return;
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: diplomawithbtech@gmail.com\nSubject: ${formattedSubject}\n\n${formattedBody}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-[#FAFAFC] p-5 rounded border border-gray-200">
      <div className="flex items-center justify-between border-b border-gray-200 pb-2.5">
        <h2 className="font-bold text-gray-900 text-base">Send a Support Message or Specification Update</h2>
        <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
          24–48h Reply
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-gray-700 mb-1">
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rahul Verma"
            className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-gray-700 mb-1">
            Your Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="contact-topic" className="block text-xs font-semibold text-gray-700 mb-1">
            Inquiry Type
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
          >
            <option value="Exam Specification Correction">Exam Specification Correction</option>
            <option value="Tool Bug Report">Tool Bug Report</option>
            <option value="New Tool / Exam Request">New Tool / Exam Request</option>
            <option value="Privacy / Business Inquiry">Privacy / Business Inquiry</option>
          </select>
        </div>
        <div>
          <label htmlFor="contact-url" className="block text-xs font-semibold text-gray-700 mb-1">
            Related Tool URL (Optional)
          </label>
          <input
            id="contact-url"
            type="text"
            value={toolUrl}
            onChange={(e) => setToolUrl(e.target.value)}
            placeholder="e.g. /exams/ssc-photo-signature-resizer"
            className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-gray-700 mb-1">
          Message Details
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe the exam update, browser issue, or feature you need..."
          className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#414FA8]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#414FA8] hover:bg-[#344085] text-white text-xs sm:text-sm font-semibold rounded transition-colors"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Prepare &amp; Send Email</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 text-xs font-medium rounded transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied Details' : 'Copy Support Message'}</span>
        </button>
      </div>

      {submitted && (
        <div className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <span>
            Your default email app should open with this message pre-filled to{' '}
            <strong>diplomawithbtech@gmail.com</strong>. If it did not open, click &ldquo;Copy Support Message&rdquo; above and send it from your email provider.
          </span>
        </div>
      )}
    </form>
  );
}
