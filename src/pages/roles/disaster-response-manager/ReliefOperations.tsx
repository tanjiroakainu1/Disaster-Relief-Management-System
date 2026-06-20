import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { getReliefOperations, addReliefOperation, updateReliefOperation, getIncidents, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import Button from '../../../components/common/Button';
import ModalFooter from '../../../components/common/ModalFooter';

export default function ReliefOperations() {
  const { user } = useAuth();
  const [operations, refresh] = useLiveData(getReliefOperations);
  const [showModal, setShowModal] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const incidents = getIncidents();
  const [form, setForm] = useState({ title: '', incidentId: incidents[0]?.id ?? '', lead: user?.name ?? '', startDate: new Date().toISOString().slice(0, 10) });


  const handleCreate = () => {
    if (!form.title) { setAlert({ type: 'error', message: 'Title required' }); return; }
    addReliefOperation({ ...form, status: 'planning', progress: 0 });
    addAuditLog('Operation Created', user?.email ?? 'manager', form.title);
    refresh();
    setShowModal(false);
    setAlert({ type: 'success', message: 'Relief operation created' });
  };

  const handleActivate = (id: string) => {
    updateReliefOperation(id, { status: 'active' });
    refresh();
    setAlert({ type: 'success', message: 'Operation activated' });
  };

  const handleComplete = (id: string) => {
    updateReliefOperation(id, { status: 'completed', progress: 100 });
    refresh();
    setAlert({ type: 'success', message: 'Operation completed' });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Relief Operations" description="Coordinate and manage relief operations" actions={<Button icon="plus" onClick={() => setShowModal(true)}>New Operation</Button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'title', label: 'Operation' },
          { key: 'lead', label: 'Lead' },
          { key: 'progress', label: 'Progress', render: (o) => `${o.progress}%` },
          { key: 'status', label: 'Status', render: (o) => <StatusBadge status={o.status} /> },
        ]}
        data={operations}
        actions={(o) => (
          <div className="btn-actions">
            {o.status === 'planning' && <Button variant="link-primary" className="" onClick={() => handleActivate(o.id)}>Activate</Button>}
            {o.status === 'active' && <Button variant="link-primary" className="" onClick={() => handleComplete(o.id)}>Complete</Button>}
          </div>
        )}
      />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Relief Operation">
        <div className="space-y-4">
          <div><label className="label">Title</label><input className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div><label className="label">Incident</label><select className="input-field" value={form.incidentId} onChange={(e) => setForm({ ...form, incidentId: e.target.value })}>{incidents.map((i) => <option key={i.id} value={i.id}>{i.title}</option>)}</select></div>
          <div><label className="label">Lead</label><input className="input-field" value={form.lead} onChange={(e) => setForm({ ...form, lead: e.target.value })} /></div>
          <div><label className="label">Start Date</label><input className="input-field" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></div>
          <ModalFooter onCancel={() => setShowModal(false)} onConfirm={handleCreate} confirmLabel="Create" />
        </div>
      </Modal>
    </div>
  );
}
