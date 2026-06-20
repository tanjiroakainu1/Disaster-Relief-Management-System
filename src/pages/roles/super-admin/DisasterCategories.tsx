import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { getDisasterCategories, saveDisasterCategories, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import type { DisasterCategory } from '../../../types';
import Button from '../../../components/common/Button';
import ModalFooter from '../../../components/common/ModalFooter';

export default function DisasterCategories() {
  const { user } = useAuth();
  const [categories, refresh] = useLiveData(getDisasterCategories);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<DisasterCategory | null>(null);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [form, setForm] = useState({ name: '', severity: 'medium' as DisasterCategory['severity'], description: '' });

  const handleAdd = () => {
    setEditing(null);
    setForm({ name: '', severity: 'medium', description: '' });
    setShowModal(true);
  };

  const handleEdit = (cat: DisasterCategory) => {
    setEditing(cat);
    setForm({ name: cat.name, severity: cat.severity, description: cat.description });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this category?')) {
      const updated = categories.filter((c) => c.id !== id);
      saveDisasterCategories(updated);
      addAuditLog('Category Deleted', user?.email ?? 'admin', `Deleted category ${id}`);
      refresh();
      setAlert({ type: 'success', message: 'Category deleted' });
    }
  };

  const handleSave = () => {
    if (!form.name) { setAlert({ type: 'error', message: 'Name is required' }); return; }
    let updated: DisasterCategory[];
    if (editing) {
      updated = categories.map((c) => c.id === editing.id ? { ...c, ...form } : c);
    } else {
      updated = [...categories, { id: `cat-${Date.now()}`, ...form }];
    }
    saveDisasterCategories(updated);
    addAuditLog(editing ? 'Category Updated' : 'Category Created', user?.email ?? 'admin', form.name);
    refresh();
    setShowModal(false);
    setAlert({ type: 'success', message: editing ? 'Category updated' : 'Category created' });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Disaster Categories" description="Manage disaster classification categories" actions={<Button icon="plus" onClick={handleAdd}>Add Category</Button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'name', label: 'Category' },
          { key: 'severity', label: 'Severity', render: (c) => <StatusBadge status={c.severity} /> },
          { key: 'description', label: 'Description' },
        ]}
        data={categories}
        actions={(c) => (
          <div className="btn-actions">
            <Button variant="link-primary" className="" onClick={() => handleEdit(c)}>Edit</Button>
            <Button variant="link-danger" className="" onClick={() => handleDelete(c.id)}>Delete</Button>
          </div>
        )}
      />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Category' : 'Add Category'}>
        <div className="space-y-4">
          <div><label className="label">Name</label><input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div>
            <label className="label">Severity</label>
            <select className="input-field" value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value as DisasterCategory['severity'] })}>
              {['low', 'medium', 'high', 'critical'].map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div><label className="label">Description</label><textarea className="input-field" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <ModalFooter onCancel={() => setShowModal(false)} onConfirm={handleSave} confirmLabel="Save" />
        </div>
      </Modal>
    </div>
  );
}
