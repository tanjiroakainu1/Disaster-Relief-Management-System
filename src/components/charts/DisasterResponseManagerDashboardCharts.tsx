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
import { CHART_COLORS, STATUS_COLORS, SEVERITY_COLORS } from './chartTheme';
import type {
  DisasterIncident, EvacuationCenter, ReliefOperation,
  ResponseTeam, ResourceApproval,
} from '../../types';
import {
  getIncidentStatusData,
  getIncidentSeverityData,
  getEvacuationOccupancyData,
  getOperationProgressData,
  getTeamStatusData,
  getTeamSpecializationData,
  getApprovalStatusData,
  getAffectedPopulationTrend,
  getResponseReadinessScore,
} from '../../utils/chartMetrics';

interface DisasterResponseManagerDashboardChartsProps {
  incidents: DisasterIncident[];
  centers: EvacuationCenter[];
  operations: ReliefOperation[];
  teams: ResponseTeam[];
  approvals: ResourceApproval[];
  compact?: boolean;
}

export default function DisasterResponseManagerDashboardCharts({
  incidents,
  centers,
  operations,
  teams,
  approvals,
  compact = false,
}: DisasterResponseManagerDashboardChartsProps) {
  const incidentStatus = getIncidentStatusData(incidents);
  const incidentSeverity = getIncidentSeverityData(incidents);
  const evacuationData = getEvacuationOccupancyData(centers);
  const operationProgress = getOperationProgressData(operations);
  const teamStatus = getTeamStatusData(teams);
  const teamSpec = getTeamSpecializationData(teams);
  const approvalStatus = getApprovalStatusData(approvals);
  const populationTrend = getAffectedPopulationTrend(incidents);

  const readiness = getResponseReadinessScore(
    teams.filter((t) => t.status === 'deployed').length,
    teams.length,
    approvals.filter((a) => a.status === 'pending').length,
    centers.filter((c) => c.status === 'full').length,
    centers.length,
  );

  const grid = compact ? 'lg:grid-cols-2' : 'xl:grid-cols-12';

  return (
    <section className="chart-section">
      <AnalyticsHeader
        title="Response Operations Pulse"
        description="Live incident command — teams, evacuation & resource approvals"
        badgeLabel="readiness"
        badgeValue={`${readiness}%`}
        badgeTone="orange"
      />

      <div className={`chart-grid ${grid}`}>
        <ChartCard title="Incident Severity Storm" description="Criticality breakdown" accent="red" badge="Donut" className={compact ? '' : 'xl:col-span-5'}>
          <SafeResponsiveContainer>
            <PieChart>
              <Pie data={incidentSeverity} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={4} animationDuration={1200}>
                {incidentSeverity.map((entry, i) => (
                  <Cell key={entry.name} fill={SEVERITY_COLORS[entry.status ?? ''] ?? CHART_COLORS[i]} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(v) => <span className="text-xs capitalize text-slate-600">{v}</span>} />
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Incident Status Pipeline" description="Lifecycle stage distribution" accent="orange" badge="Bar" className={compact ? '' : 'xl:col-span-7'}>
          <SafeResponsiveContainer>
            <BarChart data={incidentStatus} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="drmStatusGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#dc2626" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="url(#drmStatusGrad)" radius={[10, 10, 0, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Evacuation Fill Rate" description="Center occupancy percentage" accent="amber" badge="Area" className={compact ? 'lg:col-span-2' : 'xl:col-span-12'}>
          <SafeResponsiveContainer>
            <AreaChart data={evacuationData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="evacFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ea580c" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#ea580c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip formatter={(v) => [`${Number(v)}%`, 'Fill rate']} />
              <Area type="monotone" dataKey="fill" stroke="#ea580c" strokeWidth={3} fill="url(#evacFill)" animationDuration={1300} />
            </AreaChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Operation Progress Engine" description="Relief mission completion" accent="red" badge="Radial" className={compact ? '' : 'xl:col-span-6'}>
          <SafeResponsiveContainer>
            <RadialBarChart cx="50%" cy="50%" innerRadius="22%" outerRadius="95%" barSize={18} data={operationProgress} startAngle={90} endAngle={-270}>
              <RadialBar background dataKey="progress" cornerRadius={10} animationDuration={1300}>
                {operationProgress.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </RadialBar>
              <Legend iconType="circle" layout="horizontal" verticalAlign="bottom" formatter={(v) => <span className="text-xs text-slate-600">{v}</span>} />
              <Tooltip formatter={(v) => [`${Number(v)}%`, 'Progress']} />
            </RadialBarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Response Team Deployment" description="Team status snapshot" accent="blue" badge="Pie" className={compact ? '' : 'xl:col-span-6'}>
          <SafeResponsiveContainer>
            <PieChart>
              <Pie data={teamStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={92} label animationDuration={1200}>
                {teamStatus.map((entry, i) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.status ?? ''] ?? CHART_COLORS[i]} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(v) => <span className="text-xs capitalize text-slate-600">{v}</span>} />
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Team Specialization Radar" description="Capability coverage map" accent="violet" badge="Radar" className={compact ? '' : 'xl:col-span-4'}>
          <SafeResponsiveContainer>
            <RadarChart data={teamSpec.map((t) => ({ subject: t.name.split(' ')[0], value: t.value }))} cx="50%" cy="50%" outerRadius="72%">
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#64748b' }} />
              <Radar dataKey="value" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.35} strokeWidth={2} animationDuration={1300} />
              <Tooltip />
            </RadarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Resource Approval Orbit" description="Pending vs approved requests" accent="orange" badge="Donut" className={compact ? '' : 'xl:col-span-4'}>
          <SafeResponsiveContainer>
            <PieChart>
              <Pie data={approvalStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={48} outerRadius={85} paddingAngle={5} animationDuration={1200}>
                {approvalStatus.map((entry, i) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.status ?? ''] ?? CHART_COLORS[i]} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(v) => <span className="text-xs capitalize text-slate-600">{v}</span>} />
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Affected Population Surge" description="Impact by disaster zone" accent="amber" badge="Bar" className={compact ? '' : 'xl:col-span-4'}>
          <SafeResponsiveContainer>
            <BarChart data={populationTrend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="popBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#dc2626" />
                  <stop offset="100%" stopColor="#991b1b" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [Number(v).toLocaleString(), 'Affected']} />
              <Bar dataKey="affected" fill="url(#popBar)" radius={[8, 8, 0, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>
      </div>
    </section>
  );
}
