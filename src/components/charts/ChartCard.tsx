import type { ReactNode } from 'react';

interface ChartCardProps {
  title: string;
  description?: string;
  accent?: 'red' | 'orange' | 'amber' | 'blue' | 'violet';
  children: ReactNode;
  className?: string;
  badge?: string;
}

const accentStyles = {
  red: 'from-red-500/10 via-orange-500/5 to-transparent',
  orange: 'from-orange-500/10 via-amber-500/5 to-transparent',
  amber: 'from-amber-500/10 via-yellow-500/5 to-transparent',
  blue: 'from-blue-500/10 via-cyan-500/5 to-transparent',
  violet: 'from-violet-500/10 via-purple-500/5 to-transparent',
};

const glowStyles = {
  red: 'shadow-[0_0_40px_-12px_rgba(220,38,38,0.4)]',
  orange: 'shadow-[0_0_40px_-12px_rgba(234,88,12,0.4)]',
  amber: 'shadow-[0_0_40px_-12px_rgba(245,158,11,0.4)]',
  blue: 'shadow-[0_0_40px_-12px_rgba(37,99,235,0.35)]',
  violet: 'shadow-[0_0_40px_-12px_rgba(124,58,237,0.35)]',
};

export default function ChartCard({
  title,
  description,
  accent = 'red',
  children,
  className = '',
  badge,
}: ChartCardProps) {
  return (
    <div className={`chart-card relative min-w-0 overflow-hidden ${glowStyles[accent]} ${className}`}>
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accentStyles[accent]}`} />
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-white/40 blur-2xl" />
      <div className="relative mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 sm:text-lg">{title}</h3>
          {description && <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{description}</p>}
        </div>
        {badge && (
          <span className="chart-badge shrink-0">{badge}</span>
        )}
      </div>
      <div className="relative h-[260px] min-h-[260px] w-full min-w-0 sm:h-[280px]">{children}</div>
    </div>
  );
}
