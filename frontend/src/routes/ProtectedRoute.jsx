import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MainLayout from '../components/layout/MainLayout';

export default function ProtectedRoute({ children, permission }) {
  const { user, token } = useSelector(s => s.auth);
  const location = useLocation();

  if (!token || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (permission) {
    const permissions = user?.role?.permissions || [];
    if (!permissions.includes(permission)) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return <MainLayout>{children}</MainLayout>;
}
