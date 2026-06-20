import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import { getInventory, addInventoryItem, updateInventoryItem, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import type { ReliefGood } from '../../../types';
import Button from '../../../components/common/Button';
import ModalFooter from '../../../components/common/ModalFooter';

export default function ManageInventory() {
  const { user } = useAuth();
  const [inventory, refresh] = useLiveData(getInventory);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<ReliefGood | null>(null);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [form, setForm] = useState({ name: '', category: 'Food', quantity: 0, unit: 'pieces', minStock: 50, location: '' });


  const handleAdd = () => {
    setEditing(null);
    setForm({ name: '', category: 'Food', quantity: 0, unit: 'pieces', minStock: 50, location: '' });
    setShowModal(true);
  };

  const handleEdit = (item: ReliefGood) => {
    setEditing(item);
    setForm({ name: item.name, category: item.category, quantity: item.quantity, unit: item.unit, minStock: item.minStock, location: item.location });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name) { setAlert({ type: 'error', message: 'Name required' }); return; }
    if (editing) {
      updateInventoryItem(editing.id, form);
      addAuditLog('Inventory Updated', user?.email ?? 'officer', form.name);
    } else {
      addInventoryItem(form);
      addAuditLog('Inventory Added', user?.email ?? 'officer', form.name);
    }
    refresh();
    setShowModal(false);
    setAlert({ type: 'success', message: editing ? 'Item updated' : 'Item added' });
  };

  const handleRestock = (id: string, amount: number) => {
    const item = inventory.find((i) => i.id === id);
    if (item) {
      updateInventoryItem(id, { quantity: item.quantity + amount });
      refresh();
      setAlert({ type: 'success', message: `Restocked ${amount} ${item.unit}` });
    }
  };

  return (
    <div className="page-shell">
      <PageHeader title="Manage Inventory" description="Track relief goods inventory and stock levels" actions={<Button icon="plus" onClick={handleAdd}>Add Item</Button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'name', label: 'Item' },
          { key: 'category', label: 'Category' },
          { key: 'quantity', label: 'Stock' },
          { key: 'unit', label: 'Unit' },
          { key: 'location', label: 'Location' },
        ]}
        data={inventory}
        actions={(item) => (
          <div className="btn-actions">
            <Button variant="link-primary" className="" onClick={() => handleEdit(item)}>Edit</Button>
            <Button variant="link-primary" className="" onClick={() => handleRestock(item.id, 50)}>+50</Button>
          </div>
        )}
      />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Item' : 'Add Item'}>
        <div className="space-y-4">
          <div><label className="label">Name</label><input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label">Category</label><select className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{['Food', 'Water', 'Shelter', 'Medical', 'Clothing'].map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Quantity</label><input className="input-field" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} /></div>
            <div><label className="label">Min Stock</label><input className="input-field" type="number" value={form.minStock} onChange={(e) => setForm({ ...form, minStock: Number(e.target.value) })} /></div>
          </div>
          <div><label className="label">Unit</label><input className="input-field" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} /></div>
          <div><label className="label">Location</label><input className="input-field" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
          <ModalFooter onCancel={() => setShowModal(false)} onConfirm={handleSave} confirmLabel="Save" />
        </div>
      </Modal>
    </div>
  );
}
