import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Admission from './pages/Admission';
import AdmissionDashboard from './pages/AdmissionDashboard';

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '20px', background: '#2c3e50', color: '#fff' }}>
        <nav style={{ display: 'flex', gap: '20px' }}>
          <Link to="/admission" style={{ color: '#fff', fontWeight: 'bold' }}>
            Admission Form
          </Link>
          <Link to="/dashboard" style={{ color: '#fff', fontWeight: 'bold' }}>
            Admission Dashboard
          </Link>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<Admission />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="/dashboard" element={<AdmissionDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;