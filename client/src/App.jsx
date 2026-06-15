import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import { AuthPage } from './pages/AuthPage.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { ModulePage } from './pages/ModulePage.jsx';

const modules = [
  ['users', 'User Management'],
  ['customers', 'Customer Management'],
  ['customers/:id', 'Customer 360'],
  ['emails', 'Email Dashboard'],
  ['meetings', 'Meetings'],
  ['invoices', 'Invoices'],
  ['tickets', 'Tickets'],
  ['reports', 'Reports'],
  ['crm', 'CRM Timeline'],
  ['workflows', 'Workflows'],
  ['ai-control', 'AI Control Center'],
  ['settings', 'Runtime Settings']
];

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        {modules.map(([path, title]) => (
          <Route key={path} path={path} element={<ModulePage title={title} />} />
        ))}
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
