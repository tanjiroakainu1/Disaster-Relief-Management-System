import PageHeader from '../../../components/common/PageHeader';
import StatusBadge from '../../../components/common/StatusBadge';
import ProgressBar from '../../../components/common/ProgressBar';
import EmptyState from '../../../components/common/EmptyState';
import { useAuth } from '../../../context/AuthContext';
import { getBeneficiaryForUser, getEvacuationCenters } from '../../../data';

export default function EvacuationCenterView() {
  const { user } = useAuth();
  const beneficiary = user ? getBeneficiaryForUser(user.email, user.name, user.phone, user.address) : undefined;
  const center = beneficiary?.evacuationCenterId
    ? getEvacuationCenters().find((c) => c.id === beneficiary.evacuationCenterId)
    : undefined;

  const occupancyRate = center ? Math.round((center.occupancy / center.capacity) * 100) : 0;

  return (
    <div className="page-shell">
      <PageHeader title="Evacuation Center" description="View your assigned evacuation center details" />
      {center ? (
        <div className="detail-card">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-900">{center.name}</h2>
            <StatusBadge status={center.status} />
          </div>
          <dl className="detail-list">
            <div><dt>Location</dt><dd>{center.location}</dd></div>
            <div><dt>Manager</dt><dd>{center.manager}</dd></div>
            <div><dt>Capacity</dt><dd>{center.occupancy} / {center.capacity} occupants</dd></div>
            <div>
              <dt>Occupancy Rate</dt>
              <dd className="pt-1">
                <ProgressBar value={occupancyRate} />
              </dd>
            </div>
          </dl>
        </div>
      ) : (
        <EmptyState
          title="No evacuation center assigned"
          message="Contact relief operations for center assignment"
        />
      )}
    </div>
  );
}
