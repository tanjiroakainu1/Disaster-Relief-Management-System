import PageHeader from '../../../components/common/PageHeader';
import SectionTitle from '../../../components/common/SectionTitle';
import DashboardCard from '../../../components/common/DashboardCard';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import { getIncidents, getReliefOperations, getEvacuationCenters, getResponseTeams } from '../../../data';
import Button from '../../../components/common/Button';

export default function OperationalReports() {
  const incidents = getIncidents();
  const operations = getReliefOperations();
  const centers = getEvacuationCenters();
  const teams = getResponseTeams();

  const stats = [
    { id: '1', label: 'Active Incidents', value: incidents.filter((i) => i.status === 'active').length, change: `${incidents.length} total`, trend: 'neutral' as const },
    { id: '2', label: 'Operations Active', value: operations.filter((o) => o.status === 'active').length, change: `Avg ${Math.round(operations.reduce((s, o) => s + o.progress, 0) / operations.length)}% progress`, trend: 'up' as const },
    { id: '3', label: 'Center Occupancy', value: `${Math.round(centers.reduce((s, c) => s + c.occupancy, 0) / centers.reduce((s, c) => s + c.capacity, 0) * 100)}%`, change: `${centers.reduce((s, c) => s + c.occupancy, 0)} people`, trend: 'neutral' as const },
    { id: '4', label: 'Teams Deployed', value: teams.filter((t) => t.status === 'deployed').length, change: `${teams.filter((t) => t.status === 'available').length} available`, trend: 'up' as const },
  ];

  const handleExport = () => {
    const report = { generatedAt: new Date().toISOString(), incidents, operations, centers, teams };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `operational_report_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Operational Reports" description="Generate disaster response operational reports" actions={<Button icon="plus" onClick={handleExport}>Export Report</Button>} />
      <div className="stat-grid">{stats.map((stat, i) => <DashboardCard key={stat.id} stat={stat} index={i} />)}</div>
      <section className="page-section">
        <SectionTitle title="Incident Summary" />
        <DataTable columns={[{ key: 'title', label: 'Incident' }, { key: 'affectedPopulation', label: 'Affected' }, { key: 'status', label: 'Status', render: (i) => <StatusBadge status={i.status} /> }]} data={incidents} />
      </section>
    </div>
  );
}
