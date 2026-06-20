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
import type { AssistanceRequest, Distribution, Notification, EvacuationCenter } from '../../types';
import {
  getAssistanceStatusData,
  getAssistanceTypeData,
  getDistributionStatusData,
  getReliefTimelineData,
  getNotificationTypeData,
} from '../../utils/chartMetrics';

interface BeneficiaryDashboardChartsProps {
  requests: AssistanceRequest[];
  distributions: Distribution[];
  notifications: Notification[];
  center?: EvacuationCenter;
  compact?: boolean;
}

export default function BeneficiaryDashboardCharts({
  requests,
  distributions,
  notifications,
  center,
  compact = false,
}: BeneficiaryDashboardChartsProps) {
  const requestStatus = getAssistanceStatusData(requests);
  const requestTypes = getAssistanceTypeData(requests);
  const distributionStatus = getDistributionStatusData(distributions);
  const timeline = getReliefTimelineData(distributions);
  const notifTypes = getNotificationTypeData(notifications);

  const reliefScore = requests.length === 0
    ? 80
    : Math.round((requests.filter((r) => r.status === 'completed' || r.status === 'approved').length / requests.length) * 100);

  const centerFill = center ? Math.round((center.occupancy / center.capacity) * 100) : 0;
  const centerData = center
    ? [{ name: 'Occupied', value: center.occupancy, fill: '#dc2626' }, { name: 'Available', value: center.capacity - center.occupancy, fill: '#059669' }]
    : [{ name: 'Unassigned', value: 1, fill: '#94a3b8' }];

  const grid = compact ? 'lg:grid-cols-2' : 'xl:grid-cols-12';

  return (
    <section className="chart-section">
      <AnalyticsHeader
        title="My Relief Journey"
        description="Personal assistance tracking, distributions & alerts"
        badgeLabel="relief progress"
        badgeValue={`${reliefScore}%`}
        badgeTone="blue"
      />

      <div className={`chart-grid ${grid}`}>
        <ChartCard title="Assistance Request Orbit" description="Your request status breakdown" accent="blue" badge="Donut" className={compact ? '' : 'xl:col-span-5'}>
          <SafeResponsiveContainer>
            <PieChart>
              <Pie data={requestStatus.length ? requestStatus : [{ name: 'No requests', value: 1, status: 'pending' }]} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={4} animationDuration={1200}>
                {(requestStatus.length ? requestStatus : [{ name: 'No requests', value: 1, status: 'pending' }]).map((entry, i) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.status ?? ''] ?? CHART_COLORS[i]} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(v) => <span className="text-xs capitalize text-slate-600">{v}</span>} />
              <text x="50%" y="46%" textAnchor="middle" className="fill-slate-900 text-2xl font-bold">{requests.length}</text>
              <text x="50%" y="56%" textAnchor="middle" className="fill-slate-500 text-xs">requests</text>
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Assistance Type Spectrum" description="What help you've requested" accent="orange" badge="Bar" className={compact ? '' : 'xl:col-span-7'}>
          <SafeResponsiveContainer>
            <BarChart data={requestTypes.length ? requestTypes : [{ name: 'None yet', value: 0 }]} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="benTypeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#0891b2" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="url(#benTypeGrad)" radius={[8, 8, 0, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Relief Delivery Timeline" description="Your scheduled distributions" accent="amber" badge="Area" className={compact ? 'lg:col-span-2' : 'xl:col-span-8'}>
          <SafeResponsiveContainer>
            <AreaChart data={timeline.length ? timeline : [{ name: '—', items: 0, status: 'scheduled' as const }]} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="benTimeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="items" name="items" stroke="#f59e0b" strokeWidth={3} fill="url(#benTimeGrad)" animationDuration={1300} />
            </AreaChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Evacuation Center Fill" description={center ? center.name : 'No center assigned'} accent="red" badge="Pie" className={compact ? '' : 'xl:col-span-4'}>
          <SafeResponsiveContainer>
            <PieChart>
              <Pie data={centerData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3} animationDuration={1200}>
                {centerData.map((entry, i) => (
                  <Cell key={entry.name} fill={entry.fill ?? CHART_COLORS[i]} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              {center && (
                <>
                  <text x="50%" y="46%" textAnchor="middle" className="fill-slate-900 text-xl font-bold">{centerFill}%</text>
                  <text x="50%" y="56%" textAnchor="middle" className="fill-slate-500 text-xs">full</text>
                </>
              )}
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Distribution Status Pulse" description="Scheduled vs received aid" accent="violet" badge="Radial" className={compact ? '' : 'xl:col-span-6'}>
          <SafeResponsiveContainer>
            <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="95%" barSize={18} data={distributionStatus.length ? distributionStatus.map((d, i) => ({ ...d, fill: STATUS_COLORS[d.status ?? ''] ?? CHART_COLORS[i] })) : [{ name: 'None', value: 1, fill: '#94a3b8' }]} startAngle={180} endAngle={0}>
              <RadialBar background dataKey="value" cornerRadius={8} animationDuration={1200} />
              <Legend iconType="circle" layout="horizontal" verticalAlign="bottom" formatter={(v) => <span className="text-xs capitalize text-slate-600">{v}</span>} />
              <Tooltip />
            </RadialBarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Alert & Notification Feed" description="Emergency vs info alerts" accent="red" badge="Bar" className={compact ? '' : 'xl:col-span-6'}>
          <SafeResponsiveContainer>
            <BarChart data={notifTypes.length ? notifTypes : [{ name: 'None', value: 0 }]} layout="vertical" margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="notifGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#dc2626" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} width={80} />
              <Tooltip />
              <Bar dataKey="value" fill="url(#notifGrad)" radius={[0, 8, 8, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>
      </div>
    </section>
  );
}
