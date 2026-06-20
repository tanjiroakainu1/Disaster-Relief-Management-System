import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { getDonations, addDonation, updateDonation, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import Button from '../../../components/common/Button';
import ModalFooter from '../../../components/common/ModalFooter';

export default function TrackDonations() {
  const { user } = useAuth();
  const [donations, refresh] = useLiveData(getDonations);
  const [showModal, setShowModal] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [form, setForm] = useState({ donor: '', item: '', quantity: 0, unit: 'boxes' });


  const handleAdd = () => {
    if (!form.donor || !form.item) { setAlert({ type: 'error', message: 'Donor and item required' }); return; }
    addDonation({ ...form, receivedAt: new Date().toISOString(), status: 'pending' });
    addAuditLog('Donation Recorded', user?.email ?? 'officer', `${form.donor} - ${form.item}`);
    refresh();
    setShowModal(false);
    setAlert({ type: 'success', message: 'Donation recorded' });
  };

  const handleStatusChange = (id: string, status: 'received' | 'allocated') => {
    updateDonation(id, { status });
    refresh();
    setAlert({ type: 'success', message: `Donation marked as ${status}` });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Track Donations" description="Record and track donated resources" actions={<Button icon="plus" onClick={() => setShowModal(true)}>Record Donation</Button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'donor', label: 'Donor' },
          { key: 'item', label: 'Item' },
          { key: 'quantity', label: 'Qty' },
          { key: 'receivedAt', label: 'Date', render: (d) => new Date(d.receivedAt).toLocaleDateString() },
          { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
        ]}
        data={donations}
        actions={(d) => (
          <div className="btn-actions">
            {d.status === 'pending' && <Button variant="link-primary" className="" onClick={() => handleStatusChange(d.id, 'received')}>Receive</Button>}
            {d.status === 'received' && <Button variant="link-primary" className="" onClick={() => handleStatusChange(d.id, 'allocated')}>Allocate</Button>}
          </div>
        )}
      />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Record Donation">
        <div className="space-y-4">
          <div><label className="label">Donor</label><input className="input-field" value={form.donor} onChange={(e) => setForm({ ...form, donor: e.target.value })} /></div>
          <div><label className="label">Item</label><input className="input-field" value={form.item} onChange={(e) => setForm({ ...form, item: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Quantity</label><input className="input-field" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} /></div>
            <div><label className="label">Unit</label><input className="input-field" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} /></div>
          </div>
          <ModalFooter onCancel={() => setShowModal(false)} onConfirm={handleAdd} confirmLabel="Record" />
        </div>
      </Modal>
    </div>
  );
}
