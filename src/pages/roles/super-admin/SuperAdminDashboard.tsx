import DashboardCard from '../../../components/common/DashboardCard';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import PageHeader from '../../../components/common/PageHeader';
import SectionTitle from '../../../components/common/SectionTitle';
import QuickActionGrid from '../../../components/common/QuickActionGrid';
import { SuperAdminDashboardCharts } from '../../../components/charts';
import {
  getUsers, getIncidents, getAuditLogs, getEvacuationCenters,
  getInventory, getBeneficiaries, getDistributions,
} from '../../../data';
import { useLiveData } from '../../../hooks/useLiveData';

export default function SuperAdminDashboard() {
  const [users] = useLiveData(getUsers);
  const [incidents] = useLiveData(getIncidents);
  const [auditLogs] = useLiveData(getAuditLogs);
  const [centers] = useLiveData(getEvacuationCenters);
  const [inventory] = useLiveData(getInventory);
  const [beneficiaries] = useLiveData(getBeneficiaries);
  const [distributions] = useLiveData(getDistributions);

  const stats = [
    { id: '1', label: 'Total Users', value: users.length, change: `${users.length} registered`, trend: 'up' as const },
    { id: '2', label: 'Active Incidents', value: incidents.filter((i) => i.status === 'active').length, change: `${incidents.length} total`, trend: 'neutral' as const },
    { id: '3', label: 'Evacuation Centers', value: centers.length, change: `${centers.reduce((s, c) => s + c.occupancy, 0)} occupants`, trend: 'up' as const },
    { id: '4', label: 'Beneficiaries', value: beneficiaries.length, change: `${distributions.length} distributions`, trend: 'up' as const },
  ];

  const quickActions = [
    { label: 'Manage Users', path: '/super-admin/users', color: 'qa-emerald' },
    { label: 'Disaster Categories', path: '/super-admin/categories', color: 'qa-teal' },
    { label: 'System Reports', path: '/super-admin/reports', color: 'qa-cyan' },
    { label: 'Backup Data', path: '/super-admin/backup', color: 'qa-sky' },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="Super Admin Dashboard" description="Full system overview and administration" />
      <div className="stat-grid">
        {stats.map((stat, i) => <DashboardCard key={stat.id} stat={stat} index={i} />)}
      </div>

      <section className="page-section">
        <SuperAdminDashboardCharts
          users={users}
          incidents={incidents}
          centers={centers}
          inventory={inventory}
          beneficiaries={beneficiaries}
          distributions={distributions}
          auditLogs={auditLogs}
        />
      </section>

      <section className="page-section">
        <SectionTitle title="Quick Actions" />
        <QuickActionGrid actions={quickActions} />
      </section>
      <section className="page-section">
        <SectionTitle title="Disaster Incidents" />
        <DataTable
          columns={[
            { key: 'title', label: 'Incident' },
            { key: 'location', label: 'Location' },
            { key: 'severity', label: 'Severity', render: (i) => <StatusBadge status={i.severity} /> },
            { key: 'status', label: 'Status', render: (i) => <StatusBadge status={i.status} /> },
          ]}
          data={incidents}
        />
      </section>
      <section className="page-section">
        <SectionTitle title="Relief Inventory" />
        <DataTable
          columns={[
            { key: 'name', label: 'Item' },
            { key: 'quantity', label: 'Stock' },
            { key: 'unit', label: 'Unit' },
            { key: 'location', label: 'Location' },
          ]}
          data={inventory}
        />
      </section>
      <section className="page-section">
        <SectionTitle title="System Activity" />
        <DataTable
          columns={[
            { key: 'action', label: 'Action' },
            { key: 'user', label: 'User' },
            { key: 'timestamp', label: 'Timestamp', render: (l) => new Date(l.timestamp).toLocaleString() },
            { key: 'details', label: 'Details' },
          ]}
          data={auditLogs}
        />
      </section>
    </div>
  );
}
