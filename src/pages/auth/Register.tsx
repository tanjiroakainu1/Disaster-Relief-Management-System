import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, getDashboardPath } from '../../context/AuthContext';
import { roleLabels, roleAccounts } from '../../data';
import type { RoleAccount } from '../../data/roleAccounts';
import AlertMessage from '../../components/common/AlertMessage';
import AuthLayout from '../../components/auth/AuthLayout';
import QuickAccessPanel from '../../components/auth/QuickAccessPanel';
import RoleQuickAccessButtons from '../../components/auth/RoleQuickAccessButtons';
import AuthRedirectLink from '../../components/auth/AuthRedirectLink';
import Button from '../../components/common/Button';
import type { UserRole } from '../../types';

const roles: UserRole[] = roleAccounts.map((a) => a.role);

export default function Register() {
  const { register, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'beneficiary' as UserRole,
    phone: '',
    address: '',
  });

  useEffect(() => {
    if (isAuthenticated && user) navigate(getDashboardPath(user.role), { replace: true });
  }, [isAuthenticated, user, navigate]);

  const handleFillAccount = (account: RoleAccount) => {
    setForm({
      name: account.name,
      email: account.email,
      password: account.password,
      confirmPassword: account.password,
      role: account.role,
      phone: account.phone ?? '',
      address: account.address ?? '',
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const result = register({
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
      phone: form.phone,
      address: form.address,
    });

    if (!result.success || !result.user) {
      setError(result.error ?? 'Registration failed');
      return;
    }

    setSuccess('Account created successfully! Redirecting...');
    setTimeout(() => navigate(getDashboardPath(result.user!.role)), 1000);
  };

  return (
    <AuthLayout sidebar={<QuickAccessPanel onFillAccount={handleFillAccount} />}>
      <div className="auth-card">
        {error && <AlertMessage type="error" message={error} onClose={() => setError('')} />}
        {success && <AlertMessage type="success" message={success} />}

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">Create Account</h2>
            <p className="mt-1 text-sm text-slate-500">Register for any role in the system</p>
          </div>

          <div>
            <label className="label" htmlFor="register-name">Full Name</label>
            <input
              id="register-name"
              className="input-field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your full name"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="register-email">Email Address</label>
            <input
              id="register-email"
              type="email"
              className="input-field"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@drms.com"
              required
              autoComplete="email"
            />
          </div>

          <div className="form-grid">
            <div>
              <label className="label" htmlFor="register-password">Password</label>
              <input
                id="register-password"
                type="password"
                className="input-field"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Min. 6 characters"
                required
                minLength={6}
                autoComplete="new-password"
              />
            </div>
            <div>
              <label className="label" htmlFor="register-confirm">Confirm Password</label>
              <input
                id="register-confirm"
                type="password"
                className="input-field"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="Confirm password"
                required
                autoComplete="new-password"
              />
            </div>
          </div>

          <div>
            <label className="label">Select Role</label>
            <div className="grid gap-2 sm:grid-cols-2">
              {roles.map((role) => {
                const account = roleAccounts.find((a) => a.role === role)!;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setForm({ ...form, role })}
                    className={`btn-choice ${
                      form.role === role
                        ? `btn-choice-active ${account.borderColor} ${account.bgColor}`
                        : 'btn-choice-inactive'
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-900">{roleLabels[role]}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{account.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="form-grid">
            <div>
              <label className="label">Phone</label>
              <input className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="09171234567" />
            </div>
            <div>
              <label className="label">Address</label>
              <input className="input-field" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Your address" />
            </div>
          </div>

          <Button type="submit" size="lg" fullWidth icon="check">
            Register as {roleLabels[form.role]}
          </Button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <RoleQuickAccessButtons onFillAccount={handleFillAccount} showFillButtons />
        </div>

        <AuthRedirectLink message="Already have an account?" linkText="Go to Sign In" to="/login" />
      </div>
    </AuthLayout>
  );
}
