import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import { useAuth } from '../../../context/AuthContext';
import { getBeneficiaryForUser, getDistributionsForBeneficiary, getEvacuationCenters } from '../../../data';

export default function DistributionSchedules() {
  const { user } = useAuth();
  const beneficiary = user ? getBeneficiaryForUser(user.email, user.name, user.phone, user.address) : undefined;
  const distributions = beneficiary ? getDistributionsForBeneficiary(beneficiary.id) : [];
  const centers = getEvacuationCenters();

  return (
    <div className="page-shell">
      <PageHeader title="Distribution Schedules" description="View upcoming relief distribution schedules" />
      <DataTable
        columns={[
          { key: 'items', label: 'Relief Items' },
          { key: 'quantity', label: 'Quantity' },
          { key: 'scheduledAt', label: 'Schedule', render: (d) => new Date(d.scheduledAt).toLocaleString() },
          { key: 'centerId', label: 'Location', render: (d) => centers.find((c) => c.id === d.centerId)?.name ?? 'TBD' },
          { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
        ]}
        data={distributions}
      />
    </div>
  );
}
