interface StatMiniCardProps {
  value: string | number;
  label: string;
  tone?: 'amber' | 'cyan' | 'emerald' | 'red' | 'orange' | 'blue' | 'slate';
}

const tones = {
  amber: 'from-amber-500/10 to-orange-500/5 ring-amber-500/15 text-amber-600',
  cyan: 'from-cyan-500/10 to-sky-500/5 ring-cyan-500/15 text-cyan-600',
  emerald: 'from-emerald-500/10 to-green-500/5 ring-emerald-500/15 text-emerald-600',
  red: 'from-red-500/10 to-rose-500/5 ring-red-500/15 text-red-600',
  orange: 'from-orange-500/10 to-relief-500/5 ring-orange-500/15 text-orange-600',
  blue: 'from-blue-500/10 to-indigo-500/5 ring-blue-500/15 text-blue-600',
  slate: 'from-slate-500/10 to-slate-400/5 ring-slate-500/15 text-slate-700',
};

export default function StatMiniCard({ value, label, tone = 'slate' }: StatMiniCardProps) {
  return (
    <div className={`stat-mini-card bg-gradient-to-br ring-1 ring-inset ${tones[tone]}`}>
      <p className="stat-mini-value">{value}</p>
      <p className="stat-mini-label">{label}</p>
    </div>
  );
}
