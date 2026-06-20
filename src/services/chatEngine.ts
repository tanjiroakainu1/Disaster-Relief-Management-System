import type { ChatContext, ChatResponse } from '../types/chat';
import { systemKnowledge } from '../data/chatKnowledge';
import {
  getIncidents,
  getEvacuationCenters,
  getInventory,
  getDonations,
  getBeneficiaries,
  getDistributions,
  getAssistanceRequests,
  getReliefOperations,
  getResponseTeams,
  getAuditLogs,
  getSettings,
  getBackups,
  getResourceApprovals,
  getDisasterCategories,
  getRequestsForBeneficiary,
  getDistributionsForBeneficiary,
  getBeneficiaryForUser,
  getNotificationsForUser,
  roleAccounts,
  roleLabels,
} from '../data';

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function scoreMatch(message: string, keywords: string[]): number {
  const norm = normalize(message);
  let score = 0;
  for (const kw of keywords) {
    const nkw = normalize(kw);
    if (norm.includes(nkw)) {
      score += nkw.split(' ').length * 2;
    } else {
      const words = nkw.split(' ').filter((w) => w.length > 3);
      const matched = words.filter((w) => norm.includes(w)).length;
      if (matched > 0) score += matched;
    }
  }
  return score;
}

function buildLiveSnapshot(context: ChatContext): string {
  const incidents = getIncidents();
  const centers = getEvacuationCenters();
  const inventory = getInventory();
  const donations = getDonations();
  const beneficiaries = getBeneficiaries();
  const distributions = getDistributions();
  const requests = getAssistanceRequests();
  const operations = getReliefOperations();
  const teams = getResponseTeams();
  const settings = getSettings();
  const approvals = getResourceApprovals();
  const lowStock = inventory.filter((i) => i.quantity < i.minStock);

  let personal = '';
  if (context.userEmail && context.surface === 'beneficiary') {
    const ben = getBeneficiaryForUser(context.userEmail);
    const benId = ben?.id ?? '';
    const myReqs = benId ? getRequestsForBeneficiary(benId) : [];
    const myDists = benId ? getDistributionsForBeneficiary(benId) : [];
    personal = `
**Your Beneficiary Data:**
• Profile: ${ben?.name ?? context.userName ?? 'Linked'}
• Assistance requests: ${myReqs.length} (${myReqs.filter((r) => r.status === 'pending').length} pending)
• Scheduled distributions: ${myDists.filter((d) => d.status === 'scheduled').length}`;
  }

  return `**📊 Live DRMS Snapshot** (real-time from your data):

• **Incidents:** ${incidents.length} — ${incidents.filter((i) => i.status === 'active').length} active, ${incidents.filter((i) => i.status === 'contained').length} contained, ${incidents.filter((i) => i.status === 'resolved').length} resolved
• **Evacuation Centers:** ${centers.length} — ${centers.filter((c) => c.status === 'full').length} full, total occupancy ${centers.reduce((s, c) => s + c.occupancy, 0)}/${centers.reduce((s, c) => s + c.capacity, 0)}
• **Relief Inventory:** ${inventory.length} item types — **${lowStock.length} below minimum stock**
• **Donations:** ${donations.length} — ${donations.filter((d) => d.status === 'pending').length} pending receipt
• **Beneficiaries:** ${beneficiaries.length} registered — ${beneficiaries.filter((b) => b.eligibility === 'eligible').length} eligible
• **Distributions:** ${distributions.length} — ${distributions.filter((d) => d.status === 'scheduled').length} scheduled
• **Assistance Requests:** ${requests.length} — ${requests.filter((r) => r.status === 'pending').length} pending
• **Relief Operations:** ${operations.length} active (${operations.filter((o) => o.status === 'active').length} in progress)
• **Response Teams:** ${teams.filter((t) => t.status === 'deployed').length} deployed, ${teams.filter((t) => t.status === 'available').length} available
• **Resource Approvals:** ${approvals.filter((a) => a.status === 'pending').length} pending
• **Emergency Hotline:** ${settings.emergencyHotline}
• **Audit Logs:** ${getAuditLogs().length} entries
• **Backups:** ${getBackups().length} records
${personal}`;
}

function answerLiveDataQuery(message: string, context: ChatContext): ChatResponse | null {
  const norm = normalize(message);
  const liveTriggers = ['live', 'current', 'right now', 'how many', 'count', 'statistics', 'stats', 'snapshot', 'total', 'pending', 'low stock', 'occupancy', 'active incident', 'my request', 'my distribution', 'unread', 'affected population', 'available team', 'rice', 'blanket', 'water stock', 'eligible'];

  if (!liveTriggers.some((t) => norm.includes(t))) return null;

  if (norm.includes('active incident') || (norm.includes('incident') && norm.includes('how many'))) {
    const active = getIncidents().filter((i) => i.status === 'active');
    const list = active.map((i) => `• **${i.title}** — ${i.location} (${i.severity})`).join('\n');
    return {
      content: `**${active.length} active incidents:**\n\n${list || 'No active incidents.'}\n\n${buildLiveSnapshot(context)}`,
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['Evacuation center occupancy', 'Deployed teams', 'Live system stats'],
    };
  }

  if (norm.includes('evacuation') && (norm.includes('occupancy') || norm.includes('capacity') || norm.includes('full'))) {
    const centers = getEvacuationCenters();
    const list = centers.map((c) => `• **${c.name}** — ${c.occupancy}/${c.capacity} (${c.status})`).join('\n');
    return {
      content: `**Evacuation Center Status:**\n\n${list}\n\n${buildLiveSnapshot(context)}`,
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['Full centers', 'Active incidents', 'Assign teams'],
    };
  }

  if (norm.includes('low stock') || norm.includes('below minimum')) {
    const low = getInventory().filter((i) => i.quantity < i.minStock);
    const list = low.map((i) => `• **${i.name}** — ${i.quantity}/${i.minStock} ${i.unit} at ${i.location}`).join('\n');
    return {
      content: low.length
        ? `**⚠️ ${low.length} items below minimum stock:**\n\n${list}`
        : 'All inventory items are **above minimum stock levels**. ✅',
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['Inventory overview', 'Pending resource approvals', 'Donations status'],
    };
  }

  if (norm.includes('pending approval') || norm.includes('resource approval')) {
    const pending = getResourceApprovals().filter((a) => a.status === 'pending');
    const list = pending.map((a) => `• **${a.resource}** × ${a.quantity} — ${a.requester} (${a.purpose})`).join('\n');
    return {
      content: `**${pending.length} pending resource approvals:**\n\n${list || 'No pending approvals.'}`,
      source: 'live-data',
      confidence: 0.92,
      suggestions: ['Approve resources guide', 'Inventory levels', 'Live system stats'],
    };
  }

  if (norm.includes('pending request') || norm.includes('assistance request') && norm.includes('pending')) {
    const pending = getAssistanceRequests().filter((r) => r.status === 'pending');
    const list = pending.map((r) => `• **${r.beneficiaryName}** — ${r.type}: ${r.description.slice(0, 60)}…`).join('\n');
    return {
      content: `**${pending.length} pending assistance requests:**\n\n${list || 'No pending requests.'}`,
      source: 'live-data',
      confidence: 0.92,
      suggestions: ['Beneficiary eligibility', 'Distribution schedule', 'Live system stats'],
    };
  }

  if (norm.includes('deployed team') || (norm.includes('team') && norm.includes('deployed'))) {
    const deployed = getResponseTeams().filter((t) => t.status === 'deployed');
    const list = deployed.map((t) => `• **${t.name}** — ${t.specialization} (${t.members} members, lead: ${t.leader})`).join('\n');
    return {
      content: `**${deployed.length} deployed response teams:**\n\n${list || 'No teams currently deployed.'}`,
      source: 'live-data',
      confidence: 0.92,
      suggestions: ['Available teams', 'Active incidents', 'Assign teams guide'],
    };
  }

  if (norm.includes('donation') && (norm.includes('pending') || norm.includes('how many'))) {
    const pending = getDonations().filter((d) => d.status === 'pending');
    const list = pending.map((d) => `• **${d.donor}** — ${d.item} (${d.quantity} ${d.unit})`).join('\n');
    return {
      content: `**${pending.length} pending donations:**\n\n${list || 'All donations processed.'}`,
      source: 'live-data',
      confidence: 0.91,
      suggestions: ['Track donations', 'Inventory update', 'Live system stats'],
    };
  }

  if (context.userEmail && context.surface === 'beneficiary' && (norm.includes('my request') || norm.includes('my assistance'))) {
    const ben = getBeneficiaryForUser(context.userEmail);
    const reqs = ben ? getRequestsForBeneficiary(ben.id) : [];
    const list = reqs.map((r) => `• **${r.type}** — ${r.status} (${new Date(r.createdAt).toLocaleDateString()})`).join('\n');
    return {
      content: `**Your Assistance Requests (${reqs.length}):**\n\n${list || 'You have not submitted any requests yet.'}`,
      source: 'live-data',
      confidence: 0.95,
      suggestions: ['Submit new request', 'My distributions', 'Evacuation center info'],
    };
  }

  if (context.userEmail && context.surface === 'beneficiary' && norm.includes('my distribution')) {
    const ben = getBeneficiaryForUser(context.userEmail);
    const dists = ben ? getDistributionsForBeneficiary(ben.id) : [];
    const list = dists.map((d) => `• **${d.items}** — ${d.status} on ${new Date(d.scheduledAt).toLocaleString()}`).join('\n');
    return {
      content: `**Your Distributions (${dists.length}):**\n\n${list || 'No distributions scheduled yet.'}`,
      source: 'live-data',
      confidence: 0.95,
      suggestions: ['Distribution schedules', 'Assistance status', 'Notifications'],
    };
  }

  if (context.userEmail && norm.includes('unread')) {
    const unread = getNotificationsForUser(context.userEmail, context.userRole ?? 'beneficiary').filter((n) => !n.read).length;
    return {
      content: `You have **${unread} unread notifications** in DRMS.`,
      source: 'live-data',
      confidence: 0.9,
      suggestions: ['Emergency notifications', 'Typhoon alerts', 'Distribution schedule'],
    };
  }

  if (norm.includes('emergency hotline') || norm.includes('hotline')) {
    const s = getSettings();
    return {
      content: `The configured **emergency hotline** is **${s.emergencyHotline}**. Alert email: ${s.alertEmail}. Auto-notify is ${s.autoNotify ? '**enabled**' : '**disabled**'}.`,
      source: 'live-data',
      confidence: 0.95,
      suggestions: ['Disaster settings', 'Emergency notifications', 'Evacuation centers'],
    };
  }

  if (norm.includes('beneficiar') && norm.includes('how many')) {
    const total = getBeneficiaries().length;
    const eligible = getBeneficiaries().filter((b) => b.eligibility === 'eligible').length;
    return {
      content: `There are **${total} beneficiaries** registered — **${eligible}** eligible, **${total - eligible}** pending review.`,
      source: 'live-data',
      confidence: 0.92,
      suggestions: ['Manage beneficiaries', 'Assistance requests', 'Live system stats'],
    };
  }

  if (norm.includes('relief operation') && (norm.includes('progress') || norm.includes('active'))) {
    const ops = getReliefOperations().filter((o) => o.status === 'active');
    const list = ops.map((o) => `• **${o.title}** — ${o.progress}% complete (lead: ${o.lead})`).join('\n');
    return {
      content: `**${ops.length} active relief operations:**\n\n${list || 'No active operations.'}`,
      source: 'live-data',
      confidence: 0.92,
      suggestions: ['Track progress', 'Incident details', 'Live system stats'],
    };
  }

  if (norm.includes('disaster categor')) {
    const cats = getDisasterCategories();
    const list = cats.map((c) => `• **${c.name}** — severity: ${c.severity}`).join('\n');
    return {
      content: `**Disaster Categories (${cats.length}):**\n\n${list}`,
      source: 'live-data',
      confidence: 0.9,
      suggestions: ['Manage categories', 'Report incident', 'Active incidents'],
    };
  }

  if (norm.includes('affected population')) {
    const total = getIncidents().reduce((s, i) => s + (i.affectedPopulation ?? 0), 0);
    const byIncident = getIncidents().map((i) => `• **${i.title}** — ${i.affectedPopulation?.toLocaleString() ?? 0} people`).join('\n');
    return {
      content: `**Total affected population:** ${total.toLocaleString()} across all incidents.\n\n${byIncident}`,
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['Active incidents', 'Evacuation occupancy', 'Live system stats'],
    };
  }

  if (norm.includes('available team')) {
    const available = getResponseTeams().filter((t) => t.status === 'available');
    const list = available.map((t) => `• **${t.name}** — ${t.specialization} (${t.members} members)`).join('\n');
    return {
      content: `**${available.length} available response teams:**\n\n${list || 'All teams are deployed or on standby.'}`,
      source: 'live-data',
      confidence: 0.92,
      suggestions: ['Deployed teams', 'Assign teams', 'Active incidents'],
    };
  }

  if (norm.includes('pending beneficiar') || (norm.includes('beneficiar') && norm.includes('pending eligibility'))) {
    const pending = getBeneficiaries().filter((b) => b.eligibility === 'pending');
    const list = pending.map((b) => `• **${b.name}** — ${b.address}`).join('\n');
    return {
      content: `**${pending.length} beneficiaries with pending eligibility:**\n\n${list || 'All beneficiaries have been reviewed.'}`,
      source: 'live-data',
      confidence: 0.91,
      suggestions: ['Beneficiary count', 'Manage beneficiaries', 'Live system stats'],
    };
  }

  if (norm.includes('rice') || norm.includes('water stock') || (norm.includes('water') && norm.includes('inventory'))) {
    const inv = getInventory();
    const rice = inv.find((i) => i.name.toLowerCase().includes('rice'));
    const water = inv.find((i) => i.name.toLowerCase().includes('water'));
    return {
      content: `**Key Supply Levels:**\n• **Rice:** ${rice ? `${rice.quantity} ${rice.unit} (min: ${rice.minStock})` : 'Not tracked'}\n• **Drinking Water:** ${water ? `${water.quantity} ${water.unit} (min: ${water.minStock})` : 'Not tracked'}`,
      source: 'live-data',
      confidence: 0.91,
      suggestions: ['Low stock items', 'Supply monitoring', 'Live system stats'],
    };
  }

  if (norm.includes('blanket')) {
    const blankets = getInventory().find((i) => i.name.toLowerCase().includes('blanket'));
    if (!blankets) {
      return { content: 'No blanket inventory item found.', source: 'live-data', confidence: 0.85 };
    }
    const below = blankets.quantity < blankets.minStock;
    return {
      content: below
        ? `⚠️ **Emergency Blankets are BELOW minimum stock!**\n• Current: ${blankets.quantity} ${blankets.unit}\n• Minimum: ${blankets.minStock} ${blankets.unit}\n• Location: ${blankets.location}`
        : `✅ **Emergency Blankets** are above minimum: ${blankets.quantity}/${blankets.minStock} ${blankets.unit} at ${blankets.location}`,
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['Low stock items', 'Request resources', 'Pending approvals'],
    };
  }

  if (context.userEmail && context.surface === 'beneficiary' && norm.includes('evacuation center') && (norm.includes('capacity') || norm.includes('my center'))) {
    const ben = getBeneficiaryForUser(context.userEmail);
    const center = ben?.evacuationCenterId
      ? getEvacuationCenters().find((c) => c.id === ben.evacuationCenterId)
      : null;
    if (!center) {
      return {
        content: 'You are not yet assigned to an evacuation center. Contact relief officers or submit a shelter assistance request.',
        source: 'live-data',
        confidence: 0.88,
        suggestions: ['Shelter request', 'Evacuation center info', 'Submit request'],
      };
    }
    return {
      content: `**Your Evacuation Center:**\n• **${center.name}** — ${center.location}\n• Occupancy: ${center.occupancy}/${center.capacity} (${center.status})\n• Manager: ${center.manager}`,
      source: 'live-data',
      confidence: 0.95,
      suggestions: ['Evacuation tips', 'Typhoon warning', 'Notifications'],
    };
  }

  if (norm.includes('live') || norm.includes('statistic') || norm.includes('snapshot') || norm.includes('current')) {
    return {
      content: buildLiveSnapshot(context),
      source: 'live-data',
      confidence: 0.9,
      suggestions: ['Active incidents', 'Low stock items', 'Evacuation occupancy'],
    };
  }

  return null;
}

function answerDashboardQuery(surface: string): ChatResponse | null {
  const dashboards: Record<string, string> = {
    'super-admin': `**Super Admin Dashboard** shows:
• System-wide KPIs: users, incidents, beneficiaries, inventory alerts
• Charts: incident trends, evacuation occupancy, distribution activity
• Quick actions: Manage Users, View Reports, Backup Data, Settings
• Sidebar: Dashboard, Users, Roles, Settings, Categories, All Records, Reports, Backup`,
    'disaster-response-manager': `**Disaster Response Manager Dashboard** shows:
• KPIs: active incidents, evacuation occupancy, deployed teams, pending approvals
• Charts: incident severity breakdown, operation progress, center capacity
• Quick actions: Report Incident, Approve Resources, Assign Teams, View Centers
• Sidebar: Incidents, Operations, Approve Resources, Evacuation Centers, Assign Teams, Track Progress, Reports`,
    'relief-operations-officer': `**Relief Operations Officer Dashboard** shows:
• KPIs: inventory levels, pending donations, scheduled distributions, low-stock alerts
• Charts: supply categories, donation pipeline, distribution status
• Quick actions: Add Inventory, Record Distribution, Track Donation, View Beneficiaries
• Sidebar: Inventory, Distributions, Donations, Supply Monitor, Records, Beneficiaries, Reports`,
    beneficiary: `**Beneficiary Dashboard** shows:
• KPIs: your assistance requests, distribution schedule, evacuation center info
• Quick actions: Submit Request, Check Status, View Notifications, Update Profile
• Sidebar: Requests, Status, Evacuation Center, Profile, Notifications, Schedules, Records`,
  };

  const content = dashboards[surface];
  if (!content) return null;
  return { content, source: 'knowledge', confidence: 0.88, suggestions: ['Live system stats', 'Sidebar guide', 'Quick questions'] };
}

function answerNavigationQuery(surface: string): ChatResponse | null {
  const navAnswers: Record<string, string> = {
    'super-admin': systemKnowledge.find((e) => e.id === 'sa-navigation')?.answer ?? '',
    'disaster-response-manager': systemKnowledge.find((e) => e.id === 'drm-navigation')?.answer ?? '',
    'relief-operations-officer': systemKnowledge.find((e) => e.id === 'roo-navigation')?.answer ?? '',
    beneficiary: systemKnowledge.find((e) => e.id === 'ben-navigation')?.answer ?? '',
  };
  const content = navAnswers[surface];
  if (!content) return null;
  return { content, source: 'knowledge', confidence: 0.9, suggestions: ['My dashboard', 'Live system stats', 'Quick questions'] };
}

function getContextSuggestions(context: ChatContext): string[] {
  const map: Record<string, string[]> = {
    'guest-home': ['What is DRMS?', 'Demo credentials', 'Relief AI chatbot', 'Disaster workflow'],
    'guest-login': ['All demo accounts', 'Quick access panel', 'Which portal for me?'],
    'guest-register': ['Registration steps', 'Beneficiary signup', 'Available roles'],
    'super-admin': ['Sidebar modules', 'Live system stats', 'Add new user', 'Backup & restore'],
    'disaster-response-manager': ['Active incidents', 'Evacuation occupancy', 'Sidebar guide', 'Approve resources'],
    'relief-operations-officer': ['Low stock items', 'Pending donations', 'Sidebar guide', 'Record distribution'],
    beneficiary: ['My assistance requests', 'My distributions', 'Evacuation center', 'Submit request'],
  };
  return map[context.surface] ?? ['What is DRMS?', 'Demo credentials', 'Disaster workflow'];
}

export function resolveGeneralAnswer(message: string): ChatResponse | null {
  const norm = normalize(message);
  const builtin: Record<string, string> = {
    typhoon: '**Typhoons** are tropical cyclones that bring strong winds, heavy rainfall, and storm surges. In the Philippines, an average of 20 typhoons enter the Philippine Area of Responsibility each year. DRMS helps coordinate evacuation, relief distribution, and incident tracking during typhoon events.',
    earthquake: '**Earthquakes** occur when tectonic plates shift, releasing seismic energy. The Philippines sits on the Pacific Ring of Fire. DRMS tracks earthquake incidents, assigns rescue teams, and coordinates medical and shelter assistance for affected residents.',
    flood: '**Floods** can result from heavy rains, storm surges, or dam releases. Flash floods are especially dangerous in urban areas like Marikina. DRMS monitors flood incidents, manages evacuation centers, and schedules relief distributions.',
    ndrrmc: '**NDRRMC** (National Disaster Risk Reduction and Management Council) is the Philippines\' lead agency for disaster preparedness and response. DRMS mirrors key workflows: incident reporting, resource coordination, evacuation management, and beneficiary assistance.',
    'disaster preparedness': '**Disaster Preparedness Tips:**\n• Prepare a go-bag with food, water, meds, documents\n• Know your evacuation route and nearest center\n• Register in DRMS as a beneficiary for assistance tracking\n• Monitor emergency notifications and typhoon signals\n• Keep emergency hotline numbers accessible',
    'first aid': '**Basic First Aid:**\n• Ensure scene safety before helping\n• Control bleeding with direct pressure\n• For burns, cool with running water\n• Do not move suspected spinal injuries\n• Call emergency services (911 in DRMS settings)',
    'climate change': '**Climate Change** increases the frequency and intensity of extreme weather events including typhoons and floods. Disaster management systems like DRMS are essential for coordinating rapid humanitarian response as climate risks grow.',
    'humanitarian aid': '**Humanitarian Aid** provides life-saving assistance during crises — food, water, shelter, medical care. DRMS digitizes the chain from incident → resource approval → inventory → distribution → beneficiary tracking.',
    'sphere': '**Sphere Humanitarian Standards** set minimum requirements for disaster response: right to life with dignity, protection from harm, and access to basic needs. DRMS supports dignity-centered distribution tracking and beneficiary eligibility verification.',
    'mental health': '**Mental Health After Disasters:** Survivors may experience stress, anxiety, or PTSD. Seek support from barangay health workers, DSWD, or hotlines. DRMS notifications keep communities informed to reduce uncertainty during recovery.',
    'community resilience': '**Community Resilience** is a community\'s ability to prepare for, respond to, and recover from disasters. DRMS strengthens resilience by connecting residents to evacuation centers, relief schedules, and assistance tracking.',
    'crisis communication': '**Crisis Communication Best Practices:** Use clear, consistent messaging; designate a single information source; issue timely updates via DRMS notifications; avoid rumors; provide actionable instructions (evacuate, shelter in place).',
    'evacuation planning': '**Evacuation Planning:** Identify routes and centers before disasters strike; pre-register beneficiaries in DRMS; monitor center capacity; deploy teams to assist vulnerable populations; coordinate transport for elderly and disabled.',
    'it governance': '**IT Governance** for disaster systems ensures data security, backup policies, role-based access, audit trails, and system availability. DRMS implements RBAC, audit logs, and backup/restore for accountable disaster data management.',
    'fifo': '**FIFO (First In, First Out)** stock rotation ensures older relief goods are distributed before newer stock expires. Relief Operations Officers should track receipt dates and prioritize near-expiry items in distributions.',
    'dignity': '**Dignity in Humanitarian Distribution:** Respect privacy, avoid discrimination, provide culturally appropriate aid, maintain confidentiality of beneficiary data, and involve affected communities in decision-making.',
    'safe drinking water': '**Safe Drinking Water After Disasters:** Boil water for 1 minute if contamination is suspected; use bottled water when available; avoid cloudy or odorous sources; report water supply damage via DRMS assistance requests.',
  };

  for (const [key, answer] of Object.entries(builtin)) {
    if (norm.includes(key)) {
      return { content: answer, source: 'general', confidence: 0.72, suggestions: ['What is DRMS?', 'Disaster workflow', 'Evacuation centers'] };
    }
  }
  return null;
}

export function resolveSystemAnswer(message: string, context: ChatContext): ChatResponse {
  const norm = normalize(message);

  if (norm.includes('dashboard') || norm.includes('my portal')) {
    const dash = answerDashboardQuery(context.surface);
    if (dash) return dash;
  }

  if (norm.includes('sidebar') || norm.includes('navigation') || (norm.includes('modules') && norm.includes('sidebar'))) {
    const nav = answerNavigationQuery(context.surface);
    if (nav) return nav;
  }

  const live = answerLiveDataQuery(message, context);
  if (live) return live;

  let best: { entry: (typeof systemKnowledge)[0]; score: number } | null = null;

  for (const entry of systemKnowledge) {
    const score = scoreMatch(message, entry.keywords);
    if (entry.surfaces && entry.surfaces.length > 0) {
      const onSurface = entry.surfaces.includes(context.surface);
      if (onSurface && score > 0) {
        if (!best || score + 2 > best.score) best = { entry, score: score + 2 };
        continue;
      }
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { entry, score };
    }
  }

  if (best && best.score >= 2) {
    return {
      content: best.entry.answer,
      source: 'knowledge',
      confidence: Math.min(0.98, 0.5 + best.score * 0.08),
      suggestions: best.entry.suggestions,
    };
  }

  if (norm.includes('hello') || norm.includes('hi ') || norm === 'hi' || norm.includes('hey')) {
    const name = context.userName ? `, **${context.userName}**` : '';
    const role = context.userRole ? roleLabels[context.userRole] : 'visitor';
    return {
      content: `Hello${name}! 👋 I'm **Relief AI**, your DRMS assistant. You're in the **${role}** context. I know our disaster relief system inside-out and can answer world questions too. Try a quick question chip below!`,
      source: 'system',
      confidence: 0.85,
      suggestions: getContextSuggestions(context),
    };
  }

  if (norm.includes('thank')) {
    return {
      content: `You're welcome! Stay safe — I'm here 24/7 for DRMS guidance and general knowledge. 🆘`,
      source: 'system',
      confidence: 0.8,
    };
  }

  return {
    content: '',
    source: 'system',
    confidence: 0,
    suggestions: getContextSuggestions(context),
  };
}

export function getGreeting(context: ChatContext): string {
  const label = context.userRole ? roleLabels[context.userRole] : 'DRMS';
  const hour = new Date().getHours();
  const timeGreet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return `${timeGreet}! I'm **Relief AI** 🆘 — your intelligent guide for **${label}**. Tap any quick question below or ask me about disasters, relief operations, or anything in the world!`;
}

export function getRoleAccountsSummary(): string {
  return roleAccounts
    .map((a) => `• **${roleLabels[a.role]}:** ${a.email} / ${a.password}`)
    .join('\n');
}
