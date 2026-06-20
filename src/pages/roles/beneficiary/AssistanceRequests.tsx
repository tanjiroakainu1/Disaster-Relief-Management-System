import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { useAuth } from '../../../context/AuthContext';
import { getBeneficiaryForUser, getRequestsForBeneficiary, addAssistanceRequest, addAuditLog } from '../../../data';
import { useLiveData } from '../../../hooks/useLiveData';
import Button from '../../../components/common/Button';
import ModalFooter from '../../../components/common/ModalFooter';

export default function AssistanceRequests() {
  const { user } = useAuth();
  const beneficiary = user ? getBeneficiaryForUser(user.email, user.name, user.phone, user.address) : undefined;
  const [requests, refresh] = useLiveData(
    () => (beneficiary ? getRequestsForBeneficiary(beneficiary.id) : []),
    [beneficiary?.id, user?.email]
  );
  const [showModal, setShowModal] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [form, setForm] = useState({ type: 'Food Assistance', description: '' });

  const handleSubmit = () => {
    if (!beneficiary || !form.description) {
      setAlert({ type: 'error', message: beneficiary ? 'Description required' : 'Beneficiary profile not found' });
      return;
    }
    addAssistanceRequest({ beneficiaryId: beneficiary.id, beneficiaryName: beneficiary.name, type: form.type, description: form.description });
    addAuditLog('Assistance Requested', user?.email ?? 'resident', form.type);
    refresh();
    setShowModal(false);
    setForm({ type: 'Food Assistance', description: '' });
    setAlert({ type: 'success', message: 'Assistance request submitted' });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Assistance Requests" description="Register for disaster assistance" actions={<Button icon="plus" onClick={() => setShowModal(true)}>New Request</Button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable columns={[
        { key: 'type', label: 'Type' },
        { key: 'description', label: 'Description' },
        { key: 'createdAt', label: 'Submitted', render: (r) => new Date(r.createdAt).toLocaleDateString() },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      ]} data={requests} />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Request Assistance">
        <div className="space-y-4">
          <div>
            <label className="label">Assistance Type</label>
            <select className="input-field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {['Food Assistance', 'Medical Aid', 'Shelter', 'Water Supply', 'Clothing', 'Financial Aid'].map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div><label className="label">Description</label><textarea className="input-field" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe your assistance needs..." /></div>
          <ModalFooter onCancel={() => setShowModal(false)} onConfirm={handleSubmit} confirmLabel="Submit Request" />
        </div>
      </Modal>
    </div>
  );
}
