import DashboardCard from '../../../components/common/DashboardCard';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import PageHeader from '../../../components/common/PageHeader';
import SectionTitle from '../../../components/common/SectionTitle';
import QuickActionGrid from '../../../components/common/QuickActionGrid';
import { DisasterResponseManagerDashboardCharts } from '../../../components/charts';
import {
  getIncidents, getEvacuationCenters, getReliefOperations,
  getResponseTeams, getResourceApprovals,
} from '../../../data';
import { useLiveData } from '../../../hooks/useLiveData';

export default function DisasterResponseManagerDashboard() {
  const [incidents] = useLiveData(getIncidents);
  const [centers] = useLiveData(getEvacuationCenters);
  const [operations] = useLiveData(getReliefOperations);
  const [teams] = useLiveData(getResponseTeams);
  const [approvals] = useLiveData(getResourceApprovals);

  const stats = [
    { id: '1', label: 'Active Incidents', value: incidents.filter((i) => i.status === 'active').length, change: `${incidents.length} total`, trend: 'neutral' as const },
    { id: '2', label: 'Relief Operations', value: operations.filter((o) => o.status === 'active').length, change: `${operations.length} total`, trend: 'up' as const },
    { id: '3', label: 'Evacuation Centers', value: centers.length, change: `${centers.filter((c) => c.status === 'full').length} at capacity`, trend: 'neutral' as const },
    { id: '4', label: 'Pending Approvals', value: approvals.filter((a) => a.status === 'pending').length, change: `${teams.filter((t) => t.status === 'deployed').length} teams deployed`, trend: 'up' as const },
  ];

  const quickActions = [
    { label: 'Manage Incidents', path: '/disaster-response-manager/incidents', color: 'qa-emerald' },
    { label: 'Evacuation Centers', path: '/disaster-response-manager/evacuation-centers', color: 'qa-teal' },
    { label: 'Approve Resources', path: '/disaster-response-manager/approve-resources', color: 'qa-cyan' },
    { label: 'Assign Teams', path: '/disaster-response-manager/assign-teams', color: 'qa-sky' },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="Response Manager Dashboard" description="Coordinate disaster response and relief operations" />
      <div className="stat-grid">{stats.map((stat, i) => <DashboardCard key={stat.id} stat={stat} index={i} />)}</div>

      <section className="page-section">
        <DisasterResponseManagerDashboardCharts
          incidents={incidents}
          centers={centers}
          operations={operations}
          teams={teams}
          approvals={approvals}
        />
      </section>

      <section className="page-section"><SectionTitle title="Quick Actions" /><QuickActionGrid actions={quickActions} /></section>
      <section className="page-section">
        <SectionTitle title="Disaster Incidents" />
        <DataTable columns={[{ key: 'title', label: 'Incident' }, { key: 'location', label: 'Location' }, { key: 'affectedPopulation', label: 'Affected' }, { key: 'status', label: 'Status', render: (i) => <StatusBadge status={i.status} /> }]} data={incidents} />
      </section>
      <section className="page-section">
        <SectionTitle title="Relief Operations Progress" />
        <DataTable columns={[{ key: 'title', label: 'Operation' }, { key: 'lead', label: 'Lead' }, { key: 'progress', label: 'Progress', render: (o) => `${o.progress}%` }, { key: 'status', label: 'Status', render: (o) => <StatusBadge status={o.status} /> }]} data={operations} />
      </section>
    </div>
  );
}
