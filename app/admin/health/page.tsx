'use client';

import { useState } from 'react';
import { Play, CheckCircle2, AlertTriangle, Loader2, HeartPulse } from 'lucide-react';
import { auth } from '@/lib/firebase-auth';

type HealthResult = {
  route: string;
  status: number;
  healthy: boolean;
  ms: number;
  error?: string;
};

type HealthCheckResponse = {
  timestamp: number;
  results: HealthResult[];
};

export default function SiteHealthPage() {
  const [data, setData] = useState<HealthCheckResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runHealthCheck = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch('/api/admin/health-check', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error('Health check endpoint returned an error');
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 border-b border-white/[0.08]">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Route Latency &amp; Health Probe
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            On-demand HTTP HEAD verification across core hubs, sitemaps, and random canonical tools
          </p>
        </div>

        <button
          type="button"
          onClick={runHealthCheck}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-200 text-[#0B0F19] text-xs font-semibold rounded-lg disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Probing Routes...</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>Run Health Probe</span>
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-rose-500/10 text-rose-300 border border-rose-500/25 rounded-xl text-xs font-medium">
          Error: {error}
        </div>
      )}

      {!data && !loading && !error && (
        <div className="bg-[#111622] p-12 text-center border border-white/[0.08] rounded-xl space-y-3">
          <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.08] mx-auto flex items-center justify-center">
            <HeartPulse className="w-5 h-5 text-slate-400" />
          </div>
          <p className="text-sm font-semibold text-white">Ready to probe live routes</p>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Click &ldquo;Run Health Probe&rdquo; above to measure HTTP status codes and response latency across key routes.
          </p>
        </div>
      )}

      {data && (
        <div className="bg-[#111622] rounded-xl border border-white/[0.08] overflow-hidden">
          <div className="px-6 py-4 bg-[#070A11]/50 border-b border-white/[0.08] text-xs text-slate-400 flex flex-wrap justify-between items-center gap-2 tabular-nums">
            <span>Probed at {new Date(data.timestamp).toLocaleTimeString('en-IN')}</span>
            <span className="font-mono font-semibold text-white">
              {data.results.filter((r) => r.healthy).length} / {data.results.length} Passing (200 OK)
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#070A11]/60 border-b border-white/[0.08] text-slate-400 font-semibold">
                  <th className="px-6 py-3">Route Path</th>
                  <th className="px-4 py-3">HTTP Status</th>
                  <th className="px-6 py-3 text-right">Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {data.results.map((r, i) => (
                  <tr key={i} className="hover:bg-white/[0.03] transition-colors">
                    <td className="px-6 py-3.5 font-mono font-medium text-white">{r.route}</td>
                    <td className="px-4 py-3.5">
                      {r.healthy ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold font-mono tabular-nums">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{r.status} OK</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-rose-400 font-semibold font-mono tabular-nums">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>{r.status} Error</span>
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-3.5 text-slate-300 text-right font-mono tabular-nums">
                      {r.ms} ms
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
