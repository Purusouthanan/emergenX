// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';

import SOS from './pages/Victim/SOS';
import Result from './pages/Victim/Result';
import Tracking from './pages/Victim/Tracking';

import AmbulanceDashboard from './pages/Ambulance/Dashboard';
import ActiveCase from './pages/Ambulance/ActiveCase';

import HospitalDashboard from './pages/Hospital/Dashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Victim flow */}
        <Route path="/victim/sos" element={<SOS />} />
        <Route path="/victim/result" element={<Result />} />
        <Route path="/victim/tracking" element={<Tracking />} />

        {/* Ambulance flow */}
        <Route path="/ambulance" element={<AmbulanceDashboard />} />
        <Route path="/ambulance/active" element={<ActiveCase />} />

        {/* Hospital flow */}
        <Route path="/hospital" element={<HospitalDashboard />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
