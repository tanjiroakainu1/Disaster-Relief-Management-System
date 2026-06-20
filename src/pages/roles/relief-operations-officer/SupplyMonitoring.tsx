import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import SectionTitle from '../../../components/common/SectionTitle';
import StatMiniCard from '../../../components/common/StatMiniCard';
import { getInventory } from '../../../data';

export default function SupplyMonitoring() {
  const inventory = getInventory();
  const lowStock = inventory.filter((i) => i.quantity < i.minStock);
  const adequate = inventory.filter((i) => i.quantity >= i.minStock);

  return (
    <div className="page-shell">
      <PageHeader title="Supply Monitoring" description="Monitor supply availability and stock levels" />
      <div className="stat-mini-grid">
        <StatMiniCard value={adequate.length} label="Adequate Stock" tone="emerald" />
        <StatMiniCard value={lowStock.length} label="Low Stock" tone="amber" />
        <StatMiniCard value={inventory.length} label="Total Items" tone="slate" />
      </div>
      {lowStock.length > 0 && (
        <section className="page-section">
          <SectionTitle title="Low Stock Items" />
          <DataTable columns={[
            { key: 'name', label: 'Item' },
            { key: 'quantity', label: 'Current Stock' },
            { key: 'minStock', label: 'Minimum Required' },
            { key: 'location', label: 'Location' },
          ]} data={lowStock} />
        </section>
      )}
      <section className="page-section">
        <SectionTitle title="All Supplies" />
        <DataTable columns={[
          { key: 'name', label: 'Item' },
          { key: 'category', label: 'Category' },
          { key: 'quantity', label: 'Stock' },
          { key: 'unit', label: 'Unit' },
          { key: 'status', label: 'Availability', render: (i) => <StatusBadge status={i.quantity >= i.minStock ? 'available' : 'pending'} /> },
        ]} data={inventory} />
      </section>
    </div>
  );
}
