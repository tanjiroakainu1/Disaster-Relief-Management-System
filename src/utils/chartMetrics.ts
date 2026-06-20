import type {
  DisasterIncident,
  EvacuationCenter,
  ReliefGood,
  Donation,
  Distribution,
  AssistanceRequest,
  ReliefOperation,
  ResponseTeam,
  ResourceApproval,
  User,
  AuditLog,
  Beneficiary,
  Notification,
} from '../types';
import { roleLabels } from '../data/constants';

export function countByField<T, K extends keyof T>(
  items: T[],
  field: K,
  labelMap?: Record<string, string>,
): { name: string; value: number; status?: string }[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    const key = String(item[field] ?? 'unknown');
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([key, value]) => ({
    name: labelMap?.[key] ?? key.charAt(0).toUpperCase() + key.slice(1).replace(/-/g, ' '),
    value,
    status: key,
  }));
}

export function getUsersByRoleData(users: User[]) {
  return countByField(users, 'role', roleLabels);
}

export function getIncidentStatusData(incidents: DisasterIncident[]) {
  return countByField(incidents, 'status');
}

export function getIncidentSeverityData(incidents: DisasterIncident[]) {
  return countByField(incidents, 'severity');
}

export function getIncidentCategoryData(incidents: DisasterIncident[]) {
  return countByField(incidents, 'category');
}

export function getEvacuationOccupancyData(centers: EvacuationCenter[]) {
  return centers.map((c) => ({
    name: c.name.split(' ').slice(0, 2).join(' '),
    occupancy: c.occupancy,
    capacity: c.capacity,
    fill: Math.round((c.occupancy / c.capacity) * 100),
  }));
}

export function getInventoryByCategory(inventory: ReliefGood[]) {
  const map = new Map<string, number>();
  for (const item of inventory) {
    map.set(item.category, (map.get(item.category) ?? 0) + item.quantity);
  }
  return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
}

export function getStockHealthData(inventory: ReliefGood[]) {
  return inventory.map((i) => ({
    name: i.name.split(' ').slice(0, 2).join(' '),
    quantity: i.quantity,
    minStock: i.minStock,
    health: Math.min(100, Math.round((i.quantity / Math.max(i.minStock, 1)) * 100)),
  }));
}

export function getDonationStatusData(donations: Donation[]) {
  return countByField(donations, 'status');
}

export function getDistributionStatusData(distributions: Distribution[]) {
  return countByField(distributions, 'status');
}

export function getAssistanceStatusData(requests: AssistanceRequest[]) {
  return countByField(requests, 'status');
}

export function getAssistanceTypeData(requests: AssistanceRequest[]) {
  return countByField(requests, 'type');
}

export function getOperationProgressData(operations: ReliefOperation[]) {
  return operations.map((o) => ({
    name: o.title.split(' ').slice(0, 3).join(' '),
    progress: o.progress,
    fill: o.progress,
  }));
}

export function getTeamStatusData(teams: ResponseTeam[]) {
  return countByField(teams, 'status');
}

export function getTeamSpecializationData(teams: ResponseTeam[]) {
  return countByField(teams, 'specialization');
}

export function getApprovalStatusData(approvals: ResourceApproval[]) {
  return countByField(approvals, 'status');
}

export function getBeneficiaryEligibilityData(beneficiaries: Beneficiary[]) {
  return countByField(beneficiaries, 'eligibility');
}

export function getAuditActivityData(auditLogs: AuditLog[]) {
  const map = new Map<string, number>();
  for (const log of auditLogs) {
    const action = log.action.split(' ').slice(0, 2).join(' ');
    map.set(action, (map.get(action) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);
}

export function getAffectedPopulationTrend(incidents: DisasterIncident[]) {
  return incidents.map((i) => ({
    name: i.location.split(' ')[0],
    affected: i.affectedPopulation,
    severity: i.severity === 'critical' ? 4 : i.severity === 'high' ? 3 : i.severity === 'medium' ? 2 : 1,
  }));
}

export function getNotificationTypeData(notifications: Notification[]) {
  return countByField(notifications, 'type');
}

export function getReliefTimelineData(distributions: Distribution[]) {
  return distributions.map((d) => ({
    name: new Date(d.scheduledAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    items: d.quantity,
    status: d.status,
  }));
}

export function getSystemHealthScore(
  activeIncidents: number,
  totalIncidents: number,
  eligibleBeneficiaries: number,
  totalBeneficiaries: number,
  lowStockCount: number,
  inventoryCount: number,
): number {
  const incidentScore = totalIncidents === 0 ? 100 : Math.max(0, 100 - (activeIncidents / totalIncidents) * 40);
  const beneficiaryScore = totalBeneficiaries === 0 ? 80 : (eligibleBeneficiaries / totalBeneficiaries) * 100;
  const stockScore = inventoryCount === 0 ? 80 : Math.max(0, 100 - (lowStockCount / inventoryCount) * 60);
  return Math.round((incidentScore + beneficiaryScore + stockScore) / 3);
}

export function getResponseReadinessScore(
  deployedTeams: number,
  totalTeams: number,
  pendingApprovals: number,
  fullCenters: number,
  totalCenters: number,
): number {
  const teamScore = totalTeams === 0 ? 70 : (deployedTeams / totalTeams) * 100;
  const approvalPenalty = pendingApprovals * 8;
  const centerScore = totalCenters === 0 ? 80 : Math.max(0, 100 - (fullCenters / totalCenters) * 50);
  return Math.round(Math.max(0, Math.min(100, (teamScore + centerScore) / 2 - approvalPenalty)));
}

export function getSupplyHealthScore(inventory: ReliefGood[]) {
  if (inventory.length === 0) return 75;
  const healthy = inventory.filter((i) => i.quantity >= i.minStock).length;
  return Math.round((healthy / inventory.length) * 100);
}
