interface ProgressBarProps {
  value: number;
  label?: string;
  showPercent?: boolean;
}

export default function ProgressBar({ value, label, showPercent = true }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const color = clamped >= 80 ? 'bg-emerald-500' : clamped >= 40 ? 'bg-orange-500' : 'bg-red-500';

  return (
    <div className="progress-bar-wrap">
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          {label && <span className="font-medium text-slate-600">{label}</span>}
          {showPercent && <span className="font-bold text-slate-800">{clamped}%</span>}
        </div>
      )}
      <div className="progress-bar-track">
        <div className={`progress-bar-fill ${color}`} style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
