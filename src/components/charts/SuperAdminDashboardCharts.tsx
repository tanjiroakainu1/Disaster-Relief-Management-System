import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import SafeResponsiveContainer from './SafeResponsiveContainer';
import AnalyticsHeader from './AnalyticsHeader';
import ChartCard from './ChartCard';
import { CHART_COLORS, STATUS_COLORS } from './chartTheme';
import type {
  User, DisasterIncident, EvacuationCenter, ReliefGood,
  Beneficiary, Distribution, AuditLog,
} from '../../types';
import {
  getUsersByRoleData,
  getIncidentStatusData,
  getIncidentCategoryData,
  getEvacuationOccupancyData,
  getInventoryByCategory,
  getDistributionStatusData,
  getBeneficiaryEligibilityData,
  getAuditActivityData,
  getAffectedPopulationTrend,
  getSystemHealthScore,
} from '../../utils/chartMetrics';

interface SuperAdminDashboardChartsProps {
  users: User[];
  incidents: DisasterIncident[];
  centers: EvacuationCenter[];
  inventory: ReliefGood[];
  beneficiaries: Beneficiary[];
  distributions: Distribution[];
  auditLogs: AuditLog[];
  compact?: boolean;
}

export default function SuperAdminDashboardCharts({
  users,
  incidents,
  centers,
  inventory,
  beneficiaries,
  distributions,
  auditLogs,
  compact = false,
}: SuperAdminDashboardChartsProps) {
  const usersByRole = getUsersByRoleData(users);
  const incidentStatus = getIncidentStatusData(incidents);
  const incidentCategories = getIncidentCategoryData(incidents);
  const evacuationData = getEvacuationOccupancyData(centers);
  const inventoryCategories = getInventoryByCategory(inventory);
  const distributionStatus = getDistributionStatusData(distributions);
  const eligibility = getBeneficiaryEligibilityData(beneficiaries);
  const auditActivity = getAuditActivityData(auditLogs);
  const populationTrend = getAffectedPopulationTrend(incidents);
  const lowStock = inventory.filter((i) => i.quantity < i.minStock).length;

  const healthScore = getSystemHealthScore(
    incidents.filter((i) => i.status === 'active').length,
    incidents.length,
    beneficiaries.filter((b) => b.eligibility === 'eligible').length,
    beneficiaries.length,
    lowStock,
    inventory.length,
  );

  const grid = compact ? 'lg:grid-cols-2' : 'xl:grid-cols-12';

  return (
    <section className="chart-section">
      <AnalyticsHeader
        title="System Command Center"
        description="Enterprise disaster intelligence — incidents, evacuation, relief & users"
        badgeLabel="system health"
        badgeValue={`${healthScore}%`}
        badgeTone="red"
      />

      <div className={`chart-grid ${grid}`}>
        <ChartCard title="Incident Status Galaxy" description="Active disaster pipeline" accent="red" badge="Donut" className={compact ? '' : 'xl:col-span-5'}>
          <SafeResponsiveContainer>
            <PieChart>
              <defs>
                {incidentStatus.map((_, i) => (
                  <linearGradient key={i} id={`incStat-${i}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={STATUS_COLORS[incidentStatus[i].status ?? ''] ?? CHART_COLORS[i]} />
                    <stop offset="100%" stopColor={CHART_COLORS[(i + 2) % CHART_COLORS.length]} />
                  </linearGradient>
                ))}
              </defs>
              <Pie data={incidentStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={58} outerRadius={92} paddingAngle={4} animationDuration={1200}>
                {incidentStatus.map((entry, i) => (
                  <Cell key={entry.name} fill={`url(#incStat-${i})`} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(v) => <span className="text-xs capitalize text-slate-600">{v}</span>} />
              <text x="50%" y="46%" textAnchor="middle" className="fill-slate-900 text-2xl font-bold">{incidents.length}</text>
              <text x="50%" y="56%" textAnchor="middle" className="fill-slate-500 text-xs">incidents</text>
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Evacuation Capacity Storm" description="Occupancy vs capacity by center" accent="orange" badge="Bar" className={compact ? '' : 'xl:col-span-7'}>
          <SafeResponsiveContainer>
            <BarChart data={evacuationData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="occGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ea580c" />
                  <stop offset="100%" stopColor="#dc2626" />
                </linearGradient>
                <linearGradient id="capGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#64748b" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend iconType="circle" />
              <Bar dataKey="occupancy" name="occupancy" fill="url(#occGradient)" radius={[8, 8, 0, 0]} animationDuration={1100} />
              <Bar dataKey="capacity" name="capacity" fill="url(#capGradient)" radius={[8, 8, 0, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Affected Population Wave" description="People impacted by location" accent="amber" badge="Area" className={compact ? 'lg:col-span-2' : 'xl:col-span-12'}>
          <SafeResponsiveContainer>
            <AreaChart data={populationTrend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="popArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#dc2626" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#dc2626" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [Number(v).toLocaleString(), 'Affected']} />
              <Area type="monotone" dataKey="affected" stroke="#dc2626" strokeWidth={3} fill="url(#popArea)" animationDuration={1300} />
            </AreaChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="User Galaxy by Role" description="Portal accounts across DRMS" accent="violet" badge="Pie" className={compact ? '' : 'xl:col-span-4'}>
          <SafeResponsiveContainer>
            <PieChart>
              <Pie data={usersByRole} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={88} label={({ name, value }) => `${name}: ${value}`} animationDuration={1200}>
                {usersByRole.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Relief Inventory Matrix" description="Stock volume by category" accent="blue" badge="Bar" className={compact ? '' : 'xl:col-span-4'}>
          <SafeResponsiveContainer>
            <BarChart data={inventoryCategories} layout="vertical" margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="invGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#0891b2" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} width={70} />
              <Tooltip />
              <Bar dataKey="value" name="units" fill="url(#invGrad)" radius={[0, 8, 8, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Disaster Category Radar" description="Incident types severity map" accent="red" badge="Radar" className={compact ? '' : 'xl:col-span-4'}>
          <SafeResponsiveContainer>
            <RadarChart data={incidentCategories.map((c) => ({ subject: c.name, value: c.value }))} cx="50%" cy="50%" outerRadius="72%">
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
              <Radar dataKey="value" stroke="#dc2626" fill="#dc2626" fillOpacity={0.35} strokeWidth={2} animationDuration={1300} />
              <Tooltip />
            </RadarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Distribution Pipeline" description="Relief delivery status" accent="orange" badge="Radial" className={compact ? '' : 'xl:col-span-6'}>
          <SafeResponsiveContainer>
            <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="95%" barSize={16} data={distributionStatus.map((d, i) => ({ ...d, fill: STATUS_COLORS[d.status ?? ''] ?? CHART_COLORS[i] }))} startAngle={180} endAngle={0}>
              <RadialBar background dataKey="value" cornerRadius={8} animationDuration={1200} />
              <Legend iconType="circle" layout="horizontal" verticalAlign="bottom" formatter={(v) => <span className="text-xs capitalize text-slate-600">{v}</span>} />
              <Tooltip />
            </RadialBarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Beneficiary Eligibility Orbit" description="Registration approval status" accent="amber" badge="Pie" className={compact ? '' : 'xl:col-span-6'}>
          <SafeResponsiveContainer>
            <PieChart>
              <Pie data={eligibility} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} animationDuration={1200}>
                {eligibility.map((entry, i) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.status ?? ''] ?? CHART_COLORS[i]} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(v) => <span className="text-xs capitalize text-slate-600">{v}</span>} />
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Audit Activity Pulse" description="Top system events logged" accent="violet" badge="Bar" className={compact ? 'lg:col-span-2' : 'xl:col-span-12'}>
          <SafeResponsiveContainer>
            <BarChart data={auditActivity} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="auditGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#db2777" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" name="events" fill="url(#auditGrad)" radius={[0, 8, 8, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>
      </div>
    </section>
  );
}
