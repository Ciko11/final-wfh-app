import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import AbsensiPage from './pages/AbsensiPage';
import AdminDashboard from './pages/AdminDashboard';
import KaryawanPage from './pages/KaryawanPage';
import Navbar from './components/Navbar';

function PrivateRoute({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/absensi" />;
  return <>{children}</>;
}

function AppRoutes() {
  const { user } = useAuth();
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!user ? <LoginPage /> : <Navigate to={user.role === 'admin' ? '/admin' : '/absensi'} />} />
        <Route path="/absensi" element={<PrivateRoute><Navbar /><AbsensiPage /></PrivateRoute>} />
        <Route path="/admin" element={<PrivateRoute adminOnly><Navbar /><AdminDashboard /></PrivateRoute>} />
        <Route path="/karyawan" element={<PrivateRoute adminOnly><Navbar /><KaryawanPage /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}