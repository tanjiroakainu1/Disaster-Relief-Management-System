import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import SectionTitle from '../../../components/common/SectionTitle';
import StatMiniCard from '../../../components/common/StatMiniCard';
import EmptyState from '../../../components/common/EmptyState';
import { useAuth } from '../../../context/AuthContext';
import { getBeneficiaryForUser, getRequestsForBeneficiary } from '../../../data';

export default function AssistanceStatus() {
  const { user } = useAuth();
  const beneficiary = user ? getBeneficiaryForUser(user.email, user.name, user.phone, user.address) : undefined;
  const requests = beneficiary ? getRequestsForBeneficiary(beneficiary.id) : [];

  const pending = requests.filter((r) => r.status === 'pending');
  const active = requests.filter((r) => ['approved', 'in-progress'].includes(r.status));
  const completed = requests.filter((r) => ['completed', 'rejected'].includes(r.status));

  const columns = [
    { key: 'type', label: 'Type' },
    { key: 'description', label: 'Description' },
    { key: 'status', label: 'Status', render: (r: typeof requests[0]) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="Assistance Status" description="Track the status of your relief assistance requests" />
      <div className="stat-mini-grid">
        <StatMiniCard value={pending.length} label="Pending Review" tone="amber" />
        <StatMiniCard value={active.length} label="In Progress" tone="cyan" />
        <StatMiniCard value={completed.length} label="Completed" tone="emerald" />
      </div>
      {pending.length > 0 && (
        <section className="page-section">
          <SectionTitle title="Pending" />
          <DataTable columns={columns} data={pending} />
        </section>
      )}
      {active.length > 0 && (
        <section className="page-section">
          <SectionTitle title="Active" />
          <DataTable columns={columns} data={active} />
        </section>
      )}
      {completed.length > 0 && (
        <section className="page-section">
          <SectionTitle title="Completed" />
          <DataTable columns={columns} data={completed} />
        </section>
      )}
      {requests.length === 0 && (
        <EmptyState message="No assistance requests yet. Submit a request to get started." />
      )}
    </div>
  );
}
