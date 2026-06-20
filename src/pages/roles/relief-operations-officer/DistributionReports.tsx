import PageHeader from '../../../components/common/PageHeader';
import SectionTitle from '../../../components/common/SectionTitle';
import DashboardCard from '../../../components/common/DashboardCard';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import { getDistributions, getDonations, getInventory, getBeneficiaries } from '../../../data';
import Button from '../../../components/common/Button';

export default function DistributionReports() {
  const distributions = getDistributions();
  const donations = getDonations();
  const inventory = getInventory();
  const beneficiaries = getBeneficiaries();

  const stats = [
    { id: '1', label: 'Total Distributions', value: distributions.length, change: `${distributions.filter((d) => d.status === 'distributed').length} completed`, trend: 'up' as const },
    { id: '2', label: 'Scheduled', value: distributions.filter((d) => d.status === 'scheduled').length, change: 'Upcoming', trend: 'neutral' as const },
    { id: '3', label: 'Beneficiaries Served', value: new Set(distributions.filter((d) => d.status === 'distributed').map((d) => d.beneficiaryId)).size, change: `${beneficiaries.length} registered`, trend: 'up' as const },
    { id: '4', label: 'Donations Received', value: donations.filter((d) => d.status !== 'pending').length, change: `${inventory.length} inventory items`, trend: 'up' as const },
  ];

  const handleExport = () => {
    const report = { generatedAt: new Date().toISOString(), distributions, donations, inventory };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `distribution_report_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Distribution Reports" description="Generate relief distribution reports" actions={<Button icon="plus" onClick={handleExport}>Export Report</Button>} />
      <div className="stat-grid">{stats.map((stat, i) => <DashboardCard key={stat.id} stat={stat} index={i} />)}</div>
      <section className="page-section">
        <SectionTitle title="Distribution History" />
        <DataTable columns={[
          { key: 'beneficiaryName', label: 'Beneficiary' },
          { key: 'items', label: 'Items' },
          { key: 'scheduledAt', label: 'Date', render: (d) => new Date(d.scheduledAt).toLocaleDateString() },
          { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
        ]} data={distributions} />
      </section>
    </div>
  );
}
