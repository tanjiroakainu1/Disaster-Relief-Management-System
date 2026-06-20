import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { getDistributions, addDistribution, updateDistribution, getBeneficiaries, getEvacuationCenters, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import Button from '../../../components/common/Button';
import ModalFooter from '../../../components/common/ModalFooter';

export default function RecordDistributions() {
  const { user } = useAuth();
  const [distributions, refresh] = useLiveData(getDistributions);
  const [showModal, setShowModal] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const beneficiaries = getBeneficiaries();
  const centers = getEvacuationCenters();
  const [form, setForm] = useState({ beneficiaryId: beneficiaries[0]?.id ?? '', items: '', quantity: 1, centerId: centers[0]?.id ?? '', scheduledAt: new Date().toISOString().slice(0, 16) });


  const handleRecord = () => {
    const ben = beneficiaries.find((b) => b.id === form.beneficiaryId);
    if (!ben || !form.items) { setAlert({ type: 'error', message: 'Fill all required fields' }); return; }
    addDistribution({ ...form, beneficiaryName: ben.name, status: 'scheduled' });
    addAuditLog('Distribution Recorded', user?.email ?? 'officer', `Distribution for ${ben.name}`);
    refresh();
    setShowModal(false);
    setAlert({ type: 'success', message: 'Distribution recorded' });
  };

  const handleMarkDistributed = (id: string) => {
    updateDistribution(id, { status: 'distributed' });
    refresh();
    setAlert({ type: 'success', message: 'Marked as distributed' });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Record Distributions" description="Schedule and record relief distributions" actions={<Button icon="plus" onClick={() => setShowModal(true)}>New Distribution</Button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'beneficiaryName', label: 'Beneficiary' },
          { key: 'items', label: 'Items' },
          { key: 'quantity', label: 'Qty' },
          { key: 'scheduledAt', label: 'Scheduled', render: (d) => new Date(d.scheduledAt).toLocaleString() },
          { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
        ]}
        data={distributions}
        actions={(d) => d.status === 'scheduled' ? (
          <Button variant="link-primary" className="" onClick={() => handleMarkDistributed(d.id)}>Mark Distributed</Button>
        ) : null}
      />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Record Distribution">
        <div className="space-y-4">
          <div><label className="label">Beneficiary</label><select className="input-field" value={form.beneficiaryId} onChange={(e) => setForm({ ...form, beneficiaryId: e.target.value })}>{beneficiaries.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
          <div><label className="label">Items</label><input className="input-field" value={form.items} onChange={(e) => setForm({ ...form, items: e.target.value })} placeholder="Rice, Water, Blankets" /></div>
          <div><label className="label">Quantity</label><input className="input-field" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} /></div>
          <div><label className="label">Evacuation Center</label><select className="input-field" value={form.centerId} onChange={(e) => setForm({ ...form, centerId: e.target.value })}>{centers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div><label className="label">Schedule</label><input className="input-field" type="datetime-local" value={form.scheduledAt} onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })} /></div>
          <ModalFooter onCancel={() => setShowModal(false)} onConfirm={handleRecord} confirmLabel="Record" />
        </div>
      </Modal>
    </div>
  );
}
