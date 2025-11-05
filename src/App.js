import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import HospitalList from "./components/HospitalList";
import BookAppointment from "./components/BookAppointment";
import MedicalRecords from "./components/MedicalRecords";
import Consultations from "./components/Consultations";
import Prescriptions from "./components/Prescriptions";
import BillingPayments from "./components/BillingPayments";



function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup />} />
        <Route 
          path="/dashboard/*" 
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />} 
        />
      </Routes>
    </Router>
  );
}
const Home = () => {
  return (
    <div className="hero">
      <div className="container">
        <h1>Welcome to HealthCare Connect</h1>
        <p>Your trusted partner for all your healthcare needs</p>
        <div className="hero-buttons">
          <a href="/login" className="btn btn-primary">Login</a>
          <a href="/signup" className="btn btn-secondary">Sign Up</a>
        </div>
      </div>
    </div>
  );
};

export default App;