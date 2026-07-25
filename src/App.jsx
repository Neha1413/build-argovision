import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

// Layout
import { DashboardLayout } from './components/layout/DashboardLayout';

// Pages
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { SoilMoisture } from './pages/SoilMoisture';
import { Temperature } from './pages/Temperature';
import { NPKAnalytics } from './pages/NPKAnalytics';
import { Weather } from './pages/Weather';
import { Fields } from './pages/Fields';
import { Reports } from './pages/Reports';
import { Notifications } from './pages/Notifications';
import { Settings } from './pages/Settings';
import { UserProfile } from './pages/UserProfile';
import { HelpCenter } from './pages/HelpCenter';
import { NotFound } from './pages/NotFound';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <Router>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3500,
                style: {
                  background: 'rgba(16, 34, 25, 0.95)',
                  color: '#f8fafc',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  backdropFilter: 'blur(12px)',
                  borderRadius: '16px',
                  fontSize: '13px',
                  fontWeight: '600',
                },
              }}
            />
            <Routes>
              {/* Public Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected App Routes */}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Dashboard />} />
                <Route path="soil-moisture" element={<SoilMoisture />} />
                <Route path="temperature" element={<Temperature />} />
                <Route path="npk-analytics" element={<NPKAnalytics />} />
                <Route path="weather" element={<Weather />} />
                <Route path="fields" element={<Fields />} />
                <Route path="reports" element={<Reports />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="settings" element={<Settings />} />
                <Route path="profile" element={<UserProfile />} />
                <Route path="help" element={<HelpCenter />} />
              </Route>

              {/* 404 Fallback */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Router>
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
