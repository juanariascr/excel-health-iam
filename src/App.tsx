import React from 'react';
// 1. Change BrowserRouter to HashRouter
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { PatientDashboard } from './pages/patient/PatientDashboard';
import { PartnerDashboard } from './pages/partner/PartnerDashboard';
import { WorkforceDashboard } from './pages/workforce/WorkforceDashboard';

export function App() {
  return (
    // 2. Use HashRouter here
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login/:workflow" element={<LoginPage />} />
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/partner" element={<PartnerDashboard />} />
        <Route path="/workforce" element={<WorkforceDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}