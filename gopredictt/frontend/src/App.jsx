import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import PointsTable from './components/pointstable';

import Login from './components/Login';
import Grids from './components/Teams';
import Team from './components/team';
import Signup from './components/Signup';
import MatchForm from './components/MatchForm';
import './styles.css';

function App() {
  const location = useLocation(); // Use useLocation hook to get the current path

  return (
    <div className="wrapper">
      {/* Only show the navbar on certain routes */}
      {location.pathname !== '/login' && location.pathname !== '/signup' && <Navbar />}
      
      <div className="content">
        <Routes>
          <Route path="/teams" element={<Grids />} />
          <Route path="/teams/:teamName" element={<Team />} /> {/* Dynamic route for Team */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/match-form" element={<MatchForm />} />
          <Route path="/points-table" element={<PointsTable />} />

        </Routes>
      </div>
      
      <Footer />
    </div>
  );
}

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWrapper;
