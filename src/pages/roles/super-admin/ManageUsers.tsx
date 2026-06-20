import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import { roleLabels, getUsers, addUserByAdmin, updateUserByAdmin, deleteUserByAdmin, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import type { User, UserRole } from '../../../types';
import Button from '../../../components/common/Button';
import ModalFooter from '../../../components/common/ModalFooter';

export default function ManageUsers() {
  const { user } = useAuth();
  const [users, refresh] = useLiveData(getUsers);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [form, setForm] = useState({ name: '', email: '', role: 'disaster-response-manager' as UserRole });

  const handleAdd = () => {
    setEditingUser(null);
    setForm({ name: '', email: '', role: 'disaster-response-manager' });
    setShowModal(true);
  };

  const handleEdit = (u: User) => {
    setEditingUser(u);
    setForm({ name: u.name, email: u.email, role: u.role });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this user?')) {
      if (deleteUserByAdmin(id)) {
        addAuditLog('User Deleted', user?.email ?? 'admin', `Deleted user ${id}`);
        refresh();
        setAlert({ type: 'success', message: 'User deleted successfully' });
      } else {
        setAlert({ type: 'error', message: 'Default system accounts cannot be deleted' });
      }
    }
  };

  const handleSave = () => {
    if (!form.name || !form.email) {
      setAlert({ type: 'error', message: 'Please fill in all fields' });
      return;
    }
    if (editingUser) {
      updateUserByAdmin(editingUser.id, form);
      addAuditLog('User Updated', user?.email ?? 'admin', `Updated user ${form.email}`);
      setAlert({ type: 'success', message: 'User updated successfully' });
    } else {
      addUserByAdmin(form);
      addAuditLog('User Created', user?.email ?? 'admin', `Created user ${form.email}`);
      setAlert({ type: 'success', message: 'User created (default password: password123)' });
    }
    refresh();
    setShowModal(false);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Manage Users" description="Create, edit, and manage system users" actions={<Button icon="plus" onClick={handleAdd}>Add User</Button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'role', label: 'Role', render: (u) => roleLabels[u.role] },
        ]}
        data={users}
        actions={(u) => (
          <div className="btn-actions">
            <Button variant="link-primary" className="" onClick={() => handleEdit(u)}>Edit</Button>
            <Button variant="link-danger" className="" onClick={() => handleDelete(u.id)}>Delete</Button>
          </div>
        )}
      />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingUser ? 'Edit User' : 'Add User'}>
        <div className="space-y-4">
          <div><label className="label">Name</label><input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label">Email</label><input className="input-field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div>
            <label className="label">Role</label>
            <select className="input-field" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}>
              {Object.entries(roleLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <ModalFooter onCancel={() => setShowModal(false)} onConfirm={handleSave} confirmLabel={editingUser ? 'Update' : 'Create'} />
        </div>
      </Modal>
    </div>
  );
}
