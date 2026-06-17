import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Login          from './pages/Login';
import Register       from './pages/Register';
import ChangePassword from './pages/ChangePassword';

import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers     from './pages/admin/Users';
import UserDetail     from './pages/admin/UserDetail';
import AddUser        from './pages/admin/AddUser';
import { AdminStores, AddStore } from './pages/admin/Stores';

import UserStores    from './pages/user/Stores';
import OwnerDashboard from './pages/owner/Dashboard';

import ProtectedRoute from './components/ProtectedRoute';

function RootRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  const map = { admin: '/admin/dashboard', normal: '/stores', store_owner: '/owner/dashboard' };
  return <Navigate to={map[user.role] || '/login'} replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/users" element={
            <ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>
          } />
          <Route path="/admin/users/add" element={
            <ProtectedRoute roles={['admin']}><AddUser /></ProtectedRoute>
          } />
          <Route path="/admin/users/:id" element={
            <ProtectedRoute roles={['admin']}><UserDetail /></ProtectedRoute>
          } />
          <Route path="/admin/stores" element={
            <ProtectedRoute roles={['admin']}><AdminStores /></ProtectedRoute>
          } />
          <Route path="/admin/stores/add" element={
            <ProtectedRoute roles={['admin']}><AddStore /></ProtectedRoute>
          } />

          {/* Normal user */}
          <Route path="/stores" element={
            <ProtectedRoute roles={['normal']}><UserStores /></ProtectedRoute>
          } />

          {/* Store owner */}
          <Route path="/owner/dashboard" element={
            <ProtectedRoute roles={['store_owner']}><OwnerDashboard /></ProtectedRoute>
          } />

          {/* Shared */}
          <Route path="/change-password" element={
            <ProtectedRoute roles={['admin','normal','store_owner']}><ChangePassword /></ProtectedRoute>
          } />

          {/* Catch-all */}
          <Route path="/" element={<RootRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
