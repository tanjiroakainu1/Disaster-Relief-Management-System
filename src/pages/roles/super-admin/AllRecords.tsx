import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import SectionTitle from '../../../components/common/SectionTitle';
import {
  getIncidents, getEvacuationCenters, getInventory, getBeneficiaries,
  getDistributions, getAssistanceRequests, getDonations,
} from '../../../data';

export default function AllRecords() {
  const incidents = getIncidents();
  const centers = getEvacuationCenters();
  const inventory = getInventory();
  const beneficiaries = getBeneficiaries();
  const distributions = getDistributions();
  const requests = getAssistanceRequests();
  const donations = getDonations();

  return (
    <div className="page-shell">
      <PageHeader title="All Records" description="View all system records and activities" />
      <section className="page-section"><SectionTitle title="Disaster Incidents" /><DataTable columns={[{ key: 'title', label: 'Title' }, { key: 'location', label: 'Location' }, { key: 'status', label: 'Status', render: (i) => <StatusBadge status={i.status} /> }]} data={incidents} /></section>
      <section className="page-section"><SectionTitle title="Evacuation Centers" /><DataTable columns={[{ key: 'name', label: 'Center' }, { key: 'occupancy', label: 'Occupancy', render: (c) => `${c.occupancy}/${c.capacity}` }, { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> }]} data={centers} /></section>
      <section className="page-section"><SectionTitle title="Relief Inventory" /><DataTable columns={[{ key: 'name', label: 'Item' }, { key: 'quantity', label: 'Qty' }, { key: 'category', label: 'Category' }]} data={inventory} /></section>
      <section className="page-section"><SectionTitle title="Beneficiaries" /><DataTable columns={[{ key: 'name', label: 'Name' }, { key: 'householdSize', label: 'Household' }, { key: 'eligibility', label: 'Status', render: (b) => <StatusBadge status={b.eligibility} /> }]} data={beneficiaries} /></section>
      <section className="page-section"><SectionTitle title="Distributions" /><DataTable columns={[{ key: 'beneficiaryName', label: 'Beneficiary' }, { key: 'items', label: 'Items' }, { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> }]} data={distributions} /></section>
      <section className="page-section"><SectionTitle title="Assistance Requests" /><DataTable columns={[{ key: 'beneficiaryName', label: 'Beneficiary' }, { key: 'type', label: 'Type' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }]} data={requests} /></section>
      <section className="page-section"><SectionTitle title="Donations" /><DataTable columns={[{ key: 'donor', label: 'Donor' }, { key: 'item', label: 'Item' }, { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> }]} data={donations} /></section>
    </div>
  );
}
