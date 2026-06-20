import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import SectionTitle from '../../../components/common/SectionTitle';
import { useAuth } from '../../../context/AuthContext';
import { getBeneficiaryForUser, getRequestsForBeneficiary, getDistributionsForBeneficiary } from '../../../data';

export default function AssistanceRecords() {
  const { user } = useAuth();
  const beneficiary = user ? getBeneficiaryForUser(user.email, user.name, user.phone, user.address) : undefined;
  const requests = beneficiary ? getRequestsForBeneficiary(beneficiary.id) : [];
  const distributions = beneficiary ? getDistributionsForBeneficiary(beneficiary.id) : [];

  return (
    <div className="page-shell">
      <PageHeader title="Assistance Records" description="View your complete assistance history" />
      <section className="page-section">
        <SectionTitle title="Assistance Requests" />
        <DataTable columns={[
          { key: 'type', label: 'Type' },
          { key: 'description', label: 'Description' },
          { key: 'createdAt', label: 'Date', render: (r) => new Date(r.createdAt).toLocaleDateString() },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        ]} data={requests} />
      </section>
      <section className="page-section">
        <SectionTitle title="Relief Distributions" />
        <DataTable columns={[
          { key: 'items', label: 'Items Received' },
          { key: 'quantity', label: 'Qty' },
          { key: 'scheduledAt', label: 'Date', render: (d) => new Date(d.scheduledAt).toLocaleDateString() },
          { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
        ]} data={distributions} />
      </section>
    </div>
  );
}
