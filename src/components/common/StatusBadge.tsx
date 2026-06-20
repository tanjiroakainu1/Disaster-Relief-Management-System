interface StatusBadgeProps {
  status: string;
}

const statusStyles: Record<string, string> = {
  active: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  open: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  available: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  eligible: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  distributed: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  completed: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  received: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  resolved: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  contained: 'bg-cyan-100 text-cyan-800 ring-cyan-600/20',
  deployed: 'bg-cyan-100 text-cyan-800 ring-cyan-600/20',
  scheduled: 'bg-cyan-100 text-cyan-800 ring-cyan-600/20',
  allocated: 'bg-cyan-100 text-cyan-800 ring-cyan-600/20',
  full: 'bg-orange-100 text-orange-800 ring-orange-600/20',
  reported: 'bg-amber-100 text-amber-800 ring-amber-600/20',
  planning: 'bg-amber-100 text-amber-800 ring-amber-600/20',
  standby: 'bg-amber-100 text-amber-800 ring-amber-600/20',
  closed: 'bg-slate-100 text-slate-700 ring-slate-600/10',
  ineligible: 'bg-red-100 text-red-800 ring-red-600/20',
  cancelled: 'bg-red-100 text-red-800 ring-red-600/20',
  approved: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  accepted: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  compliant: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  paid: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  verified: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  pending: 'bg-amber-100 text-amber-800 ring-amber-600/20',
  draft: 'bg-slate-100 text-slate-700 ring-slate-600/10',
  'in-progress': 'bg-cyan-100 text-cyan-800 ring-cyan-600/20',
  'under-review': 'bg-cyan-100 text-cyan-800 ring-cyan-600/20',
  submitted: 'bg-cyan-100 text-cyan-800 ring-cyan-600/20',
  processing: 'bg-cyan-100 text-cyan-800 ring-cyan-600/20',
  uploaded: 'bg-cyan-100 text-cyan-800 ring-cyan-600/20',
  rejected: 'bg-red-100 text-red-800 ring-red-600/20',
  expired: 'bg-orange-100 text-orange-800 ring-orange-600/20',
  terminated: 'bg-red-100 text-red-800 ring-red-600/20',
  suspended: 'bg-red-100 text-red-800 ring-red-600/20',
  'at-risk': 'bg-amber-100 text-amber-800 ring-amber-600/20',
  'non-compliant': 'bg-red-100 text-red-800 ring-red-600/20',
  overdue: 'bg-red-100 text-red-800 ring-red-600/20',
  required: 'bg-amber-100 text-amber-800 ring-amber-600/20',
  flagged: 'bg-orange-100 text-orange-800 ring-orange-600/20',
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const style = statusStyles[status] ?? 'bg-slate-100 text-slate-700 ring-slate-600/10';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${style}`}>
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-70" />
      {status.replace(/-/g, ' ')}
    </span>
  );
}
