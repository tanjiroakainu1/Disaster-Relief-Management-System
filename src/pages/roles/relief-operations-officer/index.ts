import type { NavItem } from '../../../types';

export const reliefOperationsOfficerNav: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/relief-operations-officer' },
  { id: 'inventory', label: 'Inventory', path: '/relief-operations-officer/inventory' },
  { id: 'distributions', label: 'Distributions', path: '/relief-operations-officer/distributions' },
  { id: 'donations', label: 'Donations', path: '/relief-operations-officer/donations' },
  { id: 'supply', label: 'Supply Monitor', path: '/relief-operations-officer/supply' },
  { id: 'records', label: 'Records', path: '/relief-operations-officer/records' },
  { id: 'beneficiaries', label: 'Beneficiaries', path: '/relief-operations-officer/beneficiaries' },
  { id: 'reports', label: 'Reports', path: '/relief-operations-officer/reports' },
];

export { default as ReliefOperationsOfficerDashboard } from './ReliefOperationsOfficerDashboard';
export { default as ManageInventory } from './ManageInventory';
export { default as RecordDistributions } from './RecordDistributions';
export { default as TrackDonations } from './TrackDonations';
export { default as SupplyMonitoring } from './SupplyMonitoring';
export { default as DistributionRecords } from './DistributionRecords';
export { default as ManageBeneficiaries } from './ManageBeneficiaries';
export { default as DistributionReports } from './DistributionReports';
