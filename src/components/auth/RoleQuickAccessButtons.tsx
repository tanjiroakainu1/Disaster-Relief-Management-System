import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { roleLabels, roleAccounts } from '../../data';
import type { RoleAccount } from '../../data/roleAccounts';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

interface RoleQuickAccessButtonsProps {
  onFillAccount?: (account: RoleAccount) => void;
  showFillButtons?: boolean;
}

export default function RoleQuickAccessButtons({ onFillAccount, showFillButtons = false }: RoleQuickAccessButtonsProps) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleDashboard = (account: RoleAccount) => {
    setError('');
    const result = login(account.email, account.password);
    if (result.success && result.user) {
      navigate(account.dashboardPath);
    } else {
      setError(result.error ?? 'Login failed');
    }
  };

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-50 to-white p-4 shadow-sm">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Quick Access</p>
        <p className="mt-1 text-xs text-slate-400">Sign in to any role portal instantly</p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        {roleAccounts.map((account) => (
          <Button
            key={account.role}
            variant="role-primary"
            gradientClass={account.gradientClass}
            fullWidth
            onClick={() => handleDashboard(account)}
          >
            {roleLabels[account.role]}
          </Button>
        ))}
      </div>

      {showFillButtons && onFillAccount && (
        <div className="grid grid-cols-2 gap-2">
          {roleAccounts.map((account) => (
            <button
              key={`fill-${account.role}`}
              type="button"
              onClick={() => onFillAccount(account)}
              className="btn-choice btn-choice-inactive text-left"
            >
              <p className="text-xs font-semibold text-slate-900">Fill as {roleLabels[account.role]}</p>
              <p className="mt-0.5 truncate text-[10px] text-slate-500">{account.email}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
