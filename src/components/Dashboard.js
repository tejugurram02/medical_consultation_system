import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import HospitalList from "./HospitalList";
import BookAppointment from "./BookAppointment";
import MedicalRecords from "./MedicalRecords";
import Consultations from "./Consultations";
import Prescriptions from "./Prescriptions";
import BillingPayments from "./BillingPayments";
import VideoConsultation from "./VideoConsultation";
import AISymptomChecker from "./AISymptomChecker";
import HealthTracker from "./HealthTracker";
import '../styles/Dashboard.css'


const Dashboard = () => {
  const location = useLocation();

  return (
    <div className="dashboard-layout">
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>Patient Dashboard</h3>
        </div>
        <ul className="sidebar-menu">
          <li className={location.pathname === "/dashboard" ? "active" : ""}>
            <Link to="/dashboard">Overview</Link>
          </li>
          <li className={location.pathname === "/dashboard/hospitals" ? "active" : ""}>
            <Link to="/dashboard/hospitals">Hospitals</Link>
          </li>
          <li className={location.pathname === "/dashboard/appointments" ? "active" : ""}>
            <Link to="/dashboard/appointments">Book Appointment</Link>
          </li>
          <li className={location.pathname === "/dashboard/records" ? "active" : ""}>
            <Link to="/dashboard/records">Medical Records</Link>
          </li>
          <li className={location.pathname === "/dashboard/consultations" ? "active" : ""}>
            <Link to="/dashboard/consultations">Consultations</Link>
          </li>
          <li className={location.pathname === "/dashboard/prescriptions" ? "active" : ""}>
            <Link to="/dashboard/prescriptions">Prescriptions</Link>
          </li>
          <li className={location.pathname === "/dashboard/billing" ? "active" : ""}>
            <Link to="/dashboard/billing">Billing & Payments</Link>
          </li>
          <li className={location.pathname === "/dashboard/video-consultation" ? "active" : ""}>
  <Link to="/dashboard/video-consultation">Video Consultation</Link>
</li>
<li className={location.pathname === "/dashboard/AISymptomChecker" ? "active" : ""}>
  <Link to="/dashboard/AISymptomChecker">AISymptomChecker</Link>
</li>
<li className={location.pathname === "/dashboard/HealthTracker" ? "active" : ""}>
  <Link to="/dashboard/HealthTracker">HealthTracker</Link>
</li>
        </ul>
      </div>
      
      <div className="dashboard-content">
        <Routes>
          <Route path="/" element={<DashboardOverview />} />
          <Route path="/hospitals" element={<HospitalList />} />
          <Route path="/appointments" element={<BookAppointment />} />
          <Route path="/records" element={<MedicalRecords />} />
          <Route path="/consultations" element={<Consultations />} />
          <Route path="/prescriptions" element={<Prescriptions />} />
          <Route path="/billing" element={<BillingPayments />} />
          <Route path="/video-consultation" element={<VideoConsultation />} />
          <Route path="/AISymptomChecker" element={<AISymptomChecker />} />
          <Route path="/HealthTracker" element={<HealthTracker />} />
        </Routes>
      </div>
    </div>
  );
};

const DashboardOverview = () => {
  return (
    <div className="dashboard-overview">
      <h2>Welcome to Your Dashboard</h2>
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Upcoming Appointments</h3>
          <p className="stat-number">2</p>
          <Link to="/dashboard/appointments" className="stat-link">View Details</Link>
        </div>
        <div className="stat-card">
          <h3>Recent Prescriptions</h3>
          <p className="stat-number">3</p>
          <Link to="/dashboard/prescriptions" className="stat-link">View Details</Link>
        </div>
        <div className="stat-card">
          <h3>Pending Payments</h3>
          <p className="stat-number">1</p>
          <Link to="/dashboard/billing" className="stat-link">View Details</Link>
        </div>
      </div>
      
      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <ul className="activity-list">
          <li>
            <span className="activity-date">Mar 19, 2025</span>
            <span className="activity-desc">Appointment with Dr. Smith confirmed</span>
          </li>
          <li>
            <span className="activity-date">Mar 15, 2025</span>
            <span className="activity-desc">New prescription added</span>
          </li>
          <li>
            <span className="activity-date">Mar 10, 2025</span>
            <span className="activity-desc">Lab results uploaded</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;