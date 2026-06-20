import type {
  DisasterCategory,
  DisasterIncident,
  EvacuationCenter,
  ReliefGood,
  Donation,
  Beneficiary,
  Distribution,
  AssistanceRequest,
  ReliefOperation,
  ResponseTeam,
  Notification,
  AuditLog,
  SystemSettings,
  BackupRecord,
  ResourceApproval,
  UserRole,
} from '../types';

const KEYS = {
  categories: 'drms_categories',
  incidents: 'drms_incidents',
  centers: 'drms_centers',
  inventory: 'drms_inventory',
  donations: 'drms_donations',
  beneficiaries: 'drms_beneficiaries',
  distributions: 'drms_distributions',
  requests: 'drms_requests',
  operations: 'drms_operations',
  teams: 'drms_teams',
  notifications: 'drms_notifications',
  auditLogs: 'drms_audit_logs',
  settings: 'drms_settings',
  backups: 'drms_backups',
  approvals: 'drms_approvals',
};

function load<T>(key: string, defaults: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaults;
  } catch {
    return defaults;
  }
}

function save<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

const defaultCategories: DisasterCategory[] = [
  { id: 'cat-1', name: 'Typhoon', severity: 'high', description: 'Tropical cyclone and storm surge events' },
  { id: 'cat-2', name: 'Earthquake', severity: 'critical', description: 'Seismic activity and aftershocks' },
  { id: 'cat-3', name: 'Flood', severity: 'high', description: 'River overflow and flash flooding' },
  { id: 'cat-4', name: 'Fire', severity: 'medium', description: 'Urban and wildfire incidents' },
];

const defaultIncidents: DisasterIncident[] = [
  { id: 'inc-1', title: 'Typhoon Odette Aftermath', category: 'Typhoon', location: 'Cebu City', status: 'active', severity: 'high', reportedAt: '2026-06-15T08:00:00', affectedPopulation: 12500, description: 'Widespread flooding and infrastructure damage' },
  { id: 'inc-2', title: 'Magnitude 6.2 Earthquake', category: 'Earthquake', location: 'Davao del Sur', status: 'contained', severity: 'critical', reportedAt: '2026-06-10T14:30:00', affectedPopulation: 8200, description: 'Building collapses in coastal municipalities' },
  { id: 'inc-3', title: 'River Overflow - Marikina', category: 'Flood', location: 'Marikina City', status: 'resolved', severity: 'medium', reportedAt: '2026-05-28T06:00:00', affectedPopulation: 3400, description: 'Monsoon rains caused river levels to rise' },
];

const defaultCenters: EvacuationCenter[] = [
  { id: 'ec-1', name: 'Cebu Sports Complex', location: 'Cebu City', capacity: 2000, occupancy: 1450, status: 'open', manager: 'Maria Santos' },
  { id: 'ec-2', name: 'Davao Convention Center', location: 'Davao City', capacity: 1500, occupancy: 1500, status: 'full', manager: 'Carlos Mendoza' },
  { id: 'ec-3', name: 'Marikina Sports Center', location: 'Marikina City', capacity: 800, occupancy: 320, status: 'open', manager: 'Elena Reyes' },
];

const defaultInventory: ReliefGood[] = [
  { id: 'inv-1', name: 'Rice (25kg sacks)', category: 'Food', quantity: 450, unit: 'sacks', minStock: 100, location: 'Central Warehouse A' },
  { id: 'inv-2', name: 'Drinking Water', category: 'Water', quantity: 1200, unit: 'gallons', minStock: 300, location: 'Central Warehouse A' },
  { id: 'inv-3', name: 'Emergency Blankets', category: 'Shelter', quantity: 85, unit: 'pieces', minStock: 200, location: 'Warehouse B' },
  { id: 'inv-4', name: 'First Aid Kits', category: 'Medical', quantity: 320, unit: 'kits', minStock: 50, location: 'Medical Supply Room' },
];

const defaultDonations: Donation[] = [
  { id: 'don-1', donor: 'Red Cross Philippines', item: 'Medical Supplies', quantity: 500, unit: 'boxes', receivedAt: '2026-06-16T10:00:00', status: 'received' },
  { id: 'don-2', donor: 'Local Business Alliance', item: 'Bottled Water', quantity: 2000, unit: 'bottles', receivedAt: '2026-06-17T14:00:00', status: 'allocated' },
  { id: 'don-3', donor: 'Community Group', item: 'Canned Goods', quantity: 350, unit: 'boxes', receivedAt: '2026-06-18T09:00:00', status: 'pending' },
];

const defaultBeneficiaries: Beneficiary[] = [
  { id: 'ben-1', name: 'Ana Dela Cruz', email: 'resident@drms.com', phone: '09171234567', householdSize: 4, address: '123 Rizal St, Cebu City', eligibility: 'eligible', evacuationCenterId: 'ec-1' },
  { id: 'ben-2', name: 'Pedro Garcia', email: 'pedro@email.com', phone: '09181234567', householdSize: 6, address: '45 Mabini Ave, Davao', eligibility: 'eligible', evacuationCenterId: 'ec-2' },
  { id: 'ben-3', name: 'Rosa Fernandez', email: 'rosa@email.com', phone: '09191234567', householdSize: 3, address: '78 Luna St, Marikina', eligibility: 'pending' },
];

const defaultDistributions: Distribution[] = [
  { id: 'dist-1', beneficiaryId: 'ben-1', beneficiaryName: 'Ana Dela Cruz', items: 'Rice, Water, Blankets', quantity: 3, scheduledAt: '2026-06-20T10:00:00', status: 'scheduled', centerId: 'ec-1' },
  { id: 'dist-2', beneficiaryId: 'ben-2', beneficiaryName: 'Pedro Garcia', items: 'Food packs, Water', quantity: 2, scheduledAt: '2026-06-19T14:00:00', status: 'distributed', centerId: 'ec-2' },
];

const defaultRequests: AssistanceRequest[] = [
  { id: 'req-1', beneficiaryId: 'ben-1', beneficiaryName: 'Ana Dela Cruz', type: 'Food Assistance', description: 'Family of 4 needs food supplies for 2 weeks', status: 'approved', createdAt: '2026-06-16T11:00:00' },
  { id: 'req-2', beneficiaryId: 'ben-1', beneficiaryName: 'Ana Dela Cruz', type: 'Medical Aid', description: 'Child needs asthma medication', status: 'in-progress', createdAt: '2026-06-17T09:30:00' },
  { id: 'req-3', beneficiaryId: 'ben-3', beneficiaryName: 'Rosa Fernandez', type: 'Shelter', description: 'Home damaged, needs temporary shelter', status: 'pending', createdAt: '2026-06-18T16:00:00' },
];

const defaultOperations: ReliefOperation[] = [
  { id: 'op-1', incidentId: 'inc-1', title: 'Cebu Relief Distribution Phase 1', status: 'active', lead: 'Maria Santos', startDate: '2026-06-16', progress: 65 },
  { id: 'op-2', incidentId: 'inc-2', title: 'Davao Earthquake Response', status: 'active', lead: 'Carlos Mendoza', startDate: '2026-06-11', progress: 80 },
];

const defaultTeams: ResponseTeam[] = [
  { id: 'team-1', name: 'Alpha Rescue Unit', leader: 'Lt. Reyes', members: 12, specialization: 'Search & Rescue', status: 'deployed', assignedIncidentId: 'inc-1' },
  { id: 'team-2', name: 'Bravo Medical Team', leader: 'Dr. Lim', members: 8, specialization: 'Medical Response', status: 'deployed', assignedIncidentId: 'inc-2' },
  { id: 'team-3', name: 'Charlie Logistics', leader: 'Sgt. Cruz', members: 15, specialization: 'Supply Distribution', status: 'available' },
];

const defaultNotifications: Notification[] = [
  { id: 'notif-1', title: 'Typhoon Warning', message: 'Signal No. 3 raised in Cebu area. Evacuate low-lying areas.', type: 'emergency', read: false, createdAt: '2026-06-19T06:00:00', targetRole: 'beneficiary' },
  { id: 'notif-2', title: 'Distribution Schedule', message: 'Relief distribution at Cebu Sports Complex on June 20, 10 AM.', type: 'info', read: false, createdAt: '2026-06-19T08:00:00', targetEmail: 'resident@drms.com' },
  { id: 'notif-3', title: 'Low Stock Alert', message: 'Emergency Blankets below minimum stock level.', type: 'warning', read: false, createdAt: '2026-06-18T15:00:00', targetRole: 'relief-operations-officer' },
];

const defaultAuditLogs: AuditLog[] = [
  { id: 'log-1', action: 'System Initialized', user: 'System', timestamp: '2026-06-15T00:00:00', details: 'DRMS data store loaded' },
  { id: 'log-2', action: 'Incident Reported', user: 'manager@drms.com', timestamp: '2026-06-15T08:05:00', details: 'Typhoon Odette Aftermath incident created' },
];

const defaultSettings: SystemSettings = {
  systemName: 'Disaster Relief Management System',
  emergencyHotline: '911',
  alertEmail: 'alerts@drms.gov.ph',
  autoNotify: true,
  maxEvacuationCapacity: 5000,
};

const defaultBackups: BackupRecord[] = [
  { id: 'bak-1', filename: 'drms_backup_2026-06-18.json', createdAt: '2026-06-18T23:00:00', size: '2.4 MB', status: 'completed' },
];

const defaultApprovals: ResourceApproval[] = [
  { id: 'apr-1', requester: 'James Rivera', resource: 'Emergency Blankets', quantity: 500, purpose: 'Cebu evacuation centers', status: 'pending', requestedAt: '2026-06-19T10:00:00' },
  { id: 'apr-2', requester: 'James Rivera', resource: 'First Aid Kits', quantity: 100, purpose: 'Davao medical response', status: 'approved', requestedAt: '2026-06-18T14:00:00' },
];

export function addAuditLog(action: string, user: string, details: string) {
  const logs = getAuditLogs();
  logs.unshift({ id: `log-${Date.now()}`, action, user, timestamp: new Date().toISOString(), details });
  save(KEYS.auditLogs, logs.slice(0, 100));
}

export const getDisasterCategories = () => load(KEYS.categories, defaultCategories);
export const saveDisasterCategories = (data: DisasterCategory[]) => save(KEYS.categories, data);

export const getIncidents = () => load(KEYS.incidents, defaultIncidents);
export const saveIncidents = (data: DisasterIncident[]) => save(KEYS.incidents, data);
export const addIncident = (incident: Omit<DisasterIncident, 'id'>) => {
  const items = getIncidents();
  const newItem = { ...incident, id: `inc-${Date.now()}` };
  items.unshift(newItem);
  saveIncidents(items);
  return newItem;
};
export const updateIncident = (id: string, data: Partial<DisasterIncident>) => {
  const items = getIncidents().map((i) => (i.id === id ? { ...i, ...data } : i));
  saveIncidents(items);
};

export const getEvacuationCenters = () => load(KEYS.centers, defaultCenters);
export const saveEvacuationCenters = (data: EvacuationCenter[]) => save(KEYS.centers, data);
export const updateEvacuationCenter = (id: string, data: Partial<EvacuationCenter>) => {
  const items = getEvacuationCenters().map((c) => (c.id === id ? { ...c, ...data } : c));
  saveEvacuationCenters(items);
};

export const getInventory = () => load(KEYS.inventory, defaultInventory);
export const saveInventory = (data: ReliefGood[]) => save(KEYS.inventory, data);
export const addInventoryItem = (item: Omit<ReliefGood, 'id'>) => {
  const items = getInventory();
  const newItem = { ...item, id: `inv-${Date.now()}` };
  items.push(newItem);
  saveInventory(items);
  return newItem;
};
export const updateInventoryItem = (id: string, data: Partial<ReliefGood>) => {
  const items = getInventory().map((i) => (i.id === id ? { ...i, ...data } : i));
  saveInventory(items);
};

export const getDonations = () => load(KEYS.donations, defaultDonations);
export const saveDonations = (data: Donation[]) => save(KEYS.donations, data);
export const addDonation = (donation: Omit<Donation, 'id'>) => {
  const items = getDonations();
  const newItem = { ...donation, id: `don-${Date.now()}` };
  items.unshift(newItem);
  saveDonations(items);
  return newItem;
};
export const updateDonation = (id: string, data: Partial<Donation>) => {
  const items = getDonations().map((d) => (d.id === id ? { ...d, ...data } : d));
  saveDonations(items);
};

export const getBeneficiaries = () => load(KEYS.beneficiaries, defaultBeneficiaries);
export const saveBeneficiaries = (data: Beneficiary[]) => save(KEYS.beneficiaries, data);
export const addBeneficiary = (ben: Omit<Beneficiary, 'id'>) => {
  const items = getBeneficiaries();
  const newItem = { ...ben, id: `ben-${Date.now()}` };
  items.push(newItem);
  saveBeneficiaries(items);
  return newItem;
};
export const updateBeneficiary = (id: string, data: Partial<Beneficiary>) => {
  const items = getBeneficiaries().map((b) => (b.id === id ? { ...b, ...data } : b));
  saveBeneficiaries(items);
};

export const getDistributions = () => load(KEYS.distributions, defaultDistributions);
export const saveDistributions = (data: Distribution[]) => save(KEYS.distributions, data);
export const addDistribution = (dist: Omit<Distribution, 'id'>) => {
  const items = getDistributions();
  const newItem = { ...dist, id: `dist-${Date.now()}` };
  items.unshift(newItem);
  saveDistributions(items);
  return newItem;
};
export const updateDistribution = (id: string, data: Partial<Distribution>) => {
  const items = getDistributions().map((d) => (d.id === id ? { ...d, ...data } : d));
  saveDistributions(items);
};

export const getAssistanceRequests = () => load(KEYS.requests, defaultRequests);
export const saveAssistanceRequests = (data: AssistanceRequest[]) => save(KEYS.requests, data);
export const addAssistanceRequest = (req: Omit<AssistanceRequest, 'id' | 'createdAt' | 'status'>) => {
  const items = getAssistanceRequests();
  const newItem: AssistanceRequest = { ...req, id: `req-${Date.now()}`, status: 'pending', createdAt: new Date().toISOString() };
  items.unshift(newItem);
  saveAssistanceRequests(items);
  return newItem;
};
export const updateAssistanceRequest = (id: string, data: Partial<AssistanceRequest>) => {
  const items = getAssistanceRequests().map((r) => (r.id === id ? { ...r, ...data } : r));
  saveAssistanceRequests(items);
};

export const getReliefOperations = () => load(KEYS.operations, defaultOperations);
export const saveReliefOperations = (data: ReliefOperation[]) => save(KEYS.operations, data);
export const addReliefOperation = (op: Omit<ReliefOperation, 'id'>) => {
  const items = getReliefOperations();
  const newItem = { ...op, id: `op-${Date.now()}` };
  items.unshift(newItem);
  saveReliefOperations(items);
  return newItem;
};
export const updateReliefOperation = (id: string, data: Partial<ReliefOperation>) => {
  const items = getReliefOperations().map((o) => (o.id === id ? { ...o, ...data } : o));
  saveReliefOperations(items);
};

export const getResponseTeams = () => load(KEYS.teams, defaultTeams);
export const saveResponseTeams = (data: ResponseTeam[]) => save(KEYS.teams, data);
export const updateResponseTeam = (id: string, data: Partial<ResponseTeam>) => {
  const items = getResponseTeams().map((t) => (t.id === id ? { ...t, ...data } : t));
  saveResponseTeams(items);
};

export const getNotifications = () => load(KEYS.notifications, defaultNotifications);
export const saveNotifications = (data: Notification[]) => save(KEYS.notifications, data);
export const markNotificationRead = (id: string) => {
  const items = getNotifications().map((n) => (n.id === id ? { ...n, read: true } : n));
  saveNotifications(items);
};

export const getAuditLogs = () => load(KEYS.auditLogs, defaultAuditLogs);

export const getSettings = (): SystemSettings => {
  try {
    const raw = localStorage.getItem(KEYS.settings);
    return raw ? JSON.parse(raw) : defaultSettings;
  } catch {
    return defaultSettings;
  }
};
export const saveSettings = (settings: SystemSettings) => localStorage.setItem(KEYS.settings, JSON.stringify(settings));

export const getBackups = () => load(KEYS.backups, defaultBackups);
export const saveBackups = (data: BackupRecord[]) => save(KEYS.backups, data);
export const addBackup = () => {
  const items = getBackups();
  const newItem: BackupRecord = {
    id: `bak-${Date.now()}`,
    filename: `drms_backup_${new Date().toISOString().slice(0, 10)}.json`,
    createdAt: new Date().toISOString(),
    size: `${(Math.random() * 3 + 1).toFixed(1)} MB`,
    status: 'completed',
  };
  items.unshift(newItem);
  saveBackups(items);
  return newItem;
};

export const getResourceApprovals = () => load(KEYS.approvals, defaultApprovals);
export const saveResourceApprovals = (data: ResourceApproval[]) => save(KEYS.approvals, data);
export const updateResourceApproval = (id: string, status: 'approved' | 'rejected') => {
  const items = getResourceApprovals().map((a) => (a.id === id ? { ...a, status } : a));
  saveResourceApprovals(items);
};

export function getNotificationsForUser(email: string, role: UserRole) {
  return getNotifications().filter(
    (n) => !n.targetEmail || n.targetEmail === email || n.targetRole === role || !n.targetRole
  );
}

export function getBeneficiaryByEmail(email: string) {
  return getBeneficiaries().find((b) => b.email.toLowerCase() === email.toLowerCase());
}

export function getDistributionsForBeneficiary(beneficiaryId: string) {
  return getDistributions().filter((d) => d.beneficiaryId === beneficiaryId);
}

export function getRequestsForBeneficiary(beneficiaryId: string) {
  return getAssistanceRequests().filter((r) => r.beneficiaryId === beneficiaryId);
}

export function exportAllData(): string {
  return JSON.stringify({
    categories: getDisasterCategories(),
    incidents: getIncidents(),
    centers: getEvacuationCenters(),
    inventory: getInventory(),
    donations: getDonations(),
    beneficiaries: getBeneficiaries(),
    distributions: getDistributions(),
    requests: getAssistanceRequests(),
    operations: getReliefOperations(),
    teams: getResponseTeams(),
    notifications: getNotifications(),
    auditLogs: getAuditLogs(),
    settings: getSettings(),
    backups: getBackups(),
    approvals: getResourceApprovals(),
  }, null, 2);
}

export function restoreFromBackup(json: string): boolean {
  try {
    const data = JSON.parse(json);
    if (data.categories) saveDisasterCategories(data.categories);
    if (data.incidents) saveIncidents(data.incidents);
    if (data.centers) saveEvacuationCenters(data.centers);
    if (data.inventory) saveInventory(data.inventory);
    if (data.donations) saveDonations(data.donations);
    if (data.beneficiaries) saveBeneficiaries(data.beneficiaries);
    if (data.distributions) saveDistributions(data.distributions);
    if (data.requests) saveAssistanceRequests(data.requests);
    if (data.operations) saveReliefOperations(data.operations);
    if (data.teams) saveResponseTeams(data.teams);
    if (data.notifications) saveNotifications(data.notifications);
    if (data.settings) saveSettings(data.settings);
    return true;
  } catch {
    return false;
  }
}

export function initializeDataStore() {
  if (!localStorage.getItem(KEYS.categories)) saveDisasterCategories(defaultCategories);
  if (!localStorage.getItem(KEYS.incidents)) saveIncidents(defaultIncidents);
  if (!localStorage.getItem(KEYS.centers)) saveEvacuationCenters(defaultCenters);
  if (!localStorage.getItem(KEYS.inventory)) saveInventory(defaultInventory);
  if (!localStorage.getItem(KEYS.donations)) saveDonations(defaultDonations);
  if (!localStorage.getItem(KEYS.beneficiaries)) saveBeneficiaries(defaultBeneficiaries);
  if (!localStorage.getItem(KEYS.distributions)) saveDistributions(defaultDistributions);
  if (!localStorage.getItem(KEYS.requests)) saveAssistanceRequests(defaultRequests);
  if (!localStorage.getItem(KEYS.operations)) saveReliefOperations(defaultOperations);
  if (!localStorage.getItem(KEYS.teams)) saveResponseTeams(defaultTeams);
  if (!localStorage.getItem(KEYS.notifications)) saveNotifications(defaultNotifications);
  if (!localStorage.getItem(KEYS.auditLogs)) save(KEYS.auditLogs, defaultAuditLogs);
  if (!localStorage.getItem(KEYS.settings)) saveSettings(defaultSettings);
  if (!localStorage.getItem(KEYS.backups)) saveBackups(defaultBackups);
  if (!localStorage.getItem(KEYS.approvals)) saveResourceApprovals(defaultApprovals);
}

export function getBeneficiaryForUser(email: string, name?: string, phone?: string, address?: string) {
  const existing = getBeneficiaries().find((b) => b.email.toLowerCase() === email.toLowerCase());
  if (existing) return existing;
  if (!name) return undefined;
  return addBeneficiary({
    name,
    email,
    phone: phone ?? '',
    address: address ?? '',
    householdSize: 1,
    eligibility: 'pending',
  });
}
