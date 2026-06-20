import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import AlertMessage from '../../../components/common/AlertMessage';
import StatusBadge from '../../../components/common/StatusBadge';
import { getResourceApprovals, updateResourceApproval, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { useLiveData } from '../../../hooks/useLiveData';
import Button from '../../../components/common/Button';

export default function ApproveResources() {
  const { user } = useAuth();
  const [approvals, refresh] = useLiveData(getResourceApprovals);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);


  const handleApprove = (id: string) => {
    updateResourceApproval(id, 'approved');
    addAuditLog('Resource Approved', user?.email ?? 'manager', `Approved request ${id}`);
    refresh();
    setAlert({ type: 'success', message: 'Resource request approved' });
  };

  const handleReject = (id: string) => {
    updateResourceApproval(id, 'rejected');
    addAuditLog('Resource Rejected', user?.email ?? 'manager', `Rejected request ${id}`);
    refresh();
    setAlert({ type: 'success', message: 'Resource request rejected' });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Approve Resources" description="Review and approve resource distribution requests" />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'requester', label: 'Requester' },
          { key: 'resource', label: 'Resource' },
          { key: 'quantity', label: 'Quantity' },
          { key: 'purpose', label: 'Purpose' },
          { key: 'status', label: 'Status', render: (a) => <StatusBadge status={a.status} /> },
        ]}
        data={approvals}
        actions={(a) => a.status === 'pending' ? (
          <div className="btn-actions">
            <Button variant="link-primary" className="" onClick={() => handleApprove(a.id)}>Approve</Button>
            <Button variant="link-danger" className="" onClick={() => handleReject(a.id)}>Reject</Button>
          </div>
        ) : null}
      />
    </div>
  );
}
