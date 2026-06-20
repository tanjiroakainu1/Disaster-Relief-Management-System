import {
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
import type { ReliefGood, Donation, Distribution, Beneficiary } from '../../types';
import {
  getInventoryByCategory,
  getStockHealthData,
  getDonationStatusData,
  getDistributionStatusData,
  getBeneficiaryEligibilityData,
  getSupplyHealthScore,
} from '../../utils/chartMetrics';

interface ReliefOperationsOfficerDashboardChartsProps {
  inventory: ReliefGood[];
  donations: Donation[];
  distributions: Distribution[];
  beneficiaries: Beneficiary[];
  compact?: boolean;
}

export default function ReliefOperationsOfficerDashboardCharts({
  inventory,
  donations,
  distributions,
  beneficiaries,
  compact = false,
}: ReliefOperationsOfficerDashboardChartsProps) {
  const inventoryCategories = getInventoryByCategory(inventory);
  const stockHealth = getStockHealthData(inventory);
  const donationStatus = getDonationStatusData(donations);
  const distributionStatus = getDistributionStatusData(distributions);
  const eligibility = getBeneficiaryEligibilityData(beneficiaries);
  const supplyScore = getSupplyHealthScore(inventory);

  const grid = compact ? 'lg:grid-cols-2' : 'xl:grid-cols-12';

  return (
    <section className="chart-section">
      <AnalyticsHeader
        title="Supply Chain Intelligence"
        description="Inventory health, donations pipeline & distribution velocity"
        badgeLabel="supply health"
        badgeValue={`${supplyScore}%`}
        badgeTone="amber"
      />

      <div className={`chart-grid ${grid}`}>
        <ChartCard title="Inventory Category Blast" description="Total units by relief type" accent="amber" badge="Bar" className={compact ? '' : 'xl:col-span-7'}>
          <SafeResponsiveContainer>
            <BarChart data={inventoryCategories} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="rooCatGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="value" name="units" fill="url(#rooCatGrad)" radius={[10, 10, 0, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Donation Pipeline Orbit" description="Incoming aid status" accent="orange" badge="Donut" className={compact ? '' : 'xl:col-span-5'}>
          <SafeResponsiveContainer>
            <PieChart>
              <Pie data={donationStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={4} animationDuration={1200}>
                {donationStatus.map((entry, i) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.status ?? ''] ?? CHART_COLORS[i]} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(v) => <span className="text-xs capitalize text-slate-600">{v}</span>} />
              <text x="50%" y="46%" textAnchor="middle" className="fill-slate-900 text-2xl font-bold">{donations.length}</text>
              <text x="50%" y="56%" textAnchor="middle" className="fill-slate-500 text-xs">donations</text>
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Stock vs Minimum Matrix" description="Current stock against safety levels" accent="red" badge="Bar" className={compact ? 'lg:col-span-2' : 'xl:col-span-12'}>
          <SafeResponsiveContainer>
            <BarChart data={stockHealth} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="stockGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#059669" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
                <linearGradient id="minGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#dc2626" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend iconType="circle" />
              <Bar dataKey="quantity" name="current" fill="url(#stockGrad)" radius={[6, 6, 0, 0]} animationDuration={1100} />
              <Bar dataKey="minStock" name="minimum" fill="url(#minGrad)" radius={[6, 6, 0, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Stock Health Radar" description="Item-level supply readiness" accent="blue" badge="Radar" className={compact ? '' : 'xl:col-span-4'}>
          <SafeResponsiveContainer>
            <RadarChart data={stockHealth.map((s) => ({ subject: s.name, value: s.health }))} cx="50%" cy="50%" outerRadius="72%">
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#64748b' }} />
              <Radar dataKey="value" stroke="#2563eb" fill="#2563eb" fillOpacity={0.35} strokeWidth={2} animationDuration={1300} />
              <Tooltip formatter={(v) => [`${Number(v)}%`, 'Health']} />
            </RadarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Distribution Velocity" description="Scheduled vs delivered relief" accent="violet" badge="Radial" className={compact ? '' : 'xl:col-span-4'}>
          <SafeResponsiveContainer>
            <RadialBarChart cx="50%" cy="50%" innerRadius="18%" outerRadius="95%" barSize={16} data={distributionStatus.map((d, i) => ({ ...d, fill: STATUS_COLORS[d.status ?? ''] ?? CHART_COLORS[i] }))} startAngle={180} endAngle={0}>
              <RadialBar background dataKey="value" cornerRadius={8} animationDuration={1200} />
              <Legend iconType="circle" layout="horizontal" verticalAlign="bottom" formatter={(v) => <span className="text-xs capitalize text-slate-600">{v}</span>} />
              <Tooltip />
            </RadialBarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard title="Beneficiary Reach" description="Eligibility across registered residents" accent="orange" badge="Pie" className={compact ? '' : 'xl:col-span-4'}>
          <SafeResponsiveContainer>
            <PieChart>
              <Pie data={eligibility} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={88} label={({ name, value }) => `${name}: ${value}`} animationDuration={1200}>
                {eligibility.map((entry, i) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.status ?? ''] ?? CHART_COLORS[i]} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>
      </div>
    </section>
  );
}
