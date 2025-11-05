import React from "react";
import '../styles/Consultations.css';


const Consultations = () => {
  return (
    <div className="module-container">
      <h2>Consultations</h2>
      <div className="consultations-list">
        <div className="consultation-card">
          <div className="consultation-header">
            <h3>Dr. Smith - Cardiology</h3>
            <span className="consultation-date">March 15, 2025</span>
          </div>
          <p><strong>Diagnosis:</strong> Mild hypertension</p>
          <p><strong>Treatment:</strong> Prescribed medication and lifestyle changes</p>
          <p><strong>Notes:</strong> Follow-up in 3 months</p>
          <button className="btn btn-secondary">View Full Report</button>
        </div>
        
        <div className="consultation-card">
          <div className="consultation-header">
            <h3>Dr. Johnson - Orthopedics</h3>
            <span className="consultation-date">February 10, 2025</span>
          </div>
          <p><strong>Diagnosis:</strong> Mild sprain in left ankle</p>
          <p><strong>Treatment:</strong> Rest, compression, and physical therapy</p>
          <p><strong>Notes:</strong> Check progress in 2 weeks</p>
          <button className="btn btn-secondary">View Full Report</button>
        </div>
      </div>
    </div>
  );
};

export default Consultations;