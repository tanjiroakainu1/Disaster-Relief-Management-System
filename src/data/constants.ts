export const roleLabels: Record<string, string> = {
  'super-admin': 'Super Admin',
  'disaster-response-manager': 'Disaster Response Manager',
  'relief-operations-officer': 'Relief Operations Officer',
  'beneficiary': 'Affected Resident / Beneficiary',
};

export const roleDashboardPaths: Record<string, string> = {
  'super-admin': '/super-admin',
  'disaster-response-manager': '/disaster-response-manager',
  'relief-operations-officer': '/relief-operations-officer',
  'beneficiary': '/beneficiary',
};

export const roleColors: Record<string, string> = {
  'super-admin': 'bg-red-600',
  'disaster-response-manager': 'bg-orange-600',
  'relief-operations-officer': 'bg-amber-600',
  'beneficiary': 'bg-blue-600',
};
