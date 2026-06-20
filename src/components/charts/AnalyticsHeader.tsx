interface AnalyticsHeaderProps {
  title: string;
  description: string;
  badgeLabel: string;
  badgeValue: string | number;
  badgeTone?: 'red' | 'orange' | 'amber' | 'blue';
}

const toneStyles = {
  red: {
    border: 'border-red-200',
    bg: 'bg-red-50',
    dot: 'bg-red-500',
    ping: 'bg-red-400',
    text: 'text-red-800',
  },
  orange: {
    border: 'border-orange-200',
    bg: 'bg-orange-50',
    dot: 'bg-orange-500',
    ping: 'bg-orange-400',
    text: 'text-orange-800',
  },
  amber: {
    border: 'border-amber-200',
    bg: 'bg-amber-50',
    dot: 'bg-amber-500',
    ping: 'bg-amber-400',
    text: 'text-amber-800',
  },
  blue: {
    border: 'border-blue-200',
    bg: 'bg-blue-50',
    dot: 'bg-blue-500',
    ping: 'bg-blue-400',
    text: 'text-blue-800',
  },
};

export default function AnalyticsHeader({
  title,
  description,
  badgeLabel,
  badgeValue,
  badgeTone = 'red',
}: AnalyticsHeaderProps) {
  const tone = toneStyles[badgeTone];

  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{title}</h2>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
      <div className={`flex items-center gap-2 rounded-2xl border px-4 py-2 ${tone.border} ${tone.bg}`}>
        <span className="relative flex h-2.5 w-2.5">
          <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${tone.ping} opacity-75`} />
          <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${tone.dot}`} />
        </span>
        <span className={`text-xs font-semibold sm:text-sm ${tone.text}`}>
          {badgeValue} {badgeLabel}
        </span>
      </div>
    </div>
  );
}
