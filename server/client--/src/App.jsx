import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Admission from './pages/Admission';
import AdmissionDashboard from './pages/AdmissionDashboard';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery'; // Gallery Import Kiya

import './App.css';

function App() {
  return (
    <Router>
      <div className="app-main">
        <nav className="navbar">
          <div className="nav-logo">
            <h2>College Portal</h2>
          </div>
          <ul className="nav-links">
            <li><Link to="/">Admission Form</Link></li>
            <li><Link to="/dashboard">Admission Dashboard</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/gallery">Gallery</Link></li> {/* Navigation Item Added */}
          </ul>
        </nav>

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Admission />} />
            <Route path="/dashboard" element={<AdmissionDashboard />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} /> {/* Route Added */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;