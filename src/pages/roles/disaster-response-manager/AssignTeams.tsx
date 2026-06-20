import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { getResponseTeams, updateResponseTeam, getIncidents, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import Button from '../../../components/common/Button';

export default function AssignTeams() {
  const { user } = useAuth();
  const [teams, refresh] = useLiveData(getResponseTeams);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const incidents = getIncidents().filter((i) => i.status === 'active' || i.status === 'reported');


  const handleAssign = (teamId: string, incidentId: string) => {
    updateResponseTeam(teamId, { status: 'deployed', assignedIncidentId: incidentId });
    addAuditLog('Team Assigned', user?.email ?? 'manager', `Team ${teamId} assigned to incident ${incidentId}`);
    refresh();
    setAlert({ type: 'success', message: 'Response team deployed' });
  };

  const handleRelease = (teamId: string) => {
    updateResponseTeam(teamId, { status: 'available', assignedIncidentId: undefined });
    refresh();
    setAlert({ type: 'success', message: 'Team released and available' });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Assign Teams" description="Deploy response teams to disaster incidents" />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'name', label: 'Team' },
          { key: 'leader', label: 'Leader' },
          { key: 'specialization', label: 'Specialization' },
          { key: 'members', label: 'Members' },
          { key: 'status', label: 'Status', render: (t) => <StatusBadge status={t.status} /> },
        ]}
        data={teams}
        actions={(t) => (
          <div className="btn-actions">
            {t.status === 'available' && incidents.length > 0 && (
              <select className="filter-select !text-xs" onChange={(e) => { if (e.target.value) handleAssign(t.id, e.target.value); e.target.value = ''; }} defaultValue="">
                <option value="">Assign to...</option>
                {incidents.map((i) => <option key={i.id} value={i.id}>{i.title}</option>)}
              </select>
            )}
            {t.status === 'deployed' && <Button variant="link-primary" className="" onClick={() => handleRelease(t.id)}>Release</Button>}
          </div>
        )}
      />
    </div>
  );
}
