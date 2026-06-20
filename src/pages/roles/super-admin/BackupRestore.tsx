import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { getBackups, addBackup, exportAllData, restoreFromBackup, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import Button from '../../../components/common/Button';

export default function BackupRestore() {
  const { user } = useAuth();
  const [backups, refresh] = useLiveData(getBackups);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleBackup = () => {
    const data = exportAllData();
    addBackup();
    addAuditLog('Backup Created', user?.email ?? 'admin', 'System data backup completed');
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `drms_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    refresh();
    setAlert({ type: 'success', message: 'Backup created and downloaded' });
  };

  const handleRestore = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (restoreFromBackup(reader.result as string)) {
          addAuditLog('Data Restored', user?.email ?? 'admin', `Restored from ${file.name}`);
          setAlert({ type: 'success', message: 'Data restored successfully. Refresh pages to see changes.' });
        } else {
          setAlert({ type: 'error', message: 'Failed to restore backup file' });
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Backup & Restore"
        description="Backup and restore system data"
        actions={
          <div className="btn-group">
            <Button icon="save" onClick={handleBackup}>Create Backup</Button>
            <Button variant="secondary" onClick={handleRestore}>Restore Backup</Button>
          </div>
        }
      />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <section className="page-section">
        <DataTable
        columns={[
          { key: 'filename', label: 'Filename' },
          { key: 'createdAt', label: 'Date', render: (b) => new Date(b.createdAt).toLocaleString() },
          { key: 'size', label: 'Size' },
          { key: 'status', label: 'Status', render: (b) => <StatusBadge status={b.status} /> },
        ]}
        data={backups}
        />
      </section>
    </div>
  );
}
