import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { getBeneficiaries, addBeneficiary, updateBeneficiary, getEvacuationCenters, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import type { Beneficiary } from '../../../types';
import Button from '../../../components/common/Button';
import ModalFooter from '../../../components/common/ModalFooter';

export default function ManageBeneficiaries() {
  const { user } = useAuth();
  const [beneficiaries, refresh] = useLiveData(getBeneficiaries);
  const [showModal, setShowModal] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const centers = getEvacuationCenters();
  const [form, setForm] = useState({ name: '', email: '', phone: '', householdSize: 1, address: '', evacuationCenterId: '' });


  const handleAdd = () => {
    if (!form.name || !form.email) { setAlert({ type: 'error', message: 'Name and email required' }); return; }
    addBeneficiary({ ...form, eligibility: 'pending', evacuationCenterId: form.evacuationCenterId || undefined });
    addAuditLog('Beneficiary Added', user?.email ?? 'officer', form.name);
    refresh();
    setShowModal(false);
    setAlert({ type: 'success', message: 'Beneficiary registered' });
  };

  const handleEligibility = (id: string, eligibility: Beneficiary['eligibility']) => {
    updateBeneficiary(id, { eligibility });
    refresh();
    setAlert({ type: 'success', message: `Eligibility updated to ${eligibility}` });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Manage Beneficiaries" description="Register and manage beneficiary lists" actions={<Button icon="plus" onClick={() => setShowModal(true)}>Add Beneficiary</Button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'householdSize', label: 'Household' },
          { key: 'eligibility', label: 'Eligibility', render: (b) => <StatusBadge status={b.eligibility} /> },
        ]}
        data={beneficiaries}
        actions={(b) => (
          <div className="btn-actions">
            {b.eligibility === 'pending' && <Button variant="link-primary" className="" onClick={() => handleEligibility(b.id, 'eligible')}>Approve</Button>}
            {b.eligibility === 'pending' && <Button variant="link-danger" className="" onClick={() => handleEligibility(b.id, 'ineligible')}>Reject</Button>}
          </div>
        )}
      />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Register Beneficiary">
        <div className="space-y-4">
          <div><label className="label">Name</label><input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label">Email</label><input className="input-field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><label className="label">Phone</label><input className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div><label className="label">Household Size</label><input className="input-field" type="number" value={form.householdSize} onChange={(e) => setForm({ ...form, householdSize: Number(e.target.value) })} /></div>
          <div><label className="label">Address</label><input className="input-field" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
          <div><label className="label">Evacuation Center</label><select className="input-field" value={form.evacuationCenterId} onChange={(e) => setForm({ ...form, evacuationCenterId: e.target.value })}><option value="">None</option>{centers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <ModalFooter onCancel={() => setShowModal(false)} onConfirm={handleAdd} confirmLabel="Register" />
        </div>
      </Modal>
    </div>
  );
}
