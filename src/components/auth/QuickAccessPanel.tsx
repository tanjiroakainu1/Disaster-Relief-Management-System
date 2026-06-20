import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { roleLabels, roleAccounts } from '../../data';
import type { RoleAccount } from '../../data/roleAccounts';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

interface QuickAccessPanelProps {
  onFillAccount?: (account: RoleAccount) => void;
}

export default function QuickAccessPanel({ onFillAccount }: QuickAccessPanelProps) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [quickAccessOpen, setQuickAccessOpen] = useState(false);
  const [error, setError] = useState('');

  const handleQuickAccess = (account: RoleAccount) => {
    setError('');
    const result = login(account.email, account.password);
    if (result.success && result.user) {
      navigate(account.dashboardPath);
    } else {
      setError(result.error ?? 'Quick access login failed');
    }
  };

  const handleFill = (account: RoleAccount) => {
    if (onFillAccount) {
      onFillAccount(account);
      setQuickAccessOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/login', { state: { email: account.email, password: account.password } });
    }
  };

  return (
    <div className="quick-access-panel">
      <button
        type="button"
        onClick={() => setQuickAccessOpen((o) => !o)}
        className="flex w-full items-center justify-between px-5 py-4 text-left lg:cursor-default"
      >
        <div>
          <h2 className="text-base font-bold text-white sm:text-lg">Quick Access</h2>
          <p className="text-xs text-slate-400 sm:text-sm">One-click login to all {roleAccounts.length} roles</p>
        </div>
        <svg
          className={`h-5 w-5 text-slate-400 transition-transform lg:hidden ${quickAccessOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {error && (
        <div className="mx-5 mb-3 rounded-lg border border-red-300/50 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          {error}
        </div>
      )}

      <div className={`space-y-3 px-5 pb-5 ${quickAccessOpen ? 'block' : 'hidden lg:block'}`}>
        {roleAccounts.map((account) => (
          <div
            key={account.role}
            className={`rounded-xl border ${account.borderColor} bg-white/95 p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card`}
          >
            <div className="mb-3">
              <p className="font-bold text-slate-900">{roleLabels[account.role]}</p>
              <p className="text-xs text-slate-600">{account.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{account.description}</p>
              <div className="mt-2 break-all rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] text-slate-700 sm:text-xs">
                <span className="font-medium">{account.name}</span>
                <span className="mx-1 text-slate-400">·</span>
                <span className="font-mono">{account.email}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 xs:flex-row">
              <Button
                variant="role-primary"
                gradientClass={account.gradientClass}
                icon="arrow"
                className="flex-1"
                onClick={() => handleQuickAccess(account)}
              >
                Go to Dashboard
              </Button>
              <Button variant="role-secondary" className="flex-1" onClick={() => handleFill(account)}>
                Fill Form
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
