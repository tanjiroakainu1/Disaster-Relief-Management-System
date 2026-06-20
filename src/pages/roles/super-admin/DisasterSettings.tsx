import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { getSettings, saveSettings, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import type { SystemSettings } from '../../../types';
import Button from '../../../components/common/Button';

export default function DisasterSettings() {
  const { user } = useAuth();
  const [settings, setSettings] = useState<SystemSettings>(getSettings);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSave = () => {
    saveSettings(settings);
    addAuditLog('Settings Updated', user?.email ?? 'admin', 'Disaster management settings modified');
    setAlert({ type: 'success', message: 'Settings saved successfully' });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Disaster Settings" description="Configure disaster management system settings" actions={<Button icon="plus" onClick={handleSave}>Save Settings</Button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <div className="form-panel">
        <div><label className="label">System Name</label><input className="input-field" value={settings.systemName} onChange={(e) => setSettings({ ...settings, systemName: e.target.value })} /></div>
        <div><label className="label">Emergency Hotline</label><input className="input-field" value={settings.emergencyHotline} onChange={(e) => setSettings({ ...settings, emergencyHotline: e.target.value })} /></div>
        <div><label className="label">Alert Email</label><input className="input-field" type="email" value={settings.alertEmail} onChange={(e) => setSettings({ ...settings, alertEmail: e.target.value })} /></div>
        <div><label className="label">Max Evacuation Capacity</label><input className="input-field" type="number" value={settings.maxEvacuationCapacity} onChange={(e) => setSettings({ ...settings, maxEvacuationCapacity: Number(e.target.value) })} /></div>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={settings.autoNotify} onChange={(e) => setSettings({ ...settings, autoNotify: e.target.checked })} className="h-4 w-4 rounded border-slate-300" />
          <span className="text-sm font-medium text-slate-700">Enable automatic emergency notifications</span>
        </label>
      </div>
    </div>
  );
}
