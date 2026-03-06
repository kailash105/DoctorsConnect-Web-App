import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import HospitalRegister from './pages/HospitalRegister';
import FreelancerRegister from './pages/FreelancerRegister';
import FreelancerWarning from './pages/FreelancerWarning';
import FreelancerRoleSelection from './pages/FreelancerRoleSelection';
import HospitalDashboard from './pages/HospitalDashboard';
import FreelancerDashboard from './pages/FreelancerDashboard';
import AdminPanel from './pages/AdminPanel';
import LoginPage from './pages/LoginPage';

import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/hospital/register" element={<HospitalRegister />} />
            <Route path="/hospital/dashboard" element={<HospitalDashboard />} />

            <Route path="/freelancer/warning" element={<FreelancerWarning />} />
            <Route path="/freelancer/register" element={<FreelancerRegister />} />
            <Route path="/freelancer/roles" element={<FreelancerRoleSelection />} />
            <Route path="/freelancer/dashboard" element={<FreelancerDashboard />} />

            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
