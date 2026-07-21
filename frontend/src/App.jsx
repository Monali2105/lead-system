import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import ProtectedRoute from './routes/ProtectedRoute';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Leads from './pages/Leads/Leads';
import LeadDetails from './pages/LeadDetails/LeadDetails';
import Followups from './pages/Followups/Followups';
import Reports from './pages/Reports/Reports';
import Users from './pages/Users/Users';
import Roles from './pages/Roles/Roles';
import Notifications from './pages/Notifications/Notifications';
import Settings from './pages/Settings/Settings';
import { fetchNotifications } from './redux/slices/notificationSlice';

export default function App() {
  const dispatch = useDispatch();
  const { token } = useSelector(s => s.auth);

  // Poll notifications every 30 seconds when logged in
  useEffect(() => {
    if (!token) return;
    dispatch(fetchNotifications());
    const interval = setInterval(() => dispatch(fetchNotifications()), 30000);
    return () => clearInterval(interval);
  }, [token]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/leads" element={<ProtectedRoute permission="leads.view"><Leads /></ProtectedRoute>} />
      <Route path="/leads/:id" element={<ProtectedRoute permission="leads.view"><LeadDetails /></ProtectedRoute>} />
      <Route path="/followups" element={<ProtectedRoute permission="followups.view"><Followups /></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute permission="reports.view"><Reports /></ProtectedRoute>} />
      <Route path="/users" element={<ProtectedRoute permission="users.view"><Users /></ProtectedRoute>} />
      <Route path="/roles" element={<ProtectedRoute permission="roles.view"><Roles /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
