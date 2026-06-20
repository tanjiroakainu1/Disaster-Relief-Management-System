import type { StatCard } from '../../types';

interface DashboardCardProps {
  stat: StatCard;
  index?: number;
}

const accentColors = [
  { gradient: 'from-red-500 to-red-600', light: 'from-red-500/15 to-red-500/5', ring: 'ring-red-500/15' },
  { gradient: 'from-orange-500 to-relief-600', light: 'from-orange-500/15 to-relief-500/5', ring: 'ring-orange-500/15' },
  { gradient: 'from-amber-500 to-orange-500', light: 'from-amber-500/15 to-orange-500/5', ring: 'ring-amber-500/15' },
  { gradient: 'from-blue-500 to-cyan-600', light: 'from-blue-500/15 to-cyan-500/5', ring: 'ring-blue-500/15' },
];

const trendStyles = {
  up: 'text-emerald-700 bg-emerald-50 ring-emerald-600/15',
  down: 'text-red-700 bg-red-50 ring-red-600/15',
  neutral: 'text-slate-600 bg-slate-100 ring-slate-600/10',
};

export default function DashboardCard({ stat, index = 0 }: DashboardCardProps) {
  const accent = accentColors[index % accentColors.length];

  return (
    <div
      className={`card-hover group relative overflow-hidden animate-slide-up ring-1 ring-inset ${accent.ring}`}
      style={{ animationDelay: `${index * 70}ms`, animationFillMode: 'both' }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${accent.light} opacity-70 transition-opacity duration-300 group-hover:opacity-100`} />
      <div className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${accent.gradient} opacity-[0.1] transition-transform duration-500 group-hover:scale-110`} />

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 sm:text-sm">
            {stat.label}
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {stat.value}
          </p>
          {stat.change && (
            <span
              className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
                trendStyles[stat.trend ?? 'neutral']
              }`}
            >
              {stat.change}
            </span>
          )}
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${accent.gradient} text-sm font-bold text-white shadow-button`}>
          {index + 1}
        </div>
      </div>
    </div>
  );
}
