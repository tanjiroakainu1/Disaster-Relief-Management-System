import type { NavItem } from '../../../types';

export const superAdminNav: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/super-admin' },
  { id: 'users', label: 'Users', path: '/super-admin/users' },
  { id: 'roles', label: 'Roles', path: '/super-admin/roles' },
  { id: 'settings', label: 'Settings', path: '/super-admin/settings' },
  { id: 'categories', label: 'Categories', path: '/super-admin/categories' },
  { id: 'records', label: 'All Records', path: '/super-admin/records' },
  { id: 'reports', label: 'Reports', path: '/super-admin/reports' },
  { id: 'backup', label: 'Backup', path: '/super-admin/backup' },
];

export { default as SuperAdminDashboard } from './SuperAdminDashboard';
export { default as ManageUsers } from './ManageUsers';
export { default as ManageRoles } from './ManageRoles';
export { default as DisasterSettings } from './DisasterSettings';
export { default as DisasterCategories } from './DisasterCategories';
export { default as AllRecords } from './AllRecords';
export { default as SystemReports } from './SystemReports';
export { default as BackupRestore } from './BackupRestore';
