import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { getEvacuationCenters, updateEvacuationCenter, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import Button from '../../../components/common/Button';

export default function EvacuationCenters() {
  const { user } = useAuth();
  const [centers, refresh] = useLiveData(getEvacuationCenters);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);


  const handleUpdateOccupancy = (id: string, delta: number) => {
    const center = centers.find((c) => c.id === id);
    if (!center) return;
    const newOccupancy = Math.max(0, Math.min(center.capacity, center.occupancy + delta));
    const status = newOccupancy >= center.capacity ? 'full' : newOccupancy === 0 ? 'closed' : 'open';
    updateEvacuationCenter(id, { occupancy: newOccupancy, status });
    addAuditLog('Center Updated', user?.email ?? 'manager', `${center.name} occupancy: ${newOccupancy}`);
    refresh();
    setAlert({ type: 'success', message: `Occupancy updated to ${newOccupancy}/${center.capacity}` });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Evacuation Centers" description="Monitor and manage evacuation center capacity" />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'name', label: 'Center' },
          { key: 'location', label: 'Location' },
          { key: 'occupancy', label: 'Occupancy', render: (c) => `${c.occupancy}/${c.capacity}` },
          { key: 'manager', label: 'Manager' },
          { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
        ]}
        data={centers}
        actions={(c) => (
          <div className="btn-actions">
            <Button variant="link-primary" className="" onClick={() => handleUpdateOccupancy(c.id, 10)}>+10</Button>
            <Button variant="link-danger" className="" onClick={() => handleUpdateOccupancy(c.id, -10)}>-10</Button>
          </div>
        )}
      />
    </div>
  );
}
