// app/admin/components/StatCard.tsx
export default function StatCard({ title, value }: { title: string; value: number | string }) {
  return (
    <div className="bg-[#111622] border border-white/[0.08] p-5 rounded-xl text-left">
      <p className="text-xs font-medium text-slate-400">{title}</p>
      <p className="font-mono text-2xl font-bold text-white tabular-nums mt-1.5">{value}</p>
    </div>
  );
}
