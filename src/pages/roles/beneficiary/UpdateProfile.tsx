import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { useAuth } from '../../../context/AuthContext';
import Button from '../../../components/common/Button';

export default function UpdateProfile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ name: user?.name ?? '', phone: user?.phone ?? '', address: user?.address ?? '' });
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSave = () => {
    const result = updateProfile(form);
    if (result.success) {
      setAlert({ type: 'success', message: 'Profile updated successfully' });
    } else {
      setAlert({ type: 'error', message: result.error ?? 'Update failed' });
    }
  };

  return (
    <div className="page-shell">
      <PageHeader title="Update Profile" description="Update your personal information" actions={<Button icon="plus" onClick={handleSave}>Save Changes</Button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <div className="form-panel">
        <div><label className="label">Full Name</label><input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
        <div><label className="label">Email</label><input className="input-field" value={user?.email ?? ''} disabled /></div>
        <div><label className="label">Phone</label><input className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
        <div><label className="label">Address</label><input className="input-field" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
      </div>
    </div>
  );
}
