import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ArrowLeft, Shield } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy - Secure Browser Processing | SizeSnap',
  description: 'Learn how SizeSnap protects your privacy. We process all files locally in your browser and do not upload your images or PDFs to any server.',
  alternates: {
    canonical: 'https://www.sizesnap.in/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      <Navbar />
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <Link prefetch={false} href="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-[#414FA8] hover:underline mb-4">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Tools
        </Link>
        <div className="bg-white p-6 sm:p-8 rounded-[4px] border border-gray-200 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="h-6 w-6 text-[#414FA8]" />
            <h1 className="text-2xl font-bold text-gray-900">Privacy Policy</h1>
          </div>
          <p className="text-xs text-gray-500 mb-6">Last updated: December 2026</p>

          <section className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">1. Introduction</h2>
              <p>
                Welcome to SizeSnap (<strong>https://www.sizesnap.in</strong>, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), owned and operated by Pawan Prajapati. We respect your privacy and are committed to transparency. SizeSnap provides free, browser-based utilities for compressing, resizing, and converting images and PDF files alongside educational guides for students.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">2. Absolute Privacy: No File Uploads</h2>
              <p className="mb-2">
                <strong>This is the core foundation of our service:</strong> We do not store or upload user files. All file processing happens 100% locally on your device, within your web browser. To ensure this, we use standard Web APIs such as HTML5 Canvas and WebAssembly so compression executes in your local memory without transferring images or PDFs to any server.
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>No files are uploaded to any server.</strong></li>
                <li><strong>All processing is done securely in your browser.</strong></li>
                <li>We cannot see, access, store, or analyze the documents you process.</li>
                <li>No login or registration is required to use any of our tools.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">3. Log Data, Analytics &amp; Voluntary Feedback</h2>
              <p className="mb-2">
                Like most websites, SizeSnap may collect non-personally identifiable diagnostic and traffic metrics (such as page views, device type, browser type, and aggregate tool usage) through Google Analytics, Cloudflare Web Analytics, and Firebase analytics counters strictly to improve site speed, fix bugs, and understand which tools help users most.
              </p>
              <p>
                If you voluntarily submit a message, rating, or optional email address through our Contact page or feedback widget, we store only the message content, rating, tool page URL, and timestamp you chose to send so we can respond or improve that tool. Processed images and PDFs are never attached or stored.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">4. Cookies &amp; Third-Party Advertising (Google AdSense)</h2>
              <p className="mb-2">
                SizeSnap uses <strong>Google AdSense</strong> (Publisher ID: <code>ca-pub-5696239388754680</code>) to display relevant advertisements that keep all our tools and exam guides 100% free without watermarks or subscriptions.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 mb-2">
                <li>
                  Third-party vendors, including Google, use cookies (including the Google advertising / DoubleClick DART cookie) to serve ads based on a user&apos;s prior visits to SizeSnap or other websites on the internet.
                </li>
                <li>
                  Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visits to SizeSnap and/or other sites across the web.
                </li>
                <li>
                  You may opt out of personalized advertising at any time by visiting{' '}
                  <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-[#414FA8] underline">
                    Google Ads Settings
                  </a>{' '}
                  or{' '}
                  <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-[#414FA8] underline">
                    www.aboutads.info
                  </a>.
                </li>
                <li>
                  To learn how Google uses data from sites that use its services, please review{' '}
                  <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-[#414FA8] underline">
                    Google&apos;s Advertising Privacy &amp; Terms
                  </a>.
                </li>
              </ul>
              <p>
                You can disable or clear cookies at any time through your individual browser settings. Note that SizeSnap&apos;s core image and PDF tools continue working even if advertising cookies are disabled.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">5. User Rights (GDPR, CCPA &amp; Indian DPDP Act)</h2>
              <p>
                Depending on your location, you have the right to request access to, correction of, or deletion of any personal information you voluntarily submitted to us via email or feedback forms. Because we do not create user accounts or upload your processed files, we hold no personal document records on our servers.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">6. Children&apos;s Privacy</h2>
              <p>
                SizeSnap does not knowingly collect any Personally Identifiable Information (PII) from children under the age of 13. If you believe your child provided personal information through email or a contact form, please contact us immediately and we will promptly remove such records.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">7. Third-Party Links &amp; Disclaimer</h2>
              <p>
                SizeSnap may link to external educational or official examination portals for reference. We are not responsible for the privacy practices of external websites. Please also review our{' '}
                <Link prefetch={false} href="/disclaimer" className="text-[#414FA8] font-semibold hover:underline">
                  Disclaimer
                </Link>{' '}
                and{' '}
                <Link prefetch={false} href="/terms" className="text-[#414FA8] font-semibold hover:underline">
                  Terms of Service
                </Link>.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900 mb-2">8. Contact Information</h2>
              <p>
                If you have any questions about this Privacy Policy or how cookies are used on SizeSnap, please email us at{' '}
                <a href="mailto:diplomawithbtech@gmail.com" className="text-[#414FA8] hover:underline font-semibold">
                  diplomawithbtech@gmail.com
                </a>{' '}
                or visit our{' '}
                <Link prefetch={false} href="/contact" className="text-[#414FA8] hover:underline font-semibold">
                  Contact Page
                </Link>.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
