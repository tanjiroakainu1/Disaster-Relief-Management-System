import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { getDistributions, updateDistribution } from '../../../data';
import { useLiveData } from '../../../hooks/useLiveData';
import Button from '../../../components/common/Button';

export default function DistributionRecords() {
  const [distributions, refresh] = useLiveData(getDistributions);
  const [filter, setFilter] = useState<string>('all');
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const filtered = filter === 'all' ? distributions : distributions.filter((d) => d.status === filter);

  const handleCancel = (id: string) => {
    if (confirm('Cancel this distribution?')) {
      updateDistribution(id, { status: 'cancelled' });
      refresh();
      setAlert({ type: 'success', message: 'Distribution cancelled' });
    }
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Distribution Records"
        description="View and update distribution history"
        actions={
          <select className="input-field !w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="scheduled">Scheduled</option>
            <option value="distributed">Distributed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        }
      />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'beneficiaryName', label: 'Beneficiary' },
          { key: 'items', label: 'Items' },
          { key: 'scheduledAt', label: 'Date', render: (d) => new Date(d.scheduledAt).toLocaleString() },
          { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
        ]}
        data={filtered}
        actions={(d) => d.status === 'scheduled' ? (
          <Button variant="link-danger" className="" onClick={() => handleCancel(d.id)}>Cancel</Button>
        ) : null}
      />
    </div>
  );
}
