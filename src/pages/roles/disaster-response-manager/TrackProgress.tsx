import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import ProgressBar from '../../../components/common/ProgressBar';
import { getReliefOperations, updateReliefOperation, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import Button from '../../../components/common/Button';

export default function TrackProgress() {
  const { user } = useAuth();
  const [operations, refresh] = useLiveData(getReliefOperations);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleProgressUpdate = (id: string, progress: number) => {
    updateReliefOperation(id, { progress: Math.min(100, Math.max(0, progress)) });
    addAuditLog('Progress Updated', user?.email ?? 'manager', `Operation ${id} progress: ${progress}%`);
    refresh();
    setAlert({ type: 'success', message: `Progress updated to ${progress}%` });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Track Progress" description="Monitor disaster response progress" />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <section className="page-section">
        <DataTable
          columns={[
            { key: 'title', label: 'Operation' },
            { key: 'lead', label: 'Lead' },
            { key: 'startDate', label: 'Started' },
            { key: 'progress', label: 'Progress', render: (o) => (
              <div className="min-w-[140px]">
                <ProgressBar value={o.progress} showPercent />
              </div>
            )},
            { key: 'status', label: 'Status', render: (o) => <StatusBadge status={o.status} /> },
          ]}
          data={operations}
          actions={(o) => o.status === 'active' ? (
            <div className="btn-actions">
              <Button variant="link-primary" className="" onClick={() => handleProgressUpdate(o.id, o.progress + 10)}>+10%</Button>
              <Button variant="link-primary" className="" onClick={() => handleProgressUpdate(o.id, o.progress + 25)}>+25%</Button>
            </div>
          ) : null}
        />
      </section>
    </div>
  );
}
