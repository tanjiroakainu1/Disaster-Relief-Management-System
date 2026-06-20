import DashboardCard from '../../../components/common/DashboardCard';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import PageHeader from '../../../components/common/PageHeader';
import SectionTitle from '../../../components/common/SectionTitle';
import QuickActionGrid from '../../../components/common/QuickActionGrid';
import { BeneficiaryDashboardCharts } from '../../../components/charts';
import { useAuth } from '../../../context/AuthContext';
import {
  getBeneficiaryForUser, getRequestsForBeneficiary,
  getDistributionsForBeneficiary, getNotificationsForUser, getEvacuationCenters,
} from '../../../data';
import { useLiveData } from '../../../hooks/useLiveData';

export default function BeneficiaryDashboard() {
  const { user } = useAuth();
  const beneficiary = user ? getBeneficiaryForUser(user.email, user.name, user.phone, user.address) : undefined;

  const [requests] = useLiveData(
    () => (beneficiary ? getRequestsForBeneficiary(beneficiary.id) : []),
    [beneficiary?.id]
  );
  const [distributions] = useLiveData(
    () => (beneficiary ? getDistributionsForBeneficiary(beneficiary.id) : []),
    [beneficiary?.id]
  );
  const [notifications] = useLiveData(
    () => (user ? getNotificationsForUser(user.email, user.role) : []),
    [user?.email, user?.role]
  );
  const [centers] = useLiveData(getEvacuationCenters);
  const center = beneficiary?.evacuationCenterId ? centers.find((c) => c.id === beneficiary.evacuationCenterId) : undefined;

  const stats = [
    { id: '1', label: 'Assistance Requests', value: requests.length, change: `${requests.filter((r) => r.status === 'pending').length} pending`, trend: 'neutral' as const },
    { id: '2', label: 'Distributions', value: distributions.length, change: `${distributions.filter((d) => d.status === 'scheduled').length} upcoming`, trend: 'up' as const },
    { id: '3', label: 'Notifications', value: notifications.filter((n) => !n.read).length, change: 'Unread alerts', trend: 'neutral' as const },
    { id: '4', label: 'Evacuation Center', value: center?.name ?? 'Not assigned', change: center ? `${center.occupancy}/${center.capacity} occupancy` : 'N/A', trend: 'neutral' as const },
  ];

  const quickActions = [
    { label: 'Request Assistance', path: '/beneficiary/assistance-requests', color: 'qa-emerald' },
    { label: 'View Status', path: '/beneficiary/assistance-status', color: 'qa-teal' },
    { label: 'Notifications', path: '/beneficiary/notifications', color: 'qa-cyan' },
    { label: 'Update Profile', path: '/beneficiary/profile', color: 'qa-sky' },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="My Dashboard" description={`Welcome, ${user?.name ?? 'Resident'}`} />
      <div className="stat-grid">{stats.map((stat, i) => <DashboardCard key={stat.id} stat={stat} index={i} />)}</div>

      <section className="page-section">
        <BeneficiaryDashboardCharts
          requests={requests}
          distributions={distributions}
          notifications={notifications}
          center={center}
        />
      </section>

      <section className="page-section"><SectionTitle title="Quick Actions" /><QuickActionGrid actions={quickActions} /></section>
      <section className="page-section">
        <SectionTitle title="Recent Assistance Requests" />
        <DataTable columns={[
          { key: 'type', label: 'Type' },
          { key: 'description', label: 'Description' },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        ]} data={requests} />
      </section>
    </div>
  );
}
