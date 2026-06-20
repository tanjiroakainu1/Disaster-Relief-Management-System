import type { NavItem } from '../../../types';

export const disasterResponseManagerNav: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/disaster-response-manager' },
  { id: 'incidents', label: 'Incidents', path: '/disaster-response-manager/incidents' },
  { id: 'operations', label: 'Operations', path: '/disaster-response-manager/operations' },
  { id: 'approve', label: 'Approve Resources', path: '/disaster-response-manager/approve-resources' },
  { id: 'centers', label: 'Evacuation Centers', path: '/disaster-response-manager/evacuation-centers' },
  { id: 'teams', label: 'Assign Teams', path: '/disaster-response-manager/assign-teams' },
  { id: 'progress', label: 'Track Progress', path: '/disaster-response-manager/track-progress' },
  { id: 'reports', label: 'Reports', path: '/disaster-response-manager/reports' },
];

export { default as DisasterResponseManagerDashboard } from './DisasterResponseManagerDashboard';
export { default as ManageIncidents } from './ManageIncidents';
export { default as ReliefOperations } from './ReliefOperations';
export { default as ApproveResources } from './ApproveResources';
export { default as EvacuationCenters } from './EvacuationCenters';
export { default as AssignTeams } from './AssignTeams';
export { default as TrackProgress } from './TrackProgress';
export { default as OperationalReports } from './OperationalReports';
