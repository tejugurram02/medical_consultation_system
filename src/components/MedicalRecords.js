import React from "react";
import '../styles/MedicalRecords.css';

const MedicalRecords = () => {
  return (
    <div className="module-container">
      <h2>Medical Records</h2>
      <div className="records-list">
        <div className="record-card">
          <h3>Laboratory Results</h3>
          <p>Date: March 10, 2025</p>
          <p>Type: Blood Test</p>
          <button className="btn btn-secondary">View Report</button>
        </div>
        <div className="record-card">
          <h3>Imaging</h3>
          <p>Date: February 22, 2025</p>
          <p>Type: X-Ray (Chest)</p>
          <button className="btn btn-secondary">View Report</button>
        </div>
        <div className="record-card">
          <h3>Vaccination</h3>
          <p>Date: January 15, 2025</p>
          <p>Type: Flu Vaccine</p>
          <button className="btn btn-secondary">View Details</button>
        </div>
      </div>
    </div>
  );
};

export default MedicalRecords;