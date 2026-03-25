import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Docs from './pages/Docs';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DashboardOverview from './pages/dashboard/Overview';
import LiveMonitor from './pages/dashboard/LiveMonitor';
import Patients from './pages/dashboard/Patients';
import AIReports from './pages/dashboard/AIReports';
import Settings from './pages/dashboard/Settings';
import PatientOverview from './pages/dashboard/PatientOverview';
import PatientMonitor from './pages/dashboard/PatientMonitor';
import PatientReports from './pages/dashboard/PatientReports';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            {/* Shared */}
            <Route index element={<DashboardOverview />} />
            <Route path="settings" element={<Settings />} />

            {/* Doctor routes */}
            <Route path="monitor" element={<LiveMonitor />} />
            <Route path="patients" element={<Patients />} />
            <Route path="ai-reports" element={<AIReports />} />

            {/* Patient routes */}
            <Route path="my-monitor" element={<PatientMonitor />} />
            <Route path="my-reports" element={<PatientReports />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
