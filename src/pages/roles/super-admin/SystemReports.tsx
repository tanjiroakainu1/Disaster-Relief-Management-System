import PageHeader from '../../../components/common/PageHeader';
import SectionTitle from '../../../components/common/SectionTitle';
import DashboardCard from '../../../components/common/DashboardCard';
import Button from '../../../components/common/Button';
import { SuperAdminDashboardCharts } from '../../../components/charts';
import {
  getIncidents, getEvacuationCenters, getInventory, getBeneficiaries,
  getDistributions, getDonations, getAssistanceRequests, getUsers, getAuditLogs,
} from '../../../data';
import { useLiveData } from '../../../hooks/useLiveData';

export default function SystemReports() {
  const [incidents] = useLiveData(getIncidents);
  const [centers] = useLiveData(getEvacuationCenters);
  const [inventory] = useLiveData(getInventory);
  const [beneficiaries] = useLiveData(getBeneficiaries);
  const [distributions] = useLiveData(getDistributions);
  const [donations] = useLiveData(getDonations);
  const [requests] = useLiveData(getAssistanceRequests);
  const [users] = useLiveData(getUsers);
  const [auditLogs] = useLiveData(getAuditLogs);

  const stats = [
    { id: '1', label: 'Total Incidents', value: incidents.length, change: `${incidents.filter((i) => i.status === 'active').length} active`, trend: 'neutral' as const },
    { id: '2', label: 'Affected Population', value: incidents.reduce((s, i) => s + i.affectedPopulation, 0).toLocaleString(), change: 'Across all incidents', trend: 'up' as const },
    { id: '3', label: 'Evacuation Occupancy', value: centers.length ? `${Math.round(centers.reduce((s, c) => s + (c.occupancy / c.capacity) * 100, 0) / centers.length)}%` : '0%', change: `${centers.reduce((s, c) => s + c.occupancy, 0)} total`, trend: 'neutral' as const },
    { id: '4', label: 'Relief Items', value: inventory.reduce((s, i) => s + i.quantity, 0).toLocaleString(), change: `${inventory.filter((i) => i.quantity < i.minStock).length} low stock`, trend: 'down' as const },
    { id: '5', label: 'Beneficiaries', value: beneficiaries.length, change: `${beneficiaries.filter((b) => b.eligibility === 'eligible').length} eligible`, trend: 'up' as const },
    { id: '6', label: 'Distributions', value: distributions.length, change: `${distributions.filter((d) => d.status === 'distributed').length} completed`, trend: 'up' as const },
    { id: '7', label: 'Donations', value: donations.length, change: `${donations.filter((d) => d.status === 'received').length} received`, trend: 'up' as const },
    { id: '8', label: 'Assistance Requests', value: requests.length, change: `${requests.filter((r) => r.status === 'pending').length} pending`, trend: 'neutral' as const },
  ];

  const handleExport = () => {
    const report = { generatedAt: new Date().toISOString(), stats, incidents, centers, inventory, beneficiaries, distributions };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `drms_report_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-shell">
      <PageHeader title="System Reports" description="Generate system-wide reports and analytics" actions={<Button icon="download" onClick={handleExport}>Export Report</Button>} />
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
          compact
        />
      </section>

      <section className="page-section">
        <SectionTitle title="Report Summary" />
        <div className="report-summary">
          <p>This report covers {incidents.length} disaster incidents affecting {incidents.reduce((s, i) => s + i.affectedPopulation, 0).toLocaleString()} people across {centers.length} evacuation centers.</p>
          <p className="mt-3">Relief operations have processed {distributions.filter((d) => d.status === 'distributed').length} distributions to {beneficiaries.length} registered beneficiaries, with {donations.length} donation records tracked.</p>
          <p className="mt-3">{requests.filter((r) => r.status === 'pending').length} assistance requests are currently pending review.</p>
        </div>
      </section>
    </div>
  );
}
