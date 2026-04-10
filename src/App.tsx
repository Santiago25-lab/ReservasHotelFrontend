import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import SearchRooms from './pages/SearchRooms';
import ReservationDashboard from './pages/ReservationDashboard';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <h1 className="logo">LuxeResort</h1>
          </Link>
          <nav>
            <Link to="/" className="btn btn-outline" style={{ marginRight: '1rem' }}>Book a Room</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<SearchRooms />} />
            <Route path="/dashboard/:id" element={<ReservationDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
