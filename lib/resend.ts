import { Resend } from 'resend';

export const RESEND_FROM_EMAIL = process.env.RESEND_INBOX_EMAIL || 'pawan.prajapati@sizesnap.in';
export const RESEND_FROM_NAME = process.env.RESEND_FROM_NAME || 'Pawan Prajapati';
export const DEFAULT_FROM_ADDRESS = `${RESEND_FROM_NAME} <${RESEND_FROM_EMAIL}>`;

let _resendClient: Resend | null = null;

export function getResendClient(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey.trim() === '') {
    throw new Error('RESEND_API_KEY is not configured in environment variables.');
  }
  if (!_resendClient) {
    _resendClient = new Resend(apiKey.trim());
  }
  return _resendClient;
}

export function isResendConfigured(): boolean {
  const apiKey = process.env.RESEND_API_KEY;
  return Boolean(apiKey && apiKey.trim().length > 0 && apiKey.trim() !== 'your_api_key_here');
}
