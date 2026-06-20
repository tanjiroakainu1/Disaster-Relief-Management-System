export type UserRole =
  | 'super-admin'
  | 'disaster-response-manager'
  | 'relief-operations-officer'
  | 'beneficiary';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  address?: string;
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
}

export interface StatCard {
  id: string;
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export interface DisasterCategory {
  id: string;
  name: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
}

export interface DisasterIncident {
  id: string;
  title: string;
  category: string;
  location: string;
  status: 'reported' | 'active' | 'contained' | 'resolved';
  severity: 'low' | 'medium' | 'high' | 'critical';
  reportedAt: string;
  affectedPopulation: number;
  description: string;
}

export interface EvacuationCenter {
  id: string;
  name: string;
  location: string;
  capacity: number;
  occupancy: number;
  status: 'open' | 'full' | 'closed';
  manager: string;
}

export interface ReliefGood {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  minStock: number;
  location: string;
}

export interface Donation {
  id: string;
  donor: string;
  item: string;
  quantity: number;
  unit: string;
  receivedAt: string;
  status: 'pending' | 'received' | 'allocated';
}

export interface Beneficiary {
  id: string;
  name: string;
  email: string;
  phone: string;
  householdSize: number;
  address: string;
  eligibility: 'eligible' | 'pending' | 'ineligible';
  evacuationCenterId?: string;
}

export interface Distribution {
  id: string;
  beneficiaryId: string;
  beneficiaryName: string;
  items: string;
  quantity: number;
  scheduledAt: string;
  status: 'scheduled' | 'distributed' | 'cancelled';
  centerId: string;
}

export interface AssistanceRequest {
  id: string;
  beneficiaryId: string;
  beneficiaryName: string;
  type: string;
  description: string;
  status: 'pending' | 'approved' | 'in-progress' | 'completed' | 'rejected';
  createdAt: string;
}

export interface ReliefOperation {
  id: string;
  incidentId: string;
  title: string;
  status: 'planning' | 'active' | 'completed';
  lead: string;
  startDate: string;
  progress: number;
}

export interface ResponseTeam {
  id: string;
  name: string;
  leader: string;
  members: number;
  specialization: string;
  status: 'available' | 'deployed' | 'standby';
  assignedIncidentId?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error' | 'emergency';
  read: boolean;
  createdAt: string;
  targetRole?: UserRole;
  targetEmail?: string;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  details: string;
}

export interface SystemSettings {
  systemName: string;
  emergencyHotline: string;
  alertEmail: string;
  autoNotify: boolean;
  maxEvacuationCapacity: number;
}

export interface BackupRecord {
  id: string;
  filename: string;
  createdAt: string;
  size: string;
  status: 'completed' | 'failed';
}

export interface ResourceApproval {
  id: string;
  requester: string;
  resource: string;
  quantity: number;
  purpose: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAt: string;
}
