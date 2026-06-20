import type { NavItem } from '../../../types';

export const beneficiaryNav: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/beneficiary' },
  { id: 'requests', label: 'Requests', path: '/beneficiary/assistance-requests' },
  { id: 'status', label: 'Status', path: '/beneficiary/assistance-status' },
  { id: 'center', label: 'Evacuation Center', path: '/beneficiary/evacuation-center' },
  { id: 'profile', label: 'Profile', path: '/beneficiary/profile' },
  { id: 'notifications', label: 'Notifications', path: '/beneficiary/notifications' },
  { id: 'schedules', label: 'Schedules', path: '/beneficiary/schedules' },
  { id: 'records', label: 'Records', path: '/beneficiary/records' },
];

export { default as BeneficiaryDashboard } from './BeneficiaryDashboard';
export { default as AssistanceRequests } from './AssistanceRequests';
export { default as AssistanceStatus } from './AssistanceStatus';
export { default as EvacuationCenterView } from './EvacuationCenterView';
export { default as UpdateProfile } from './UpdateProfile';
export { default as EmergencyNotifications } from './EmergencyNotifications';
export { default as DistributionSchedules } from './DistributionSchedules';
export { default as AssistanceRecords } from './AssistanceRecords';
