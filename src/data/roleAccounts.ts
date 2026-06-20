import type { UserRole } from '../types';

export interface RoleAccount {
  role: UserRole;
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
  description: string;
  dashboardPath: string;
  borderColor: string;
  bgColor: string;
  gradientClass: string;
  accentColor: string;
}

export const roleAccounts: RoleAccount[] = [
  {
    role: 'super-admin',
    name: 'System Administrator',
    email: 'admin@drms.com',
    password: 'admin123',
    description: 'Full system access and administration',
    dashboardPath: '/super-admin',
    borderColor: 'border-red-500/60',
    bgColor: 'bg-red-500/10',
    gradientClass: 'btn-gradient-red',
    accentColor: 'from-red-500 to-red-700',
  },
  {
    role: 'disaster-response-manager',
    name: 'Maria Santos',
    email: 'manager@drms.com',
    password: 'manager123',
    description: 'Coordinate disaster response and relief operations',
    dashboardPath: '/disaster-response-manager',
    borderColor: 'border-orange-500/60',
    bgColor: 'bg-orange-500/10',
    gradientClass: 'btn-gradient-orange',
    accentColor: 'from-orange-500 to-orange-700',
  },
  {
    role: 'relief-operations-officer',
    name: 'James Rivera',
    email: 'officer@drms.com',
    password: 'officer123',
    description: 'Manage relief inventory and distributions',
    dashboardPath: '/relief-operations-officer',
    borderColor: 'border-amber-500/60',
    bgColor: 'bg-amber-500/10',
    gradientClass: 'btn-gradient-amber',
    accentColor: 'from-amber-500 to-amber-700',
  },
  {
    role: 'beneficiary',
    name: 'Ana Dela Cruz',
    email: 'resident@drms.com',
    password: 'resident123',
    phone: '09171234567',
    address: '123 Rizal St, Cebu City',
    description: 'Register assistance requests and track relief status',
    dashboardPath: '/beneficiary',
    borderColor: 'border-blue-500/60',
    bgColor: 'bg-blue-500/10',
    gradientClass: 'btn-gradient-blue',
    accentColor: 'from-blue-500 to-blue-700',
  },
];

export function getRoleAccount(role: UserRole): RoleAccount | undefined {
  return roleAccounts.find((a) => a.role === role);
}

export function getRoleAccountByEmail(email: string): RoleAccount | undefined {
  return roleAccounts.find((a) => a.email.toLowerCase() === email.toLowerCase());
}
