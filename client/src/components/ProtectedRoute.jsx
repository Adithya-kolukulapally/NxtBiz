import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.js';

export function ProtectedRoute({ children }) {
  const { accessToken, bootstrap, loading } = useAuthStore();

  useEffect(() => {
    if (accessToken) {
      bootstrap();
    }
  }, [accessToken, bootstrap]);

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return <div className="grid min-h-screen place-items-center text-sm text-slate-500">Loading NxtBiz...</div>;
  }

  return children;
}
