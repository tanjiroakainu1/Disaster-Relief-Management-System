import DashboardCard from '../../../components/common/DashboardCard';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import PageHeader from '../../../components/common/PageHeader';
import SectionTitle from '../../../components/common/SectionTitle';
import QuickActionGrid from '../../../components/common/QuickActionGrid';
import { ReliefOperationsOfficerDashboardCharts } from '../../../components/charts';
import { getInventory, getDonations, getDistributions, getBeneficiaries } from '../../../data';
import { useLiveData } from '../../../hooks/useLiveData';

export default function ReliefOperationsOfficerDashboard() {
  const [inventory] = useLiveData(getInventory);
  const [donations] = useLiveData(getDonations);
  const [distributions] = useLiveData(getDistributions);
  const [beneficiaries] = useLiveData(getBeneficiaries);
  const lowStock = inventory.filter((i) => i.quantity < i.minStock);

  const stats = [
    { id: '1', label: 'Inventory Items', value: inventory.length, change: `${lowStock.length} low stock`, trend: lowStock.length > 0 ? 'down' as const : 'up' as const },
    { id: '2', label: 'Total Stock', value: inventory.reduce((s, i) => s + i.quantity, 0).toLocaleString(), change: 'Units in storage', trend: 'neutral' as const },
    { id: '3', label: 'Donations', value: donations.length, change: `${donations.filter((d) => d.status === 'pending').length} pending`, trend: 'up' as const },
    { id: '4', label: 'Distributions', value: distributions.length, change: `${beneficiaries.length} beneficiaries`, trend: 'up' as const },
  ];

  const quickActions = [
    { label: 'Manage Inventory', path: '/relief-operations-officer/inventory', color: 'qa-emerald' },
    { label: 'Record Distribution', path: '/relief-operations-officer/distributions', color: 'qa-teal' },
    { label: 'Track Donations', path: '/relief-operations-officer/donations', color: 'qa-cyan' },
    { label: 'Beneficiaries', path: '/relief-operations-officer/beneficiaries', color: 'qa-sky' },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="Relief Operations Dashboard" description="Manage relief goods inventory and distribution" />
      <div className="stat-grid">{stats.map((stat, i) => <DashboardCard key={stat.id} stat={stat} index={i} />)}</div>

      <section className="page-section">
        <ReliefOperationsOfficerDashboardCharts
          inventory={inventory}
          donations={donations}
          distributions={distributions}
          beneficiaries={beneficiaries}
        />
      </section>

      <section className="page-section"><SectionTitle title="Quick Actions" /><QuickActionGrid actions={quickActions} /></section>
      {lowStock.length > 0 && (
        <section className="page-section">
          <SectionTitle title="Low Stock Alerts" />
          <DataTable columns={[{ key: 'name', label: 'Item' }, { key: 'quantity', label: 'Current' }, { key: 'minStock', label: 'Minimum' }, { key: 'location', label: 'Location' }]} data={lowStock} />
        </section>
      )}
      <section className="page-section">
        <SectionTitle title="Relief Distributions" />
        <DataTable columns={[{ key: 'beneficiaryName', label: 'Beneficiary' }, { key: 'items', label: 'Items' }, { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> }]} data={distributions} />
      </section>
    </div>
  );
}
