import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AnalysisResult from './pages/AnalysisResult';
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Home />} />

        <Route element={<Layout />}>
          <Route path="/results" element={<AnalysisResult />} />
          <Route path="/history" element={<div className="p-6 text-on-surface">History Page (WIP)</div>} />
          <Route path="/docs" element={<div className="p-6 text-on-surface">Docs Page (WIP)</div>} />
          <Route path="/settings" element={<div className="p-6 text-on-surface">Settings Page (WIP)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
