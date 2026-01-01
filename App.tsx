
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { User, UserRole, KYCStatus } from './types';

// Layouts & Components
import UserLayout from './components/UserLayout';
import AdminLayout from './components/AdminLayout';

// Auth Pages
import UserLogin from './pages/auth/UserLogin';
import UserSignup from './pages/auth/UserSignup';
import ResetPassword from './pages/auth/ResetPassword';
import Logout from './pages/auth/Logout';

// Pages - End User
import Welcome from './pages/user/Welcome';
import Verify from './pages/user/Verify';
import Setup2FA from './pages/user/Setup2FA';
import CountrySelection from './pages/user/CountrySelection';
import Dashboard from './pages/user/Dashboard';
import SendMoney from './pages/user/SendMoney';
import TransferSubmitted from './pages/user/TransferSubmitted';
import TransferHistory from './pages/user/TransferHistory';
import ProfileSettings from './pages/user/ProfileSettings';
import Support from './pages/user/Support';

// Pages - Admin
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import KYCQueue from './pages/admin/KYCQueue';
import KYCDocumentDetail from './pages/admin/KYCDocumentDetail';
import TransactionReview from './pages/admin/TransactionReview';

// Pages - Super Admin
import SuperAdminDashboard from './pages/admin/SuperAdminDashboard';
import CreatePrimary from './pages/admin/CreatePrimary';
import RuleEngine from './pages/admin/RuleEngine';
import FeesFXSetup from './pages/admin/FeesFXSetup';
import AuditLogs from './pages/admin/AuditLogs';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: UserRole) => {
    setUser({
      id: role === UserRole.USER ? 'user-123' : 'admin-001',
      name: role === UserRole.USER ? 'Alex Johnson' : 'Admin Sarah',
      email: role === UserRole.USER ? 'alex@example.com' : 'admin@transfer.com',
      role,
      kycStatus: role === UserRole.USER ? KYCStatus.BASIC : KYCStatus.FULL,
      balance: 4250.00,
      country: role === UserRole.USER ? 'GB' : undefined
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Welcome />} />
        <Route path="/login" element={<UserLogin onLogin={() => login(UserRole.USER)} />} />
        <Route path="/signup" element={<UserSignup />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/logout" element={<Logout onConfirm={handleLogout} />} />
        
        {/* Onboarding Flow */}
        <Route path="/verify" element={<Verify />} />
        <Route path="/setup-2fa" element={<Setup2FA />} />
        <Route path="/select-country" element={<CountrySelection />} />
        
        {/* Admin Login */}
        <Route path="/admin/login" element={user ? <Navigate to="/admin" /> : <AdminLogin onLogin={(role) => login(role)} />} />

        {/* User Protected Routes */}
        <Route element={<UserLayout user={user} onLogout={() => window.location.hash = '#/logout'} />}>
          <Route path="/dashboard" element={<Dashboard user={user!} />} />
          <Route path="/transfer" element={<SendMoney user={user!} />} />
          <Route path="/transfer/submitted" element={<TransferSubmitted />} />
          <Route path="/history" element={<TransferHistory />} />
          <Route path="/profile" element={<ProfileSettings user={user!} />} />
          <Route path="/support" element={<Support user={user!} />} />
        </Route>

        {/* Admin Protected Routes */}
        <Route element={<AdminLayout user={user} onLogout={handleLogout} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/kyc-queue" element={<KYCQueue />} />
          <Route path="/admin/kyc-detail/:id" element={<KYCDocumentDetail />} />
          <Route path="/admin/transaction-review/:id" element={<TransactionReview />} />
          <Route path="/admin/super" element={<SuperAdminDashboard />} />
          <Route path="/admin/create-primary" element={<CreatePrimary />} />
          <Route path="/admin/rules" element={<RuleEngine />} />
          <Route path="/admin/fees" element={<FeesFXSetup />} />
          <Route path="/admin/audit" element={<AuditLogs />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
