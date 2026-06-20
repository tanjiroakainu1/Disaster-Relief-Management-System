import PageHeader from '../../../components/common/PageHeader';
import { roleAccounts, roleLabels } from '../../../data';

const roleFeatures: Record<string, string[]> = {
  'super-admin': ['Full system access', 'Manage users and roles', 'Configure settings', 'Manage disaster categories', 'View all records', 'Generate reports', 'Backup and restore'],
  'disaster-response-manager': ['Manage disaster incidents', 'Coordinate relief operations', 'Approve resource distribution', 'Monitor evacuation centers', 'Assign response teams', 'Track progress', 'Generate operational reports'],
  'relief-operations-officer': ['Manage relief inventory', 'Record distributions', 'Track donations', 'Monitor supply availability', 'Update distribution records', 'Manage beneficiaries', 'Generate distribution reports'],
  'beneficiary': ['Register assistance requests', 'View relief status', 'View evacuation center', 'Update personal info', 'Receive notifications', 'View distribution schedules', 'Track assistance records'],
};

export default function ManageRoles() {
  return (
    <div className="page-shell">
      <PageHeader title="Manage Roles" description="View role permissions and access levels" />
      <div className="grid gap-5 sm:grid-cols-2">
        {roleAccounts.map((account) => (
          <div key={account.role} className={`role-feature-card ${account.borderColor}`}>
            <div className="mb-4 flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${account.accentColor} text-xs font-bold text-white shadow-button`}>
                {roleLabels[account.role].slice(0, 2).toUpperCase()}
              </div>
              <h3 className="text-lg font-bold text-slate-900">{roleLabels[account.role]}</h3>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-slate-500">{account.description}</p>
            <ul className="space-y-2.5">
              {roleFeatures[account.role]?.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
