import type { ReactNode } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth, getDashboardPath } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import RoleLayout from './components/common/RoleLayout';
import { Home } from './pages/public';
import { Login, Register } from './pages/auth';

import {
  superAdminNav,
  SuperAdminDashboard,
  ManageUsers,
  ManageRoles,
  DisasterSettings,
  DisasterCategories,
  AllRecords,
  SystemReports,
  BackupRestore,
} from './pages/roles/super-admin';

import {
  disasterResponseManagerNav,
  DisasterResponseManagerDashboard,
  ManageIncidents,
  ReliefOperations,
  ApproveResources,
  EvacuationCenters,
  AssignTeams,
  TrackProgress,
  OperationalReports,
} from './pages/roles/disaster-response-manager';

import {
  reliefOperationsOfficerNav,
  ReliefOperationsOfficerDashboard,
  ManageInventory,
  RecordDistributions,
  TrackDonations,
  SupplyMonitoring,
  DistributionRecords,
  ManageBeneficiaries,
  DistributionReports,
} from './pages/roles/relief-operations-officer';

import {
  beneficiaryNav,
  BeneficiaryDashboard,
  AssistanceRequests,
  AssistanceStatus,
  EvacuationCenterView,
  UpdateProfile,
  EmergencyNotifications,
  DistributionSchedules,
  AssistanceRecords,
} from './pages/roles/beneficiary';

function HomeOrRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated && user) return <Navigate to={getDashboardPath(user.role)} replace />;
  return <Home />;
}

function NotFoundRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated && user) return <Navigate to={getDashboardPath(user.role)} replace />;
  return <Navigate to="/" replace />;
}

function GuestOnly({ children }: { children: ReactNode }) {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated && user) return <Navigate to={getDashboardPath(user.role)} replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
      <Route path="/register" element={<GuestOnly><Register /></GuestOnly>} />
      <Route path="/" element={<HomeOrRedirect />} />

      <Route path="/super-admin" element={<ProtectedRoute allowedRoles={['super-admin']}><RoleLayout navItems={superAdminNav} roleColor="bg-red-600" roleTitle="Super Admin" navAccent="nav-accent-red" /></ProtectedRoute>}>
        <Route index element={<SuperAdminDashboard />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="roles" element={<ManageRoles />} />
        <Route path="settings" element={<DisasterSettings />} />
        <Route path="categories" element={<DisasterCategories />} />
        <Route path="records" element={<AllRecords />} />
        <Route path="reports" element={<SystemReports />} />
        <Route path="backup" element={<BackupRestore />} />
      </Route>

      <Route path="/disaster-response-manager" element={<ProtectedRoute allowedRoles={['disaster-response-manager']}><RoleLayout navItems={disasterResponseManagerNav} roleColor="bg-orange-600" roleTitle="Disaster Response Manager" navAccent="nav-accent-orange" /></ProtectedRoute>}>
        <Route index element={<DisasterResponseManagerDashboard />} />
        <Route path="incidents" element={<ManageIncidents />} />
        <Route path="operations" element={<ReliefOperations />} />
        <Route path="approve-resources" element={<ApproveResources />} />
        <Route path="evacuation-centers" element={<EvacuationCenters />} />
        <Route path="assign-teams" element={<AssignTeams />} />
        <Route path="track-progress" element={<TrackProgress />} />
        <Route path="reports" element={<OperationalReports />} />
      </Route>

      <Route path="/relief-operations-officer" element={<ProtectedRoute allowedRoles={['relief-operations-officer']}><RoleLayout navItems={reliefOperationsOfficerNav} roleColor="bg-amber-600" roleTitle="Relief Operations Officer" navAccent="nav-accent-amber" /></ProtectedRoute>}>
        <Route index element={<ReliefOperationsOfficerDashboard />} />
        <Route path="inventory" element={<ManageInventory />} />
        <Route path="distributions" element={<RecordDistributions />} />
        <Route path="donations" element={<TrackDonations />} />
        <Route path="supply" element={<SupplyMonitoring />} />
        <Route path="records" element={<DistributionRecords />} />
        <Route path="beneficiaries" element={<ManageBeneficiaries />} />
        <Route path="reports" element={<DistributionReports />} />
      </Route>

      <Route path="/beneficiary" element={<ProtectedRoute allowedRoles={['beneficiary']}><RoleLayout navItems={beneficiaryNav} roleColor="bg-blue-600" roleTitle="Affected Resident / Beneficiary" navAccent="nav-accent-blue" /></ProtectedRoute>}>
        <Route index element={<BeneficiaryDashboard />} />
        <Route path="assistance-requests" element={<AssistanceRequests />} />
        <Route path="assistance-status" element={<AssistanceStatus />} />
        <Route path="evacuation-center" element={<EvacuationCenterView />} />
        <Route path="profile" element={<UpdateProfile />} />
        <Route path="notifications" element={<EmergencyNotifications />} />
        <Route path="schedules" element={<DistributionSchedules />} />
        <Route path="records" element={<AssistanceRecords />} />
      </Route>

      <Route path="*" element={<NotFoundRedirect />} />
    </Routes>
  );
}
