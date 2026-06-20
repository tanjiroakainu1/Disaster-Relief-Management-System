interface AlertMessageProps {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  onClose?: () => void;
}

const alertStyles = {
  success: 'border-emerald-200/80 bg-gradient-to-r from-emerald-50 to-emerald-50/50 text-emerald-800 ring-emerald-500/10',
  error: 'border-red-200/80 bg-gradient-to-r from-red-50 to-red-50/50 text-red-800 ring-red-500/10',
  info: 'border-cyan-200/80 bg-gradient-to-r from-cyan-50 to-sky-50/50 text-cyan-800 ring-cyan-500/10',
  warning: 'border-amber-200/80 bg-gradient-to-r from-amber-50 to-orange-50/50 text-amber-800 ring-amber-500/10',
};

const icons = {
  success: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  ),
  error: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  info: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  warning: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
};

export default function AlertMessage({ type, message, onClose }: AlertMessageProps) {
  return (
    <div
      className={`mb-4 flex animate-slide-up items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm shadow-sm ring-1 ring-inset ${alertStyles[type]}`}
      role="alert"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/70 shadow-sm">
        {icons[type]}
      </span>
      <span className="flex-1 pt-0.5 leading-relaxed">{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="btn-ghost shrink-0 rounded-lg p-1.5 text-base opacity-70 hover:opacity-100"
          aria-label="Dismiss"
        >
          ×
        </button>
      )}
    </div>
  );
}
