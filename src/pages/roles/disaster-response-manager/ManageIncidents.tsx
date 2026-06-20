import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { getIncidents, addIncident, updateIncident, getDisasterCategories, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import type { DisasterIncident } from '../../../types';
import Button from '../../../components/common/Button';
import ModalFooter from '../../../components/common/ModalFooter';

export default function ManageIncidents() {
  const { user } = useAuth();
  const [incidents, refresh] = useLiveData(getIncidents);
  const [showModal, setShowModal] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const categories = getDisasterCategories();
  const [form, setForm] = useState({ title: '', category: categories[0]?.name ?? '', location: '', severity: 'medium' as DisasterIncident['severity'], affectedPopulation: 0, description: '' });


  const handleReport = () => {
    if (!form.title || !form.location) { setAlert({ type: 'error', message: 'Title and location required' }); return; }
    addIncident({ ...form, status: 'reported', reportedAt: new Date().toISOString() });
    addAuditLog('Incident Reported', user?.email ?? 'manager', form.title);
    refresh();
    setShowModal(false);
    setAlert({ type: 'success', message: 'Incident reported successfully' });
  };

  const handleStatusChange = (id: string, status: DisasterIncident['status']) => {
    updateIncident(id, { status });
    addAuditLog('Incident Updated', user?.email ?? 'manager', `Status changed to ${status}`);
    refresh();
    setAlert({ type: 'success', message: `Incident status updated to ${status}` });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Manage Incidents" description="Report and track disaster incidents" actions={<Button icon="plus" onClick={() => setShowModal(true)}>Report Incident</Button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'title', label: 'Incident' },
          { key: 'category', label: 'Category' },
          { key: 'location', label: 'Location' },
          { key: 'severity', label: 'Severity', render: (i) => <StatusBadge status={i.severity} /> },
          { key: 'status', label: 'Status', render: (i) => <StatusBadge status={i.status} /> },
        ]}
        data={incidents}
        actions={(i) => (
          <div className="btn-actions">
            {i.status === 'reported' && <Button variant="link-primary" className="" onClick={() => handleStatusChange(i.id, 'active')}>Activate</Button>}
            {i.status === 'active' && <Button variant="link-primary" className="" onClick={() => handleStatusChange(i.id, 'contained')}>Contain</Button>}
            {i.status === 'contained' && <Button variant="link-primary" className="" onClick={() => handleStatusChange(i.id, 'resolved')}>Resolve</Button>}
          </div>
        )}
      />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Report New Incident">
        <div className="space-y-4">
          <div><label className="label">Title</label><input className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div><label className="label">Category</label><select className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}</select></div>
          <div><label className="label">Location</label><input className="input-field" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
          <div><label className="label">Severity</label><select className="input-field" value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value as DisasterIncident['severity'] })}>{['low', 'medium', 'high', 'critical'].map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
          <div><label className="label">Affected Population</label><input className="input-field" type="number" value={form.affectedPopulation} onChange={(e) => setForm({ ...form, affectedPopulation: Number(e.target.value) })} /></div>
          <div><label className="label">Description</label><textarea className="input-field" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <ModalFooter onCancel={() => setShowModal(false)} onConfirm={handleReport} confirmLabel="Report" />
        </div>
      </Modal>
    </div>
  );
}
