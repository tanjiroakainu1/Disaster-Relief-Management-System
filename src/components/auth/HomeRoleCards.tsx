import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { roleAccounts, roleLabels } from '../../data';
import type { RoleAccount } from '../../data/roleAccounts';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

export default function HomeRoleCards() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleAccess = (account: RoleAccount) => {
    setError('');
    const result = login(account.email, account.password);
    if (result.success && result.user) {
      navigate(account.dashboardPath);
    } else {
      setError(result.error ?? 'Login failed');
    }
  };

  return (
    <>
      {error && (
        <div className="mx-auto mt-6 max-w-lg rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-center text-sm text-red-200">
          {error}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-4 xs:grid-cols-2 sm:mt-12 sm:gap-5 lg:grid-cols-4">
        {roleAccounts.map((account) => (
          <div
            key={account.role}
            className={`role-portal-card border ${account.borderColor} bg-white/5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 hover:shadow-elevated`}
          >
            <div className={`mb-3 inline-flex rounded-lg border ${account.borderColor} ${account.bgColor} px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white/90`}>
              {roleLabels[account.role]}
            </div>
            <h3 className="text-lg font-bold text-white">{account.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{account.description}</p>
            <Button
              variant="portal"
              gradientClass={account.gradientClass}
              icon="arrow"
              fullWidth
              className="mt-5"
              onClick={() => handleAccess(account)}
            >
              Go to Dashboard
            </Button>
          </div>
        ))}
      </div>
    </>
  );
}
